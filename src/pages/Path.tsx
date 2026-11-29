import { Link } from 'react-router-dom';
import { curriculum } from '../data/curriculum';
import type { ProgressState } from '../lib/progress';

export function Path({ progress }: { progress: ProgressState }) {
  return (
    <>
      <header className="page-head fade-up">
        <div className="brand-mark">Кодшаг</div>
        <h1 className="display">Путь обучения</h1>
        <p className="muted" style={{ margin: 0 }}>
          Модули идут по порядку: от разметки до современного React-стека.
        </p>
      </header>

      <div className="module-list section">
        {curriculum.map((mod, mi) => {
          const doneCount = mod.lessons.filter((l) =>
            progress.completed.includes(l.id),
          ).length;
          const pct = Math.round((doneCount / mod.lessons.length) * 100);
          return (
            <div key={mod.id} className="fade-up" style={{ animationDelay: `${mi * 40}ms` }}>
              <div
                className="module-link"
                style={{ ['--m-accent' as string]: mod.accent }}
              >
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                  {mod.title}
                </strong>
                <span className="meta">{mod.subtitle}</span>
                <div className="progress-bar">
                  <span style={{ width: `${pct}%` }} />
                </div>
                <span className="meta">
                  {doneCount}/{mod.lessons.length} · {pct}%
                </span>
              </div>
              <div style={{ display: 'grid', gap: 8, marginTop: 8, paddingLeft: 8 }}>
                {mod.lessons.map((lesson) => {
                  const done = progress.completed.includes(lesson.id);
                  return (
                    <Link
                      key={lesson.id}
                      to={`/lesson/${mod.id}/${lesson.id}`}
                      className="panel"
                      style={{
                        padding: '12px 14px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 12,
                        alignItems: 'center',
                      }}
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
            </div>
          );
        })}
      </div>
    </>
  );
}
