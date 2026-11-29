import { Link } from 'react-router-dom';
import { TeacherMira } from '../components/TeacherMira';
import { curriculum, programMeta, totalLessonCount } from '../data/curriculum';
import { tipForProgress } from '../data/teacherTips';
import {
  isBlockUnlocked,
  type ProgressState,
} from '../lib/progress';

export function Home({ progress }: { progress: ProgressState }) {
  const total = totalLessonCount();
  const done = progress.completed.length;
  const tip = tipForProgress(done, total);

  const openBlock =
    curriculum.find(
      (b) => isBlockUnlocked(progress, b.id) && !progress.completedBlocks.includes(b.id),
    ) ?? curriculum[0];

  const nextLessonInBlock =
    openBlock.lessons.find((l) => !progress.completed.includes(l.id)) ?? openBlock.lessons[0];

  const continueTo = `/lesson/${openBlock.id}/${nextLessonInBlock.id}`;
  const blocksDone = progress.completedBlocks.length;

  return (
    <div className="bento-hero fade-up">
      <div className="tile tile-soft">
        <h1 className="brand-hero">Кодшаг</h1>
        <p className="lede" style={{ marginTop: 10 }}>
          Программа по блокам
        </p>
        <p className="muted" style={{ margin: '10px 0 0', maxWidth: '34ch' }}>
          {programMeta.college} {programMeta.code}: {total} уроков в {curriculum.length} блоках.
          Новый блок — только после экзамена.
        </p>
        <div className="cta-row">
          <Link className="btn btn-primary" to={continueTo}>
            {done > 0 ? 'Продолжить блок' : 'Начать блок 1'}
          </Link>
          <Link className="btn btn-ghost" to="/path">
            Все блоки
          </Link>
        </div>
      </div>

      <TeacherMira tip={tip} />

      <div className="tile-grid-2">
        <div className="tile">
          <span className="stat-number">
            {done}/{total}
          </span>
          <span className="muted">уроков</span>
          <div className="progress-bar" aria-hidden="true">
            <span style={{ width: `${total ? (done / total) * 100 : 0}%` }} />
          </div>
        </div>
        <div className="tile tile-mid">
          <span className="stat-number">
            {blocksDone}/{curriculum.length}
          </span>
          <span className="muted">блоков сдано</span>
        </div>
      </div>

      <div className="tile tile-strong">
        <h2 style={{ fontSize: '1.45rem', fontStyle: 'italic' }}>Сейчас: {openBlock.title}</h2>
        <p className="muted" style={{ margin: '0 0 14px' }}>{openBlock.goal}</p>
        <Link className="btn btn-on-strong" to={continueTo}>
          Открыть урок
        </Link>
      </div>
    </div>
  );
}
