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

  return (
    <>
      <section className="hero">
        <div className="hero-visual" aria-hidden="true" />
        <div className="hero-copy fade-up">
          <div className="brand-mark">Кодшаг</div>
          <h1 className="display">Frontend с телефона, без воды</h1>
          <p className="muted">
            Актуальная база HTML, CSS, JS и React — теория для новичков и практика сразу после.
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
      </section>

      <section className="section">
        <h2>Твой прогресс</h2>
        <div className="stats">
          <div className="stat">
            <strong>
              {done}/{total}
            </strong>
            <span className="muted">уроков</span>
          </div>
          <div className="stat">
            <strong>{progress.streak}</strong>
            <span className="muted">дней подряд</span>
          </div>
        </div>
        <div className="progress-bar" aria-hidden="true">
          <span style={{ width: `${total ? (done / total) * 100 : 0}%` }} />
        </div>
      </section>

      <section className="section">
        <h2>Как учиться</h2>
        <div className="panel">
          <p style={{ marginTop: 0 }}>
            Каждый урок: короткая теория «на пальцах» → сразу практика. Включи напоминания, чтобы
            не выпадать из ритма.
          </p>
          <Link className="btn btn-ghost" to="/reminders">
            Настроить напоминания
          </Link>
        </div>
      </section>
    </>
  );
}
