export type UserGender = 'female' | 'male' | 'other';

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
  {
    id: 'other',
    label: 'Другое / не указывать',
    miraLine: 'Ок, буду говорить нейтрально — как тебе комфортнее.',
  },
];

/** Short adjective for “ready” in Mira prompts */
export function readyWord(gender?: UserGender | null): string {
  if (gender === 'male') return 'готов';
  if (gender === 'female') return 'готова';
  return 'готовы';
}

export function readyWordCap(gender?: UserGender | null): string {
  const w = readyWord(gender);
  return w.charAt(0).toUpperCase() + w.slice(1);
}

export function tiredLabel(gender?: UserGender | null): string {
  if (gender === 'male') return 'Устал';
  if (gender === 'female') return 'Устала';
  return 'Устал(а)';
}

export function studentWord(gender?: UserGender | null): string {
  if (gender === 'male') return 'ученик';
  if (gender === 'female') return 'ученица';
  return 'ученик(ца)';
}
