import { userStorageKey } from './storageKeys';

const LAST_FIRED_KEY = 'kodshag-reminder-last-fired-v1';

function settingsKey() {
  return userStorageKey('kodshag-reminders-v1');
}

export type ReminderSettings = {
  enabled: boolean;
  hour: number;
  minute: number;
  permission: NotificationPermission | 'unsupported';
  /** Skip firing before this local calendar day (YYYY-M-D). Used for «завтра». */
  earliestDay?: string | null;
};

type TickHandle = ReturnType<typeof setInterval>;

let tickTimer: TickHandle | null = null;
const listeners = new Set<() => void>();

function appBase(): string {
  const base = import.meta.env.BASE_URL || '/';
  return base.endsWith('/') ? base : `${base}/`;
}

function absoluteAsset(path: string): string {
  try {
    return new URL(path.replace(/^\//, ''), window.location.origin + appBase()).href;
  } catch {
    return `${appBase()}${path.replace(/^\//, '')}`;
  }
}

export function notificationsSupported(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export function isIos(): boolean {
  if (typeof navigator === 'undefined') return false;
  return (
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

export function isStandalonePwa(): boolean {
  if (typeof window === 'undefined') return false;
  const mq = window.matchMedia('(display-mode: standalone)').matches;
  const iosStandalone = Boolean(
    (navigator as Navigator & { standalone?: boolean }).standalone,
  );
  return mq || iosStandalone;
}

export function loadReminderSettings(): ReminderSettings {
  const unsupported = !notificationsSupported();
  try {
    const raw = localStorage.getItem(settingsKey());
    if (!raw) {
      return {
        enabled: false,
        hour: 19,
        minute: 0,
        permission: unsupported ? 'unsupported' : Notification.permission,
      };
    }
    const parsed = JSON.parse(raw) as ReminderSettings;
    return {
      enabled: !!parsed.enabled,
      hour: clamp(parsed.hour ?? 19, 0, 23),
      minute: clamp(parsed.minute ?? 0, 0, 59),
      permission: unsupported
        ? 'unsupported'
        : (Notification.permission as NotificationPermission),
      earliestDay: parsed.earliestDay ?? null,
    };
  } catch {
    return {
      enabled: false,
      hour: 19,
      minute: 0,
      permission: unsupported ? 'unsupported' : Notification.permission,
      earliestDay: null,
    };
  }
}

export function saveReminderSettings(settings: ReminderSettings) {
  localStorage.setItem(settingsKey(), JSON.stringify(settings));
  notifyListeners();
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function minuteKey(d = new Date()): string {
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}-${d.getHours()}-${d.getMinutes()}`;
}

function getLastFired(): string | null {
  try {
    return localStorage.getItem(LAST_FIRED_KEY);
  } catch {
    return null;
  }
}

function setLastFired(key: string) {
  localStorage.setItem(LAST_FIRED_KEY, key);
}

function notifyListeners() {
  listeners.forEach((fn) => fn());
}

export function subscribeReminderClock(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export async function registerServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (!('serviceWorker' in navigator)) return null;
  try {
    const base = appBase();
    return await navigator.serviceWorker.register(`${base}sw.js`, { scope: base });
  } catch {
    return null;
  }
}

export async function requestPermission(): Promise<NotificationPermission | 'unsupported'> {
  if (!notificationsSupported()) return 'unsupported';
  if (Notification.permission === 'granted') return 'granted';
  if (Notification.permission === 'denied') return 'denied';
  return await Notification.requestPermission();
}

export function msUntilNext(hour: number, minute: number, from = new Date()): number {
  const next = new Date(from);
  next.setSeconds(0, 0);
  next.setHours(hour, minute, 0, 0);
  if (next.getTime() <= from.getTime()) {
    next.setDate(next.getDate() + 1);
  }
  return next.getTime() - from.getTime();
}

export async function showReminder(options?: {
  title?: string;
  body?: string;
  tag?: string;
}): Promise<'ok' | 'no-permission' | 'unsupported' | 'error'> {
  const title = options?.title ?? 'Кодшаг';
  const body = options?.body ?? 'Мира зовёт на урок. Открой Кодшаг — я жду.';
  const tag = options?.tag ?? 'kodshag-study';
  const icon = absoluteAsset('icon-192.png');

  if (!notificationsSupported()) return 'unsupported';
  if (Notification.permission !== 'granted') return 'no-permission';

  try {
    const base = appBase();
    let reg = await navigator.serviceWorker.getRegistration(base);
    if (!reg) {
      await registerServiceWorker();
      await navigator.serviceWorker.ready.catch(() => undefined);
      reg = await navigator.serviceWorker.getRegistration(base);
    }

    if (reg?.showNotification) {
      await reg.showNotification(title, {
        body,
        icon,
        badge: icon,
        tag,
        data: { url: base },
      } as NotificationOptions);
      return 'ok';
    }

    new Notification(title, { body, icon, tag });
    return 'ok';
  } catch {
    try {
      new Notification(title, { body, icon, tag });
      return 'ok';
    } catch {
      return 'error';
    }
  }
}

async function maybeFireDueReminder(settings: ReminderSettings) {
  if (!settings.enabled) return;
  if (!notificationsSupported()) return;
  if (Notification.permission !== 'granted') return;

  const now = new Date();
  if (settings.earliestDay) {
    const [y, m, day] = settings.earliestDay.split('-').map(Number);
    const earliest = new Date(y, m - 1, day);
    earliest.setHours(0, 0, 0, 0);
    const today = new Date(now);
    today.setHours(0, 0, 0, 0);
    if (today.getTime() < earliest.getTime()) return;
  }
  if (now.getHours() !== settings.hour || now.getMinutes() !== settings.minute) return;

  const key = minuteKey(now);
  if (getLastFired() === key) return;
  setLastFired(key);

  const result = await showReminder();
  if (result !== 'ok') {
    // Allow retry later in the same minute if first attempt failed.
    localStorage.removeItem(LAST_FIRED_KEY);
  }
  notifyListeners();
}

export function clearScheduledReminder() {
  if (tickTimer) {
    clearInterval(tickTimer);
    tickTimer = null;
  }
}

/** Reliable while the PWA is open. iOS freezes timers when the app is backgrounded. */
export function scheduleReminder(settings: ReminderSettings) {
  clearScheduledReminder();
  if (!settings.enabled) return;

  // Sync permission from browser each arm.
  const live: ReminderSettings = {
    ...settings,
    permission: notificationsSupported()
      ? (Notification.permission as NotificationPermission)
      : 'unsupported',
  };
  if (live.permission !== 'granted') return;

  void maybeFireDueReminder(live);
  tickTimer = setInterval(() => {
    const current = loadReminderSettings();
    void maybeFireDueReminder({
      ...current,
      permission: notificationsSupported()
        ? (Notification.permission as NotificationPermission)
        : 'unsupported',
    });
    notifyListeners();
  }, 5000);
}

export function formatTime(hour: number, minute: number): string {
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
}

export function nextReminderLabel(hour: number, minute: number): string {
  const ms = msUntilNext(hour, minute);
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  if (mins <= 0) return `через ${secs} сек`;
  if (mins < 60) return `через ${mins} мин ${String(secs).padStart(2, '0')} сек`;
  const hours = Math.floor(mins / 60);
  const rem = mins % 60;
  return `через ${hours} ч ${rem} мин`;
}
