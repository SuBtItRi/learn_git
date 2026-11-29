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

/** Turns a topic into several micro-lessons: theory + practice drills */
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
  practices: Omit<Practice, 'id'>[];
  drillTitles?: string[];
}): Lesson[] {
  const baseId = `${opts.blockId}-${opts.slug}`;
  const theory: TheoryBlock[] = opts.intro.map(p);
  if (opts.points?.length) theory.push(list(...opts.points));
  if (opts.tip) theory.push(tip(opts.tip));
  if (opts.sample) theory.push(code(opts.sample, opts.sampleLabel));

  const mainPractices: Practice[] = opts.practices.map((pr, i) => ({
    ...pr,
    id: `${baseId}-p${i + 1}`,
  }));

  const lessons: Lesson[] = [
    lesson(baseId, opts.title, opts.minutes ?? 8, theory, mainPractices.slice(0, 2)),
  ];

  // Extra drill lessons from remaining practices / generated repeats
  const drills = opts.drillTitles ?? [];
  drills.forEach((title, i) => {
    const pr = mainPractices[Math.min(i + 1, mainPractices.length - 1)];
    const drillPractice: Practice = {
      ...pr,
      id: `${baseId}-d${i + 1}-${uid('x')}`,
      prompt: `${pr.prompt} (закрепление)`,
    };
    lessons.push(
      lesson(
        `${baseId}-drill-${i + 1}`,
        title,
        6,
        [
          p(`Закрепляем тему «${opts.title}». Мира просит сделать практику ещё раз — так знание остаётся.`),
          tip('Пиши сама, даже если кажется, что уже поняла. Мышцы пальцев тоже учатся.'),
          ...(opts.sample ? [code(opts.sample)] : []),
        ],
        [drillPractice, ...(mainPractices[0] ? [{ ...mainPractices[0], id: `${baseId}-d${i + 1}-b` }] : [])],
      ),
    );
  });

  return lessons;
}
