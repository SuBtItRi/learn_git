const KEY = 'kodshag-progress-v1';

export type ProgressState = {
  completed: string[]; // lesson ids
  practiceDone: Record<string, string[]>; // lessonId -> practice ids
  lastLesson?: { moduleId: string; lessonId: string };
  streak: number;
  lastStudyDate?: string; // YYYY-MM-DD local
};

function todayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function yesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      return { completed: [], practiceDone: {}, streak: 0 };
    }
    const parsed = JSON.parse(raw) as ProgressState;
    return {
      completed: parsed.completed ?? [],
      practiceDone: parsed.practiceDone ?? {},
      lastLesson: parsed.lastLesson,
      streak: parsed.streak ?? 0,
      lastStudyDate: parsed.lastStudyDate,
    };
  } catch {
    return { completed: [], practiceDone: {}, streak: 0 };
  }
}

export function saveProgress(state: ProgressState) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function markStudied(state: ProgressState): ProgressState {
  const today = todayKey();
  if (state.lastStudyDate === today) return state;
  let streak = 1;
  if (state.lastStudyDate === yesterdayKey()) {
    streak = (state.streak || 0) + 1;
  }
  return { ...state, streak, lastStudyDate: today };
}

export function completeLesson(
  state: ProgressState,
  moduleId: string,
  lessonId: string,
): ProgressState {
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

export function setLastLesson(
  state: ProgressState,
  moduleId: string,
  lessonId: string,
): ProgressState {
  return { ...state, lastLesson: { moduleId, lessonId } };
}
