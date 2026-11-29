const SETTINGS_KEY = 'kodshag-reminders-v1';

export type ReminderSettings = {
  enabled: boolean;
  hour: number;
  minute: number;
  permission: NotificationPermission | 'unsupported';
};

type TimerHandle = ReturnType<typeof setTimeout>;

let scheduledTimer: TimerHandle | null = null;

export function loadReminderSettings(): ReminderSettings {
  const unsupported =
    typeof window === 'undefined' || !('Notification' in window);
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
    const base = import.meta.env.BASE_URL || '/';
    return await navigator.serviceWorker.register(`${base}sw.js`);
  } catch {
    return null;
  }
}

export async function requestPermission(): Promise<NotificationPermission | 'unsupported'> {
  if (!('Notification' in window)) return 'unsupported';
  if (Notification.permission === 'granted') return 'granted';
  if (Notification.permission === 'denied') return 'denied';
  return await Notification.requestPermission();
}

function msUntilNext(hour: number, minute: number): number {
  const now = new Date();
  const next = new Date();
  next.setHours(hour, minute, 0, 0);
  if (next.getTime() <= now.getTime()) {
    next.setDate(next.getDate() + 1);
  }
  return next.getTime() - now.getTime();
}

async function showReminder() {
  const title = 'Кодшаг';
  const body = 'Пора 20–30 минут frontend. Открой следующий урок.';
  const reg = await navigator.serviceWorker?.getRegistration();
  if (reg?.active) {
    reg.active.postMessage({ type: 'SHOW_REMINDER', title, body });
    return;
  }
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification(title, { body, icon: '/favicon.svg', tag: 'kodshag-study' });
  }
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
  scheduledTimer = setTimeout(async () => {
    await showReminder();
    // Re-arm for the next day while the app/tab is alive
    scheduleReminder(loadReminderSettings());
  }, delay);
}

export function formatTime(hour: number, minute: number): string {
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
}
