import { useEffect, useState } from 'react';
import { syncProgressUp } from '../lib/cloudSync';
import {
  completeLesson,
  loadProgress,
  markExamPractice,
  markPractice,
  saveProgress,
  setLastLesson,
  type ProgressState,
} from '../lib/progress';

const empty = (): ProgressState => ({
  completed: [],
  practiceDone: {},
  examDone: {},
  completedBlocks: [],
  streak: 0,
});

export function useProgress(userId: string | null) {
  const [progress, setProgress] = useState<ProgressState>(() =>
    userId ? loadProgress() : empty(),
  );

  useEffect(() => {
    if (!userId) {
      setProgress(empty());
      return;
    }
    setProgress(loadProgress());
    const onCloud = () => setProgress(loadProgress());
    window.addEventListener('kodshag-cloud-synced', onCloud);
    return () => window.removeEventListener('kodshag-cloud-synced', onCloud);
  }, [userId]);

  useEffect(() => {
    if (!userId) return;
    saveProgress(progress);
    const t = window.setTimeout(() => {
      void syncProgressUp(userId, progress);
    }, 400);
    return () => window.clearTimeout(t);
  }, [progress, userId]);

  return {
    progress,
    reload() {
      if (userId) setProgress(loadProgress());
    },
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
