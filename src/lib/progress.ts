import { curriculum, findBlock } from '../data/curriculum';
import { userStorageKey } from './storageKeys';

export type ProgressState = {
  completed: string[];
  practiceDone: Record<string, string[]>;
  examDone: Record<string, string[]>;
  completedBlocks: string[];
  lastLesson?: { moduleId: string; lessonId: string };
  streak: number;
  lastStudyDate?: string;
};

function storageKey() {
  return userStorageKey('kodshag-progress-v3');
}

function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function yesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function empty(): ProgressState {
  return {
    completed: [],
    practiceDone: {},
    examDone: {},
    completedBlocks: [],
    streak: 0,
  };
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(storageKey());
    if (!raw) return empty();
    const parsed = JSON.parse(raw) as ProgressState;
    return {
      completed: parsed.completed ?? [],
      practiceDone: parsed.practiceDone ?? {},
      examDone: parsed.examDone ?? {},
      completedBlocks: parsed.completedBlocks ?? [],
      lastLesson: parsed.lastLesson,
      streak: parsed.streak ?? 0,
      lastStudyDate: parsed.lastStudyDate,
    };
  } catch {
    return empty();
  }
}

export function saveProgress(state: ProgressState) {
  localStorage.setItem(storageKey(), JSON.stringify(state));
}

export function markStudied(state: ProgressState): ProgressState {
  const today = todayKey();
  if (state.lastStudyDate === today) return state;
  let streak = 1;
  if (state.lastStudyDate === yesterdayKey()) streak = (state.streak || 0) + 1;
  return { ...state, streak, lastStudyDate: today };
}

export function isBlockUnlocked(state: ProgressState, blockId: string): boolean {
  const idx = curriculum.findIndex((b) => b.id === blockId);
  if (idx <= 0) return true;
  const prev = curriculum[idx - 1];
  return state.completedBlocks.includes(prev.id);
}

export function isBlockLessonsComplete(state: ProgressState, blockId: string): boolean {
  const block = findBlock(blockId);
  if (!block) return false;
  return block.lessons.every((l) => state.completed.includes(l.id));
}

export function isBlockExamPassed(state: ProgressState, blockId: string): boolean {
  const block = findBlock(blockId);
  if (!block) return false;
  const done = state.examDone[blockId] ?? [];
  return block.exam.every((q) => done.includes(q.id));
}

export function completeLesson(
  state: ProgressState,
  moduleId: string,
  lessonId: string,
): ProgressState {
  if (!isBlockUnlocked(state, moduleId)) return state;
  const completed = state.completed.includes(lessonId)
    ? state.completed
    : [...state.completed, lessonId];
  return markStudied({
    ...state,
    completed,
    lastLesson: { moduleId, lessonId },
  });
}

export function markPractice(
  state: ProgressState,
  lessonId: string,
  practiceId: string,
): ProgressState {
  const prev = state.practiceDone[lessonId] ?? [];
  const practiceDone = {
    ...state.practiceDone,
    [lessonId]: prev.includes(practiceId) ? prev : [...prev, practiceId],
  };
  return markStudied({ ...state, practiceDone });
}

export function markExamPractice(
  state: ProgressState,
  blockId: string,
  practiceId: string,
): ProgressState {
  if (!isBlockUnlocked(state, blockId)) return state;
  if (!isBlockLessonsComplete(state, blockId)) return state;
  const prev = state.examDone[blockId] ?? [];
  const examDone = {
    ...state.examDone,
    [blockId]: prev.includes(practiceId) ? prev : [...prev, practiceId],
  };
  let next = markStudied({ ...state, examDone });
  if (isBlockExamPassed(next, blockId) && !next.completedBlocks.includes(blockId)) {
    next = {
      ...next,
      completedBlocks: [...next.completedBlocks, blockId],
    };
  }
  return next;
}

export function setLastLesson(
  state: ProgressState,
  moduleId: string,
  lessonId: string,
): ProgressState {
  return { ...state, lastLesson: { moduleId, lessonId } };
}
