import { useEffect, useState } from 'react';
import {
  completeLesson,
  loadProgress,
  markExamPractice,
  markPractice,
  saveProgress,
  setLastLesson,
  type ProgressState,
} from '../lib/progress';

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  return {
    progress,
    completeLesson(moduleId: string, lessonId: string) {
      setProgress((p) => completeLesson(p, moduleId, lessonId));
    },
    markPractice(lessonId: string, practiceId: string) {
      setProgress((p) => markPractice(p, lessonId, practiceId));
    },
    markExamPractice(blockId: string, practiceId: string) {
      setProgress((p) => markExamPractice(p, blockId, practiceId));
    },
    rememberLesson(moduleId: string, lessonId: string) {
      setProgress((p) => setLastLesson(p, moduleId, lessonId));
    },
  };
}
