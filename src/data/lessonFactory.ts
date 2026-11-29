import type { Lesson, Practice, TheoryBlock } from './types';

let seq = 0;
const uid = (prefix: string) => `${prefix}-${++seq}`;

export function resetLessonFactoryIds() {
  seq = 0;
}

export function lesson(
  id: string,
  title: string,
  minutes: number,
  theory: TheoryBlock[],
  practice: Practice[],
): Lesson {
  return { id, title, minutes, theory, practice };
}

export function p(text: string): TheoryBlock {
  return { type: 'p', text };
}

export function tip(text: string): TheoryBlock {
  return { type: 'callout', text };
}

export function code(codeText: string, label?: string): TheoryBlock {
  return { type: 'code', code: codeText, label };
}

export function list(...items: string[]): TheoryBlock {
  return { type: 'list', items };
}

export function choice(
  id: string,
  prompt: string,
  options: string[],
  answer: string,
  hint?: string,
): Practice {
  return { id, kind: 'choice', prompt, options, answer, hint };
}

export function fill(id: string, prompt: string, answer: string, hint?: string): Practice {
  return { id, kind: 'fill', prompt, answer, placeholder: 'ответ', hint };
}

export function writeCode(
  id: string,
  prompt: string,
  mustInclude: string[],
  starterCode = '',
  hint?: string,
  answer?: string | string[],
): Practice {
  return { id, kind: 'code', prompt, mustInclude, starterCode, hint, answer };
}

export type TopicPractice = Omit<Practice, 'id'>;

export type DrillSpec = {
  title: string;
  intro: string[];
  points?: string[];
  tip?: string;
  sample?: string;
  sampleLabel?: string;
  practices: TopicPractice[];
};

function buildTheory(opts: {
  intro: string[];
  points?: string[];
  tip?: string;
  sample?: string;
  sampleLabel?: string;
  practiceHints?: string[];
}): TheoryBlock[] {
  const theory: TheoryBlock[] = opts.intro.map(p);
  if (opts.points?.length) theory.push(list(...opts.points));
  if (opts.practiceHints?.length) {
    theory.push(p('После теории сделай практику ниже — задания ровно по этой теме:'));
    theory.push(list(...opts.practiceHints));
  }
  if (opts.tip) theory.push(tip(opts.tip));
  if (opts.sample) theory.push(code(opts.sample, opts.sampleLabel));
  return theory;
}

function withIds(baseId: string, practices: TopicPractice[], prefix: string): Practice[] {
  return practices.map((pr, i) => ({
    ...pr,
    id: `${baseId}-${prefix}${i + 1}`,
  }));
}

/**
 * One topic → main lesson + independent drills.
 * Each drill must have its own theory and practices (no reuse of parent tasks).
 */
export function expandTopic(opts: {
  blockId: string;
  slug: string;
  title: string;
  minutes?: number;
  intro: string[];
  points?: string[];
  tip?: string;
  sample?: string;
  sampleLabel?: string;
  practices: TopicPractice[];
  drills: DrillSpec[];
}): Lesson[] {
  const baseId = `${opts.blockId}-${opts.slug}`;
  const mainPracticeHints = opts.practices.map((pr) => pr.prompt);
  const theory = buildTheory({
    intro: opts.intro,
    points: opts.points,
    tip: opts.tip,
    sample: opts.sample,
    sampleLabel: opts.sampleLabel,
    practiceHints: mainPracticeHints,
  });

  const mainPractices = withIds(baseId, opts.practices, 'p');
  const lessons: Lesson[] = [
    lesson(baseId, opts.title, opts.minutes ?? 12, theory, mainPractices),
  ];

  opts.drills.forEach((drill, i) => {
    const drillId = `${baseId}-drill-${i + 1}`;
    const drillTheory = buildTheory({
      intro: drill.intro,
      points: drill.points,
      tip: drill.tip,
      sample: drill.sample,
      sampleLabel: drill.sampleLabel,
      practiceHints: drill.practices.map((pr) => pr.prompt),
    });
    const drillPractices = withIds(drillId, drill.practices, 'p');
    // Touch uid so ids stay unique if callers rely on factory sequence elsewhere.
    uid('d');
    lessons.push(lesson(drillId, drill.title, 8, drillTheory, drillPractices));
  });

  return lessons;
}
