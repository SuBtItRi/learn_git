import { useMemo, useState } from 'react';
import type { Practice } from '../data/curriculum';

function normalize(s: string) {
  return s.trim().toLowerCase().replace(/\s+/g, ' ');
}

function isCorrect(practice: Practice, value: string): boolean {
  const answer = practice.answer;
  if (Array.isArray(answer)) {
    return answer.some((a) => normalize(a) === normalize(value));
  }
  return normalize(String(answer ?? '')) === normalize(value);
}

export function PracticeView({
  items,
  doneIds,
  onSolved,
}: {
  items: Practice[];
  doneIds: string[];
  onSolved: (practiceId: string) => void;
}) {
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const solvedCount = useMemo(
    () => items.filter((p) => doneIds.includes(p.id)).length,
    [items, doneIds],
  );

  return (
    <div className="fade-up" style={{ display: 'grid', gap: 12 }}>
      <p className="muted" style={{ margin: 0 }}>
        Практика: {solvedCount}/{items.length}. Можно ошибаться — так лучше запоминается.
      </p>
      {items.map((practice, index) => {
        const value = selected[practice.id] ?? '';
        const wasChecked = checked[practice.id];
        const alreadyDone = doneIds.includes(practice.id);
        const ok = wasChecked && isCorrect(practice, value);

        return (
          <article className="practice-card" key={practice.id}>
            <strong>
              {index + 1}. {practice.prompt}
            </strong>

            {practice.kind === 'choice' && practice.options ? (
              <div style={{ display: 'grid', gap: 8 }}>
                {practice.options.map((opt) => {
                  let cls = 'option';
                  if (wasChecked || alreadyDone) {
                    if (isCorrect(practice, opt)) cls += ' correct';
                    else if (value === opt) cls += ' wrong';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={cls}
                      disabled={alreadyDone}
                      onClick={() => {
                        setSelected((s) => ({ ...s, [practice.id]: opt }));
                        setChecked((c) => ({ ...c, [practice.id]: true }));
                        if (isCorrect(practice, opt)) onSolved(practice.id);
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="field">
                <input
                  value={value}
                  placeholder={practice.placeholder ?? 'Ответ'}
                  disabled={alreadyDone}
                  onChange={(e) =>
                    setSelected((s) => ({ ...s, [practice.id]: e.target.value }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      setChecked((c) => ({ ...c, [practice.id]: true }));
                      if (isCorrect(practice, value)) onSolved(practice.id);
                    }
                  }}
                />
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={alreadyDone || !value.trim()}
                  onClick={() => {
                    setChecked((c) => ({ ...c, [practice.id]: true }));
                    if (isCorrect(practice, value)) onSolved(practice.id);
                  }}
                >
                  Проверить
                </button>
              </div>
            )}

            {practice.hint && !alreadyDone ? (
              <p className="muted" style={{ margin: 0, fontSize: '0.9rem' }}>
                Подсказка: {practice.hint}
              </p>
            ) : null}

            {alreadyDone || wasChecked ? (
              <p className={`feedback ${ok || alreadyDone ? 'ok' : 'bad'}`}>
                {ok || alreadyDone ? 'Верно' : 'Не то — попробуй ещё раз'}
              </p>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
