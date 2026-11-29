export type PracticeKind = 'choice' | 'fill' | 'code';

export type Practice = {
  id: string;
  kind: PracticeKind;
  prompt: string;
  hint?: string;
  options?: string[];
  answer?: string | string[];
  placeholder?: string;
  /** Starting code in the mobile editor */
  starterCode?: string;
  /** All these snippets must appear in the answer (case/space insensitive) */
  mustInclude?: string[];
};

export type Lesson = {
  id: string;
  title: string;
  minutes: number;
  theory: TheoryBlock[];
  practice: Practice[];
};

export type TheoryBlock =
  | { type: 'p'; text: string }
  | { type: 'callout'; text: string }
  | { type: 'code'; label?: string; code: string }
  | { type: 'list'; items: string[] };

export type Module = {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  lessons: Lesson[];
};
