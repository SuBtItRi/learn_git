import type { AuthUser } from './auth';
import { tiredLabel, type UserGender } from './gender';
import { userStorageKey } from './storageKeys';

export type MiraEmotion = 'neutral' | 'happy' | 'sad' | 'care';

export type MiraStep =
  | 'intro'
  | 'meet-name'
  | 'meet-name-edit'
  | 'meet-gender'
  | 'meet-why'
  | 'welcome-back'
  | 'mood'
  | 'mood-reply'
  | 'ready'
  | 'chat'
  | 'postpone-today'
  | 'postpone-tomorrow'
  | 'closing'
  | 'minimized';

export type UserMood = 'great' | 'ok' | 'tired' | 'sad';

export type PostponeKind = 'today' | 'tomorrow' | null;

export type MiraGoalId = 'zero' | 'refresh' | 'college' | 'curious';

export type MiraSession = {
  step: MiraStep;
  mood: UserMood | null;
  emotion: MiraEmotion;
  message: string;
  postponeKind: PostponeKind;
  readyToday: boolean;
  dayKey: string;
  goal?: MiraGoalId | null;
};

const MOOD_BASE: { id: UserMood; label: string; emotion: MiraEmotion; reply: string }[] = [
  {
    id: 'great',
    label: 'Отлично',
    emotion: 'happy',
    reply: 'Ура! Такая энергия — самое время для маленького шага вперёд. Я рядом.',
  },
  {
    id: 'ok',
    label: 'Нормально',
    emotion: 'neutral',
    reply: 'Хорошо. Спокойный день тоже подходит для учёбы — без спешки.',
  },
  {
    id: 'tired',
    label: 'Устала',
    emotion: 'care',
    reply: 'Понимаю… Давай мягко: один короткий урок, и можно отдохнуть. Я поддержу.',
  },
  {
    id: 'sad',
    label: 'Грустно',
    emotion: 'sad',
    reply: 'Мне жаль, что тебе тяжело. Если хочешь — посиди со мной на уроке, я буду бережной.',
  },
];

/** Mood chips + replies; tired label follows student gender. */
export function moodOptionsFor(gender?: UserGender | null) {
  return MOOD_BASE.map((opt) =>
    opt.id === 'tired' ? { ...opt, label: tiredLabel(gender) } : opt,
  );
}

/** @deprecated use moodOptionsFor — kept for any static imports */
export const MOOD_OPTIONS = MOOD_BASE;

export const GOAL_OPTIONS: {
  id: MiraGoalId;
  label: string;
  reply: string;
}[] = [
  {
    id: 'zero',
    label: 'Учиться с нуля',
    reply: 'Круто начинать с чистого листа. Я проведу тебя шаг за шагом — без спешки.',
  },
  {
    id: 'refresh',
    label: 'Подтянуть базу',
    reply: 'Отлично. Закрепим фундамент, и дальше будет гораздо легче.',
  },
  {
    id: 'college',
    label: 'Для учёбы / колледжа',
    reply: 'Тогда идём по программе блоков — как в учёбе, только с практикой рядом со мной.',
  },
  {
    id: 'curious',
    label: 'Просто попробовать',
    reply: 'Можно и так! Давай мягко познакомимся с первым уроком — без давления.',
  },
];

function todayKey(d = new Date()) {
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

export function defaultMiraSession(): MiraSession {
  return {
    step: 'mood',
    mood: null,
    emotion: 'neutral',
    message: 'Привет! Я Мира. Как у тебя настроение сегодня?',
    postponeKind: null,
    readyToday: false,
    dayKey: todayKey(),
    goal: null,
  };
}

export function introSession(userName: string): MiraSession {
  return {
    step: 'intro',
    mood: null,
    emotion: 'happy',
    message: `Привет! Я Мира — твоя учительница в Кодшаге. Очень рада тебя видеть${userName ? `, ${userName}` : ''}. Давай немного познакомимся?`,
    postponeKind: null,
    readyToday: false,
    dayKey: todayKey(),
    goal: null,
  };
}

export function welcomeBackSession(userName: string): MiraSession {
  return {
    step: 'welcome-back',
    mood: null,
    emotion: 'happy',
    message: `С возвращением${userName ? `, ${userName}` : ''}! Я Мира — снова с тобой. Как настроение сегодня?`,
    postponeKind: null,
    readyToday: false,
    dayKey: todayKey(),
    goal: null,
  };
}

export function genderAskSession(userName: string): MiraSession {
  return {
    step: 'meet-gender',
    mood: null,
    emotion: 'care',
    message: `${userName || 'Привет'}, подскажи пол — так мне проще правильно к тебе обращаться.`,
    postponeKind: null,
    readyToday: false,
    dayKey: todayKey(),
    goal: null,
  };
}

/** Build the right first Mira dialogue right after login/register. */
export function sessionAfterAuth(user: AuthUser): MiraSession {
  if (!user.metMira) return introSession(user.displayName);
  if (!user.gender) return genderAskSession(user.displayName);
  return welcomeBackSession(user.displayName);
}

function miraStorageKey() {
  return userStorageKey('kodshag-mira-session-v2');
}

export function loadMiraSession(): MiraSession {
  try {
    const raw = localStorage.getItem(miraStorageKey());
    if (!raw) return defaultMiraSession();
    const parsed = JSON.parse(raw) as MiraSession;
    if (parsed.dayKey !== todayKey()) {
      return defaultMiraSession();
    }
    return {
      ...defaultMiraSession(),
      ...parsed,
      dayKey: todayKey(),
    };
  } catch {
    return defaultMiraSession();
  }
}

export function saveMiraSession(session: MiraSession) {
  localStorage.setItem(miraStorageKey(), JSON.stringify(session));
}

export function seedMiraSession(session: MiraSession) {
  saveMiraSession(session);
}

export function isAcquaintanceStep(step: MiraStep): boolean {
  return (
    step === 'intro' ||
    step === 'meet-name' ||
    step === 'meet-name-edit' ||
    step === 'meet-gender' ||
    step === 'meet-why' ||
    step === 'welcome-back'
  );
}

export function miraPortrait(emotion: MiraEmotion): string {
  const base = import.meta.env.BASE_URL || '/';
  const file =
    emotion === 'happy'
      ? 'mira-happy.png'
      : emotion === 'sad'
        ? 'mira-sad.png'
        : emotion === 'care'
          ? 'mira-care.png'
          : 'mira-neutral.png';
  return `${base}mira/${file}`;
}

export function meetLineForTime(hour: number, minute: number, tomorrow: boolean): string {
  const hh = String(hour).padStart(2, '0');
  const mm = String(minute).padStart(2, '0');
  const when =
    hour < 12 ? 'утром' : hour < 17 ? 'днём' : hour < 22 ? 'вечером' : 'поздним вечером';
  if (tomorrow) {
    return `Как жаль… Но ничего — я буду тебя ждать завтра ${when} в ${hh}:${mm}.`;
  }
  return `Встретимся ${when} в ${hh}:${mm}. Я буду ждать.`;
}

export function defaultPostponeTime(tomorrow: boolean): { hour: number; minute: number } {
  if (tomorrow) return { hour: 9, minute: 0 };
  const now = new Date();
  let hour = now.getHours() + 1;
  if (hour > 22) hour = 22;
  if (hour < 8) hour = 9;
  return { hour, minute: 0 };
}

export function snapMinute(minute: number): number {
  return Math.min(55, Math.max(0, minute - (minute % 5)));
}
