import { Link } from 'react-router-dom';
import { curriculum, programMeta } from '../data/curriculum';
import type { ProgressState } from '../lib/progress';

export function Path({ progress }: { progress: ProgressState }) {
  return (
    <>
      <header className="page-head fade-up">
        <div className="brand-mark">Кодшаг</div>
        <h1>Путь обучения</h1>
        <p className="muted" style={{ margin: 0 }}>
          Ориентир — {programMeta.college}, {programMeta.code} «{programMeta.title}»
          ({programMeta.qualification}). Плюс углублённый frontend.
        </p>
      </header>

      <div className="module-bento section">
        {curriculum.map((mod, mi) => {
          const doneCount = mod.lessons.filter((l) =>
            progress.completed.includes(l.id),
          ).length;
          const pct = Math.round((doneCount / mod.lessons.length) * 100);
          const featured = mi % 3 === 0;
          return (
            <article
              key={mod.id}
              className={`module-card fade-up${featured ? ' featured' : ''}`}
              style={{ animationDelay: `${mi * 40}ms` }}
            >
              <div>
                <h2 style={{ fontSize: '1.55rem', fontStyle: 'italic', margin: 0 }}>
                  {mod.title}
                </h2>
                <p className="muted" style={{ margin: '6px 0 0' }}>
                  {mod.subtitle}
                </p>
              </div>
              <div className="progress-bar">
                <span style={{ width: `${pct}%` }} />
              </div>
              <span className="muted" style={{ fontSize: '0.9rem' }}>
                {doneCount}/{mod.lessons.length} · {pct}%
              </span>
              <div style={{ display: 'grid', gap: 8 }}>
                {mod.lessons.map((lesson) => {
                  const done = progress.completed.includes(lesson.id);
                  return (
                    <Link
                      key={lesson.id}
                      to={`/lesson/${mod.id}/${lesson.id}`}
                      className="lesson-chip"
                    >
                      <span>
                        {lesson.title}
                        <span className="muted" style={{ display: 'block', fontSize: '0.85rem' }}>
                          ~{lesson.minutes} мин
                        </span>
                      </span>
                      <span className="muted" style={{ fontWeight: 700 }}>
                        {done ? '✓' : '→'}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
