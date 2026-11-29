import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { PracticeView } from '../components/PracticeView';
import { TheoryView } from '../components/TheoryView';
import { findLesson, nextLesson } from '../data/curriculum';
import type { UserGender } from '../lib/gender';
import {
  isBlockLessonsComplete,
  isBlockUnlocked,
  type ProgressState,
} from '../lib/progress';

type Props = {
  progress: ProgressState;
  gender?: UserGender | null;
  onOpen: (moduleId: string, lessonId: string) => void;
  onComplete: (moduleId: string, lessonId: string) => void;
  onPractice: (lessonId: string, practiceId: string) => void;
};

export function Lesson({ progress, gender, onOpen, onComplete, onPractice }: Props) {
  const { moduleId = '', lessonId = '' } = useParams();
  const found = findLesson(moduleId, lessonId);
  const [tab, setTab] = useState<'theory' | 'practice'>('theory');

  useEffect(() => {
    setTab('theory');
    if (found && isBlockUnlocked(progress, found.module.id)) {
      onOpen(found.module.id, found.lesson.id);
    }
  }, [moduleId, lessonId]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!found) {
    return (
      <div className="page-head">
        <h1 className="display">Урок не найден</h1>
        <Link className="btn btn-primary" to="/path">
          К программе
        </Link>
      </div>
    );
  }

  if (!isBlockUnlocked(progress, found.module.id)) {
    return <Navigate to="/path" replace />;
  }

  const { module, lesson } = found;
  const donePractice = progress.practiceDone[lesson.id] ?? [];
  const allPracticeDone =
    lesson.practice.length > 0 &&
    lesson.practice.every((p) => donePractice.includes(p.id));
  const completed = progress.completed.includes(lesson.id);
  const nxt = nextLesson(module.id, lesson.id);
  const blockLessonsDone = isBlockLessonsComplete(
    {
      ...progress,
      completed: completed
        ? progress.completed
        : allPracticeDone
          ? [...progress.completed, lesson.id]
          : progress.completed,
    },
    module.id,
  );

  return (
    <>
      <header className="page-head fade-up">
        <div className="muted" style={{ fontSize: '0.9rem' }}>
          {module.title}
        </div>
        <h1 className="display">{lesson.title}</h1>
        <p className="muted" style={{ margin: 0 }}>
          ~{lesson.minutes} мин · теория + практика
        </p>
      </header>

      <div className="lesson-tabs">
        <button
          type="button"
          className={`tab${tab === 'theory' ? ' active' : ''}`}
          onClick={() => setTab('theory')}
        >
          Теория
        </button>
        <button
          type="button"
          className={`tab${tab === 'practice' ? ' active' : ''}`}
          onClick={() => setTab('practice')}
        >
          Практика
        </button>
      </div>

      {tab === 'theory' ? (
        <TheoryView blocks={lesson.theory} gender={gender} />
      ) : (
        <PracticeView
          items={lesson.practice}
          doneIds={donePractice}
          gender={gender}
          onSolved={(pid) => onPractice(lesson.id, pid)}
        />
      )}

      <div className="lesson-nav">
        {!completed ? (
          <button
            type="button"
            className="btn btn-primary"
            style={{ flex: 1 }}
            onClick={() => {
              if (!allPracticeDone && lesson.practice.length) {
                setTab('practice');
                return;
              }
              onComplete(module.id, lesson.id);
            }}
          >
            {allPracticeDone || !lesson.practice.length
              ? 'Отметить пройденным'
              : 'Сначала практика'}
          </button>
        ) : nxt ? (
          <Link
            className="btn btn-primary"
            style={{ flex: 1 }}
            to={`/lesson/${nxt.module.id}/${nxt.lesson.id}`}
          >
            Следующий урок
          </Link>
        ) : blockLessonsDone || isBlockLessonsComplete(progress, module.id) ? (
          <Link className="btn btn-primary" style={{ flex: 1 }} to={`/exam/${module.id}`}>
            К экзамену блока
          </Link>
        ) : (
          <Link className="btn btn-primary" style={{ flex: 1 }} to="/path">
            К программе
          </Link>
        )}
      </div>
    </>
  );
}
