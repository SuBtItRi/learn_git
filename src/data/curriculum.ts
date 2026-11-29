import { pakBlocks } from './pakProgram';
import type { Block, Lesson } from './types';

export type { Block, Lesson, Module, Practice, PracticeKind, TheoryBlock } from './types';

export const programMeta = {
  college: 'ПАК',
  code: 'Программно-аппаратные комплексы',
  title: 'Программно-аппаратные комплексы',
  qualification: 'Разработка ПО, серверы, кибербезопасность, управление проектами',
};

/** 24 блока = дисциплины программы; следующий открывается после экзамена */
export const curriculum: Block[] = pakBlocks;

export function allLessons(): { module: Block; lesson: Lesson }[] {
  return curriculum.flatMap((module) =>
    module.lessons.map((lesson) => ({ module, lesson })),
  );
}

export function findLesson(moduleId: string, lessonId: string) {
  const module = curriculum.find((m) => m.id === moduleId);
  const lesson = module?.lessons.find((l) => l.id === lessonId);
  if (!module || !lesson) return null;
  return { module, lesson };
}

export function findBlock(blockId: string) {
  return curriculum.find((b) => b.id === blockId) ?? null;
}

export function nextLesson(moduleId: string, lessonId: string) {
  const block = findBlock(moduleId);
  if (!block) return null;
  const idx = block.lessons.findIndex((l) => l.id === lessonId);
  if (idx < 0) return null;
  if (idx < block.lessons.length - 1) {
    return { module: block, lesson: block.lessons[idx + 1] };
  }
  return null;
}

export function totalLessonCount() {
  return allLessons().length;
}

export function blockIndex(blockId: string) {
  return curriculum.findIndex((b) => b.id === blockId);
}
