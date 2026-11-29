const SETTINGS_KEY = 'kodshag-reminders-v1';

export type ReminderSettings = {
  enabled: boolean;
  hour: number;
  minute: number;
  permission: NotificationPermission | 'unsupported';
};

type TimerHandle = ReturnType<typeof setTimeout>;

let scheduledTimer: TimerHandle | null = null;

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
  return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

export function isStandalonePwa(): boolean {
  if (typeof window === 'undefined') return false;
  const mq = window.matchMedia('(display-mode: standalone)').matches;
  const iosStandalone = Boolean((navigator as Navigator & { standalone?: boolean }).standalone);
  return mq || iosStandalone;
}

export function loadReminderSettings(): ReminderSettings {
  const unsupported = !notificationsSupported();
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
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
    };
  } catch {
    return {
      enabled: false,
      hour: 19,
      minute: 0,
      permission: unsupported ? 'unsupported' : Notification.permission,
    };
  }
}

export function saveReminderSettings(settings: ReminderSettings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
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

function msUntilNext(hour: number, minute: number): number {
  const now = new Date();
  const next = new Date();
  next.setHours(hour, minute, 0, 0);
  if (next.getTime() <= now.getTime() + 1500) {
    next.setDate(next.getDate() + 1);
  }
  return next.getTime() - now.getTime();
}

export async function showReminder(options?: { title?: string; body?: string; tag?: string }) {
  const title = options?.title ?? 'Кодшаг';
  const body = options?.body ?? 'Пора 20–30 минут frontend. Открой следующий урок.';
  const tag = options?.tag ?? 'kodshag-study';
  const icon = absoluteAsset('favicon.svg');

  if (!notificationsSupported() || Notification.permission !== 'granted') {
    throw new Error('Нет разрешения на уведомления');
  }

  const base = appBase();
  let reg = await navigator.serviceWorker.getRegistration(base);
  if (!reg) {
    reg = (await registerServiceWorker()) ?? undefined;
    if (reg) {
      await navigator.serviceWorker.ready;
      reg = await navigator.serviceWorker.getRegistration(base);
    }
  }

  if (reg) {
    await reg.showNotification(title, {
      body,
      icon,
      badge: icon,
      tag,
      data: { url: base },
    } as NotificationOptions);
    return;
  }

  // Fallback when SW is unavailable
  new Notification(title, { body, icon, tag });
}

export function clearScheduledReminder() {
  if (scheduledTimer) {
    clearTimeout(scheduledTimer);
    scheduledTimer = null;
  }
}

export function scheduleReminder(settings: ReminderSettings) {
  clearScheduledReminder();
  if (!settings.enabled || settings.permission !== 'granted') return;

  const delay = msUntilNext(settings.hour, settings.minute);
  scheduledTimer = setTimeout(() => {
    void showReminder().finally(() => {
      scheduleReminder(loadReminderSettings());
    });
  }, delay);
}

export function formatTime(hour: number, minute: number): string {
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
}

export function nextReminderLabel(hour: number, minute: number): string {
  const ms = msUntilNext(hour, minute);
  const mins = Math.round(ms / 60000);
  if (mins < 60) return `через ${mins} мин`;
  const hours = Math.floor(mins / 60);
  const rem = mins % 60;
  if (rem === 0) return `через ${hours} ч`;
  return `через ${hours} ч ${rem} мин`;
}
