import { Link, Navigate, useParams } from 'react-router-dom';
import { PracticeView } from '../components/PracticeView';
import { findBlock } from '../data/curriculum';
import type { UserGender } from '../lib/gender';
import {
  isBlockExamPassed,
  isBlockLessonsComplete,
  isBlockUnlocked,
  type ProgressState,
} from '../lib/progress';

type Props = {
  progress: ProgressState;
  gender?: UserGender | null;
  onExamPractice: (blockId: string, practiceId: string) => void;
};

export function Exam({ progress, gender, onExamPractice }: Props) {
  const { blockId = '' } = useParams();
  const block = findBlock(blockId);

  if (!block) return <Navigate to="/path" replace />;
  if (!isBlockUnlocked(progress, block.id)) return <Navigate to="/path" replace />;
  if (!isBlockLessonsComplete(progress, block.id)) {
    return (
      <div className="page-head">
        <h1 className="display">Сначала уроки</h1>
        <p className="muted">Экзамен откроется после всех уроков блока.</p>
        <Link className="btn btn-primary" to="/path">
          К программе
        </Link>
      </div>
    );
  }

  const done = progress.examDone[block.id] ?? [];
  const passed = isBlockExamPassed(progress, block.id);

  return (
    <>
      <header className="page-head fade-up">
        <div className="muted">Экзамен</div>
        <h1>{block.title}</h1>
        <p className="muted" style={{ margin: 0 }}>
          Ответь на все вопросы. После сдачи откроется следующий блок.
        </p>
      </header>

      <PracticeView
        items={block.exam}
        doneIds={done}
        gender={gender}
        onSolved={(pid) => onExamPractice(block.id, pid)}
      />

      {passed ? (
        <div className="tile tile-strong" style={{ marginTop: 14 }}>
          <h2 style={{ fontStyle: 'italic', fontSize: '1.4rem' }}>Блок сдан!</h2>
          <p className="muted">Мира гордится. Можно открывать следующий блок.</p>
          <Link className="btn btn-on-strong" to="/path">
            К программе
          </Link>
        </div>
      ) : (
        <p className="muted" style={{ marginTop: 12 }}>
          Решено {done.length}/{block.exam.length}
        </p>
      )}
    </>
  );
}
