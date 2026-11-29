import { Link } from 'react-router-dom';
import { curriculum, totalLessonCount } from '../data/curriculum';
import type { ProgressState } from '../lib/progress';

export function Home({ progress }: { progress: ProgressState }) {
  const total = totalLessonCount();
  const done = progress.completed.length;
  const last = progress.lastLesson;
  const continueTo = last
    ? `/lesson/${last.moduleId}/${last.lessonId}`
    : `/lesson/${curriculum[0].id}/${curriculum[0].lessons[0].id}`;
  const nextModule = curriculum.find((m) =>
    m.lessons.some((l) => !progress.completed.includes(l.id)),
  ) ?? curriculum[0];

  return (
    <div className="bento-hero fade-up">
      <div className="tile tile-soft">
        <h1 className="brand-hero">Кодшаг</h1>
        <p className="lede" style={{ marginTop: 10 }}>
          Frontend с телефона, без воды
        </p>
        <p className="muted" style={{ margin: '10px 0 0', maxWidth: '28ch' }}>
          Теория для новичков и практика сразу после — HTML, CSS, JS, React.
        </p>
        <div className="cta-row">
          <Link className="btn btn-primary" to={continueTo}>
            {done > 0 ? 'Продолжить' : 'Начать первый урок'}
          </Link>
          <Link className="btn btn-ghost" to="/path">
            Весь путь
          </Link>
        </div>
      </div>

      <div className="tile tile-visual" aria-hidden="true" />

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
          <span className="stat-number">{progress.streak}</span>
          <span className="muted">дней подряд</span>
        </div>
      </div>

      <div className="tile tile-strong">
        <h2 style={{ fontSize: '1.55rem', fontStyle: 'italic' }}>Дальше: {nextModule.title}</h2>
        <p className="muted" style={{ margin: '0 0 14px' }}>
          {nextModule.subtitle}. Короткий урок → сразу практика.
        </p>
        <Link className="btn btn-on-strong" to={continueTo}>
          Открыть урок
        </Link>
      </div>

      <div className="tile">
        <h3 style={{ fontStyle: 'italic', fontSize: '1.35rem' }}>Как учиться</h3>
        <p className="muted" style={{ marginTop: 0 }}>
          20–30 минут в день. Включи напоминания — и возвращайся к следующему шагу.
        </p>
        <Link className="btn btn-ghost" to="/reminders">
          Настроить напоминания
        </Link>
      </div>
    </div>
  );
}
