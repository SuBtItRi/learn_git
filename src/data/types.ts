export type PracticeKind = 'choice' | 'fill' | 'code';

export type Practice = {
  id: string;
  kind: PracticeKind;
  prompt: string;
  hint?: string;
  options?: string[];
  answer?: string | string[];
  placeholder?: string;
  starterCode?: string;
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

/** @deprecated use Block; kept for gradual rename */
export type Module = Block;

export type Block = {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  /** Short goal of the block */
  goal: string;
  lessons: Lesson[];
  /** Final test — must pass to unlock the next block */
  exam: Practice[];
};
