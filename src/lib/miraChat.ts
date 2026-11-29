import { addressAs, type UserGender } from './gender';
import type { MiraEmotion } from './miraSession';
import type { ProgressState } from './progress';

export type ChatPhase = 'before' | 'after' | 'during' | 'idle';

export type ChatMessage = {
  id: string;
  role: 'mira' | 'user';
  text: string;
};

export type MiraAiReply = {
  text: string;
  emotion: MiraEmotion;
};

function norm(s: string) {
  return s
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[^a-zа-я0-9\s]/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function hasAny(t: string, words: string[]) {
  return words.some((w) => t.includes(w));
}

export function detectChatPhase(
  pathname: string,
  progress: ProgressState,
  readyToday: boolean,
): ChatPhase {
  if (pathname.startsWith('/lesson/') || pathname.startsWith('/exam/')) return 'during';
  if (readyToday || progress.completed.length > 0) return 'after';
  return 'before';
}

export function miraChatGreeting(
  name: string,
  phase: ChatPhase,
  gender?: UserGender | null,
): MiraAiReply {
  const n = name || 'друг';
  if (phase === 'before') {
    return {
      emotion: 'care',
      text: addressAs(
        `${n}, я рядом. Можешь рассказать, как ты, или спросить что угодно перед уроком — я поддержу.`,
        gender,
      ),
    };
  }
  if (phase === 'after') {
    return {
      emotion: 'happy',
      text: addressAs(
        `${n}, ты уже поработала — горжусь. Хочешь выговориться, спросить про код или просто побыть со мной?`,
        gender,
      ),
    };
  }
  if (phase === 'during') {
    return {
      emotion: 'care',
      text: addressAs(
        `${n}, я тихо тут. Если застряла на практике или тяжело — напиши, разберём вместе.`,
        gender,
      ),
    };
  }
  return {
    emotion: 'happy',
    text: addressAs(`${n}, привет! Напиши мне — я твоя ИИ-помощница рядом с уроками.`, gender),
  };
}

export const CHAT_QUICK: Record<ChatPhase, string[]> = {
  before: ['Немного волнуюсь', 'Не знаю с чего начать', 'Готов(а) учиться', 'Расскажи совет'],
  after: ['Устала после урока', 'Было сложно', 'Хочу ещё', 'Похвали меня'],
  during: ['Не понимаю задание', 'Ошибка в коде', 'Нужна пауза', 'Поддержи'],
  idle: ['Как дела у тебя?', 'Дай мотивацию', 'Что делать дальше?'],
};

/** Tiny local “AI”: intent rules + soft fallback. No API key needed. */
export function miraAiReply(
  userText: string,
  opts: {
    name: string;
    phase: ChatPhase;
    gender?: UserGender | null;
    completedCount: number;
  },
): MiraAiReply {
  const t = norm(userText);
  const name = opts.name || 'друг';
  const g = opts.gender;
  const say = (femaleText: string, emotion: MiraEmotion = 'care'): MiraAiReply => ({
    emotion,
    text: addressAs(femaleText, g),
  });

  if (!t) {
    return say('Напиши хоть пару слов — я слушаю.', 'care');
  }

  if (hasAny(t, ['привет', 'здравств', 'хей', 'hi', 'hello'])) {
    return say(`И тебе привет, ${name}! Я здесь. Что на душе?`, 'happy');
  }

  if (hasAny(t, ['пока', 'бай', 'увидимся', 'спокойной'])) {
    return say(`До связи, ${name}. Я буду ждать тебя у следующего урока.`, 'happy');
  }

  if (hasAny(t, ['устал', 'устала', 'нет сил', 'выгорел', 'выгорела', 'спать хочу'])) {
    return say(
      'Понимаю… Усталость — не слабость. Можно один крошечный шаг или честный отдых. Я не давлю.',
      'care',
    );
  }

  if (hasAny(t, ['груст', 'плох', 'тяжел', 'тревож', 'боюсь', 'волную', 'страшно'])) {
    return say(
      `${name}, мне жаль, что сейчас тяжело. Ты не одна. Давай медленно: вдох — и только то, что по силам.`,
      'sad',
    );
  }

  if (hasAny(t, ['ошиб', 'баг', 'не работает', 'не компил', 'красн', 'fail', 'error'])) {
    return say(
      'Ошибка — нормальная часть кода, правда. Прочитай сообщение, найди одну строку, поправь. Я верю, что у тебя получится.',
      'care',
    );
  }

  if (hasAny(t, ['не понима', 'сложно', 'трудн', 'застрял', 'застряла', 'хелп', 'help', 'помог'])) {
    return say(
      'Ок, давай упрощать. Перечитай теорию ещё раз, потом сделай только первое задание. Если снова стоп — напиши, что именно непонятно.',
      'care',
    );
  }

  if (hasAny(t, ['похвал', 'горж', 'молодец', 'я смог', 'я смогла', 'получилось', 'сдал', 'сдала'])) {
    return say(
      `Я горжусь тобой, ${name}! Ты реально двигаешься — это видно. Запомни это чувство.`,
      'happy',
    );
  }

  if (hasAny(t, ['мотивац', 'вдохнов', 'зачем', 'лень', 'не хочу', 'скип', 'пропу'])) {
    return say(
      'Иногда лень — просто страх начала. Открой урок на две минуты. Часто этого хватает, чтобы втянуться.',
      'care',
    );
  }

  if (hasAny(t, ['что дальше', 'дальше', 'следующ', 'куда', 'какой урок'])) {
    if (opts.phase === 'after' || opts.completedCount > 0) {
      return say(
        'Дальше — следующий урок в «Пути». Можно сначала перевести дух, потом продолжить. Я рядом.',
        'happy',
      );
    }
    return say('Открой «Путь» и первый доступный урок. Теория, потом практика — я подстрахую.', 'happy');
  }

  if (hasAny(t, ['совет', 'как уч', 'как заниматься', 'план'])) {
    return say(
      'Простой план: 15–25 минут, один урок, без телефона рядом. Лучше коротко каждый день, чем редко и долго.',
      'care',
    );
  }

  if (hasAny(t, ['пауза', 'отдых', 'перерыв', 'позже'])) {
    return say(
      'Пауза — тоже забота о себе. Поставь напоминание в Аккаунте и возвращайся, когда будет легче. Я подожду.',
      'care',
    );
  }

  if (hasAny(t, ['люблю', 'нравишься', 'классная', 'спасибо', 'благодар'])) {
    return say(`Мне тепло это слышать, ${name}. Спасибо, что доверяешь мне. Мы команда.`, 'happy');
  }

  if (hasAny(t, ['кто ты', 'ты ии', 'ты бот', 'нейросет', 'chatgpt'])) {
    return say(
      'Я Мира — простая ИИ-помощница внутри Кодшаг. Я не заменяю учителя, но могу поддержать, подсказать темп и не дать сдаться.',
      'happy',
    );
  }

  if (opts.phase === 'before' && hasAny(t, ['готов', 'готова', 'начнем', 'начина', 'к уроку'])) {
    return say('Тогда вперёд! Жми «К уроку» — я останусь рядом на случай, если понадоблюсь.', 'happy');
  }

  if (opts.phase === 'after' && hasAny(t, ['ещё', 'еще', 'продолж', 'дальше урок'])) {
    return say('Огонь! Можно брать следующий урок, пока горячо. Или отдохни 5 минут — и снова в путь.', 'happy');
  }

  // Soft generative-ish fallback from keywords length / phase
  const fallbacks: Record<ChatPhase, string[]> = {
    before: [
      `${name}, перед уроком нормально волноваться. Мы сделаем маленький шаг — и станет спокойнее.`,
      'Я рядом. Можешь писать коротко: «страшно», «лень», «готова» — я подхвачу.',
      'Давай без идеала: открыть урок уже победа. Я поддержу.',
    ],
    after: [
      `Ты уже сделала часть пути (${opts.completedCount} уроков в прогрессе) — это важно, ${name}.`,
      'После урока можно выдохнуть. Если что-то осталось мутным — напиши, разложим по полочкам.',
      'Хорошая работа. Я рядом, если хочется просто поболтать или получить пинок мотивации.',
    ],
    during: [
      'Не торопись. Одна мысль за раз. Если покажешь, где застряла — помогу словами.',
      'Практика иногда злит — это ок. Сделай паузу на глоток воды и вернись к заданию.',
      'Я здесь. Напиши «не понимаю» или «ошибка» — подскажу, с чего начать.',
    ],
    idle: [
      `Я слушаю тебя, ${name}. Расскажи, что происходит — поддержу.`,
      'Можно про учёбу, настроение или просто «как дела». Я простая, но искренняя.',
      'Напиши, что тебе сейчас нужно: поддержка, совет или толчок к уроку.',
    ],
  };

  const list = fallbacks[opts.phase] ?? fallbacks.idle;
  const idx = Math.abs(t.length + opts.completedCount) % list.length;
  return say(list[idx], 'care');
}
