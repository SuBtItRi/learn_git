import { getSessionUser, userStorageKey } from './auth';
import { defaultMiraSession, type MiraSession } from './miraSession';
import type { ReminderSettings } from './notifications';
import type { ProgressState } from './progress';

const PROGRESS_BASE = 'kodshag-progress-v3';
const MIRA_BASE = 'kodshag-mira-session-v2';
const REMINDERS_BASE = 'kodshag-reminders-v1';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function progressKey(userId?: string | null) {
  return userStorageKey(PROGRESS_BASE, userId);
}

export function miraKey(userId?: string | null) {
  return userStorageKey(MIRA_BASE, userId);
}

export function remindersKey(userId?: string | null) {
  return userStorageKey(REMINDERS_BASE, userId);
}

export function loadUserProgress(userId?: string | null): ProgressState {
  const parsed = readJson<ProgressState | null>(progressKey(userId), null);
  if (!parsed) {
    return { completed: [], practiceDone: {}, examDone: {}, completedBlocks: [], streak: 0 };
  }
  return {
    completed: parsed.completed ?? [],
    practiceDone: parsed.practiceDone ?? {},
    examDone: parsed.examDone ?? {},
    completedBlocks: parsed.completedBlocks ?? [],
    lastLesson: parsed.lastLesson,
    streak: parsed.streak ?? 0,
    lastStudyDate: parsed.lastStudyDate,
  };
}

export function saveUserProgress(state: ProgressState, userId?: string | null) {
  localStorage.setItem(progressKey(userId), JSON.stringify(state));
}

export function loadUserMira(userId?: string | null): MiraSession {
  return {
    ...defaultMiraSession(),
    ...readJson<Partial<MiraSession>>(miraKey(userId), {}),
  };
}

export function saveUserMira(session: MiraSession, userId?: string | null) {
  localStorage.setItem(miraKey(userId), JSON.stringify(session));
}

export function loadUserReminders(userId?: string | null): ReminderSettings {
  const unsupported = typeof window === 'undefined' || !('Notification' in window);
  const parsed = readJson<Partial<ReminderSettings>>(remindersKey(userId), {});
  return {
    enabled: !!parsed.enabled,
    hour: Math.min(23, Math.max(0, parsed.hour ?? 19)),
    minute: Math.min(59, Math.max(0, parsed.minute ?? 0)),
    permission: unsupported
      ? 'unsupported'
      : ((Notification.permission as NotificationPermission) ?? 'default'),
    earliestDay: parsed.earliestDay ?? null,
  };
}

export function saveUserReminders(settings: ReminderSettings, userId?: string | null) {
  localStorage.setItem(remindersKey(userId), JSON.stringify(settings));
}

/** Move anonymous/legacy data into a freshly created account once. */
export function migrateLegacyDataToUser(userId: string) {
  const map: Array<[string, string]> = [
    [PROGRESS_BASE, progressKey(userId)],
    [MIRA_BASE, miraKey(userId)],
    ['kodshag-mira-session-v1', miraKey(userId)],
    [REMINDERS_BASE, remindersKey(userId)],
  ];
  for (const [from, to] of map) {
    if (localStorage.getItem(to)) continue;
    const legacy = localStorage.getItem(from);
    if (legacy) localStorage.setItem(to, legacy);
  }
}

export type AccountBackup = {
  version: 1;
  exportedAt: string;
  login: string;
  displayName: string;
  progress: ProgressState;
  mira: MiraSession;
  reminders: ReminderSettings;
};

export function exportCurrentAccountBackup(): AccountBackup | null {
  const user = getSessionUser();
  if (!user) return null;
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    login: user.login,
    displayName: user.displayName,
    progress: loadUserProgress(user.id),
    mira: loadUserMira(user.id),
    reminders: loadUserReminders(user.id),
  };
}

export function importAccountBackup(
  backup: AccountBackup,
): { ok: true } | { ok: false; error: string } {
  const user = getSessionUser();
  if (!user) return { ok: false, error: 'Нужно войти в аккаунт' };
  if (!backup || backup.version !== 1) return { ok: false, error: 'Неверный файл бэкапа' };
  if (!backup.progress) return { ok: false, error: 'В файле нет прогресса' };

  saveUserProgress(
    {
      completed: backup.progress.completed ?? [],
      practiceDone: backup.progress.practiceDone ?? {},
      examDone: backup.progress.examDone ?? {},
      completedBlocks: backup.progress.completedBlocks ?? [],
      lastLesson: backup.progress.lastLesson,
      streak: backup.progress.streak ?? 0,
      lastStudyDate: backup.progress.lastStudyDate,
    },
    user.id,
  );
  if (backup.mira) saveUserMira({ ...defaultMiraSession(), ...backup.mira }, user.id);
  if (backup.reminders) saveUserReminders(backup.reminders, user.id);
  return { ok: true };
}
