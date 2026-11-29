export type MiraEmotion = 'neutral' | 'happy' | 'sad' | 'care';

export type MiraStep =
  | 'mood'
  | 'mood-reply'
  | 'ready'
  | 'postpone-today'
  | 'closing'
  | 'minimized';

export type UserMood = 'great' | 'ok' | 'tired' | 'sad';

export type PostponeSlot = 'morning' | 'lunch' | 'evening' | 'tomorrow';

export type MiraSession = {
  step: MiraStep;
  mood: UserMood | null;
  emotion: MiraEmotion;
  message: string;
  postponeSlot: PostponeSlot | null;
  readyToday: boolean;
  dayKey: string;
};

const KEY = 'kodshag-mira-session-v1';

export const MOOD_OPTIONS: { id: UserMood; label: string; emotion: MiraEmotion; reply: string }[] =
  [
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

export const SLOT_OPTIONS: {
  id: Exclude<PostponeSlot, 'tomorrow'>;
  label: string;
  hour: number;
  minute: number;
  meetLine: string;
}[] = [
  { id: 'morning', label: 'Утром', hour: 9, minute: 0, meetLine: 'Встретимся утром. Я буду ждать.' },
  {
    id: 'lunch',
    label: 'В обед',
    hour: 13,
    minute: 0,
    meetLine: 'Встретимся в обед. Я приготовлю тебе урок.',
  },
  {
    id: 'evening',
    label: 'Вечером',
    hour: 19,
    minute: 0,
    meetLine: 'Встретимся вечером. Договорились?',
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
    postponeSlot: null,
    readyToday: false,
    dayKey: todayKey(),
  };
}

export function loadMiraSession(): MiraSession {
  try {
    const raw = localStorage.getItem(KEY);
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
  localStorage.setItem(KEY, JSON.stringify(session));
}

export function miraPortrait(emotion: MiraEmotion): string {
  const base = import.meta.env.BASE_URL || '/';
  const file =
    emotion === 'happy'
      ? 'mira-happy.jpg'
      : emotion === 'sad'
        ? 'mira-sad.jpg'
        : emotion === 'care'
          ? 'mira-care.jpg'
          : 'mira-neutral.jpg';
  return `${base}mira/${file}`;
}
