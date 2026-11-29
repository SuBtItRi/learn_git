import { Link } from 'react-router-dom';
import { curriculum, programMeta } from '../data/curriculum';
import {
  isBlockExamPassed,
  isBlockLessonsComplete,
  isBlockUnlocked,
  type ProgressState,
} from '../lib/progress';

export function Path({ progress }: { progress: ProgressState }) {
  return (
    <>
      <header className="page-head fade-up">
        <div className="brand-mark">Кодшаг</div>
        <h1>Программа по блокам</h1>
        <p className="muted" style={{ margin: 0 }}>
          {programMeta.title}. {curriculum.length} дисциплин-блоков: следующий открывается только
          после экзамена.
        </p>
      </header>

      <div className="module-bento section">
        {curriculum.map((block, index) => {
          const unlocked = isBlockUnlocked(progress, block.id);
          const lessonsDone = block.lessons.filter((l) =>
            progress.completed.includes(l.id),
          ).length;
          const pct = Math.round((lessonsDone / block.lessons.length) * 100);
          const lessonsComplete = isBlockLessonsComplete(progress, block.id);
          const examPassed = isBlockExamPassed(progress, block.id);
          const examDoneCount = (progress.examDone[block.id] ?? []).length;

          return (
            <article
              key={block.id}
              className={`module-card fade-up${index % 2 === 0 ? ' featured' : ''}${!unlocked ? ' locked' : ''}`}
            >
              <div>
                <div className="muted" style={{ fontSize: '0.85rem' }}>
                  {unlocked ? (examPassed ? 'Пройден' : 'Открыт') : 'Закрыт'}
                </div>
                <h2 style={{ fontSize: '1.45rem', fontStyle: 'italic', margin: '4px 0 0' }}>
                  {block.title}
                </h2>
                <p className="muted" style={{ margin: '6px 0 0' }}>
                  {block.subtitle}
                </p>
                <p style={{ margin: '8px 0 0', fontSize: '0.92rem' }}>{block.goal}</p>
              </div>

              {!unlocked ? (
                <p className="muted" style={{ margin: 0 }}>
                  Сначала сдай экзамен блока {index}: «{curriculum[index - 1]?.title}».
                </p>
              ) : (
                <>
                  <div className="progress-bar">
                    <span style={{ width: `${pct}%` }} />
                  </div>
                  <span className="muted" style={{ fontSize: '0.9rem' }}>
                    Уроки {lessonsDone}/{block.lessons.length} · {pct}%
                  </span>

                  <div style={{ display: 'grid', gap: 8 }}>
                    {block.lessons.map((lesson, li) => {
                      const done = progress.completed.includes(lesson.id);
                      const prevDone =
                        li === 0 || progress.completed.includes(block.lessons[li - 1].id);
                      const canOpen = done || prevDone || li === 0;
                      return canOpen ? (
                        <Link
                          key={lesson.id}
                          to={`/lesson/${block.id}/${lesson.id}`}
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
                      ) : (
                        <div key={lesson.id} className="lesson-chip locked-chip">
                          <span className="muted">{lesson.title}</span>
                          <span className="muted">🔒</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="tile" style={{ padding: 14, marginTop: 4 }}>
                    <strong style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
                      Экзамен блока
                    </strong>
                    <p className="muted" style={{ margin: '6px 0 10px', fontSize: '0.9rem' }}>
                      {lessonsComplete
                        ? examPassed
                          ? 'Сдан — следующий блок открыт'
                          : `Вопросы: ${examDoneCount}/${block.exam.length}`
                        : 'Откроется, когда пройдешь все уроки блока'}
                    </p>
                    {lessonsComplete && !examPassed ? (
                      <Link className="btn btn-primary" to={`/exam/${block.id}`}>
                        Сдать экзамен
                      </Link>
                    ) : null}
                    {examPassed ? (
                      <span className="feedback ok">Блок закрыт на 100%</span>
                    ) : null}
                    {!lessonsComplete ? (
                      <span className="muted">Сначала уроки → потом экзамен</span>
                    ) : null}
                  </div>
                </>
              )}
            </article>
          );
        })}
      </div>
    </>
  );
}
