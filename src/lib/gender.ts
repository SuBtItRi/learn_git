export type UserGender = 'female' | 'male';

export const GENDER_OPTIONS: { id: UserGender; label: string; miraLine: string }[] = [
  {
    id: 'female',
    label: 'Девушка',
    miraLine: 'Хорошо, буду обращаться к тебе как к девушке.',
  },
  {
    id: 'male',
    label: 'Парень',
    miraLine: 'Хорошо, буду обращаться к тебе как к парню.',
  },
];

export function parseGender(value: unknown): UserGender | null {
  if (value === 'female' || value === 'male') return value;
  return null;
}

function genderStorageKey(uid: string) {
  return `kodshag-u-${uid}-gender`;
}

export function loadStoredGender(uid: string | null | undefined): UserGender | null {
  if (!uid) return null;
  try {
    return parseGender(localStorage.getItem(genderStorageKey(uid)));
  } catch {
    return null;
  }
}

export function storeGender(uid: string, gender: UserGender) {
  try {
    localStorage.setItem(genderStorageKey(uid), gender);
  } catch {
    /* ignore quota */
  }
}

/** Prefer explicit value, then local cache — never invent a gender. */
export function resolveGender(
  ...candidates: unknown[]
): UserGender | null {
  for (const c of candidates) {
    const g = parseGender(c);
    if (g) return g;
  }
  return null;
}

export function byGender(
  gender: UserGender | null | undefined,
  female: string,
  male: string,
): string {
  return gender === 'male' ? male : female;
}

/** Short adjective for “ready” in Mira prompts */
export function readyWord(gender?: UserGender | null): string {
  return byGender(gender, 'готова', 'готов');
}

export function readyWordCap(gender?: UserGender | null): string {
  const w = readyWord(gender);
  return w.charAt(0).toUpperCase() + w.slice(1);
}

export function tiredLabel(gender?: UserGender | null): string {
  return byGender(gender, 'Устала', 'Устал');
}

export function studentWord(gender?: UserGender | null): string {
  return byGender(gender, 'ученица', 'ученик');
}

/** Student-directed feminine → masculine forms (Mira about herself stays feminine). */
const TO_MALE: [string, string][] = [
  ['Научилась', 'Научился'],
  ['научилась', 'научился'],
  ['Разобралась', 'Разобрался'],
  ['разобралась', 'разобрался'],
  ['Справилась', 'Справился'],
  ['справилась', 'справился'],
  ['Вернулась', 'Вернулся'],
  ['вернулась', 'вернулся'],
  ['Написала', 'Написал'],
  ['написала', 'написал'],
  ['Сделала', 'Сделал'],
  ['сделала', 'сделал'],
  ['Выбрала', 'Выбрал'],
  ['выбрала', 'выбрал'],
  ['Поняла', 'Понял'],
  ['поняла', 'понял'],
  ['Устала', 'Устал'],
  ['устала', 'устал'],
  ['Готова', 'Готов'],
  ['готова', 'готов'],
  ['Сама', 'Сам'],
  ['сама', 'сам'],
  ['Пришла', 'Пришёл'],
  ['пришла', 'пришёл'],
  ['Зашла', 'Зашёл'],
  ['зашла', 'зашёл'],
];

/** Rewrite student-facing copy for the chosen gender (default / female keep feminine). */
export function addressAs(text: string, gender?: UserGender | null): string {
  if (gender !== 'male') return text;
  let out = text;
  for (const [from, to] of TO_MALE) {
    out = out.split(from).join(to);
  }
  return out;
}
