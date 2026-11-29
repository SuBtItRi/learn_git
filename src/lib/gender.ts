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

/** Short adjective for “ready” in Mira prompts */
export function readyWord(gender?: UserGender | null): string {
  if (gender === 'male') return 'готов';
  return 'готова';
}

export function readyWordCap(gender?: UserGender | null): string {
  const w = readyWord(gender);
  return w.charAt(0).toUpperCase() + w.slice(1);
}

export function tiredLabel(gender?: UserGender | null): string {
  if (gender === 'male') return 'Устал';
  return 'Устала';
}

export function studentWord(gender?: UserGender | null): string {
  if (gender === 'male') return 'ученик';
  return 'ученица';
}
