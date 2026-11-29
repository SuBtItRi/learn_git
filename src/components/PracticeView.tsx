import { useMemo, useState } from 'react';
import type { Practice } from '../data/types';
import { getCurrentUserId } from '../lib/storageKeys';
import {
  addressAs,
  byGender,
  loadStoredGender,
  resolveGender,
  type UserGender,
} from '../lib/gender';
import { runUserCode } from '../lib/pythonRunner';

function normalize(s: string) {
  return s
    .trim()
    .toLowerCase()
    .replace(/[“”«»]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, ' ');
}

function softCode(s: string) {
  return normalize(s)
    .replace(/\s*([{};,:()=<>+/])\s*/g, '$1')
    .replace(/"/g, "'")
    .replace(/\s+/g, '');
}

function lettersLeft(s: string) {
  return s.replace(/[^a-z0-9а-яё_]/gi, '');
}

function isCorrect(practice: Practice, value: string): boolean {
  const raw = value.trim();
  if (!raw) return false;

  if (practice.kind === 'code') {
    const v = softCode(raw);
    const parts = practice.mustInclude ?? [];

    if (practice.answer) {
      const answers = Array.isArray(practice.answer) ? practice.answer : [practice.answer];
      if (answers.some((a) => softCode(a) === v)) return true;
    }

    if (!parts.length) return false;

    let rest = v;
    for (const part of parts) {
      const p = softCode(part);
      const idx = rest.indexOf(p);
      if (idx < 0) return false;
      rest = rest.slice(0, idx) + rest.slice(idx + p.length);
    }

    return lettersLeft(rest).length === 0;
  }

  const answer = practice.answer;
  if (Array.isArray(answer)) {
    return answer.some((a) => normalize(a) === normalize(value));
  }
  return normalize(String(answer ?? '')) === normalize(value);
}

type ConsoleState = { status: 'idle' | 'loading' | 'ok' | 'err'; text: string };

export function PracticeView({
  items,
  doneIds,
  onSolved,
  gender,
}: {
  items: Practice[];
  doneIds: string[];
  onSolved: (practiceId: string) => void;
  gender?: UserGender | null;
}) {
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [consoles, setConsoles] = useState<Record<string, ConsoleState>>({});
  const [runningId, setRunningId] = useState<string | null>(null);

  const effectiveGender = useMemo(
    () => resolveGender(gender, loadStoredGender(getCurrentUserId())),
    [gender],
  );

  const solvedCount = useMemo(
    () => items.filter((p) => doneIds.includes(p.id)).length,
    [items, doneIds],
  );

  async function runCode(practiceId: string, code: string) {
    setRunningId(practiceId);
    setConsoles((c) => ({
      ...c,
      [practiceId]: { status: 'loading', text: 'Запускаю Python…' },
    }));
    const result = await runUserCode(code);
    setConsoles((c) => ({
      ...c,
      [practiceId]: {
        status: result.ok ? 'ok' : 'err',
        text: result.output,
      },
    }));
    setRunningId(null);
    return result;
  }

  return (
    <div className="fade-up" style={{ display: 'grid', gap: 12 }}>
      <p className="muted" style={{ margin: 0 }}>
        Практика: {solvedCount}/{items.length}.{' '}
        {byGender(effectiveGender, 'Пиши код сама', 'Пиши код сам')} — снизу консоль покажет
        результат.
      </p>
      {items.map((practice, index) => {
        const value =
          selected[practice.id] ??
          (practice.kind === 'code' ? (practice.starterCode ?? '') : '');
        const wasChecked = checked[practice.id];
        const alreadyDone = doneIds.includes(practice.id);
        const okNow = isCorrect(practice, value);
        const showFeedback = wasChecked || alreadyDone;
        const con = consoles[practice.id] ?? { status: 'idle' as const, text: '' };
        const isRunning = runningId === practice.id;
        const prompt = addressAs(practice.prompt, effectiveGender);

        let feedbackText = '';
        let feedbackOk = false;
        if (wasChecked) {
          if (okNow) {
            feedbackText = alreadyDone ? 'Верно — уже было зачтено' : 'Верно — Мира гордится';
            feedbackOk = true;
          } else {
            feedbackText = alreadyDone
              ? 'Сейчас код неверный (раньше задание уже зачтено)'
              : 'Почти! Глянь теорию и поправь';
            feedbackOk = false;
          }
        } else if (alreadyDone) {
          feedbackText = 'Уже зачтено. Можно переписать и проверить снова.';
          feedbackOk = true;
        }

        return (
          <article className="practice-card" key={practice.id}>
            <strong>
              {index + 1}. {prompt}
            </strong>
            {practice.kind === 'code' ? (
              <span className="code-badge">Напиши код</span>
            ) : null}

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
            ) : practice.kind === 'code' ? (
              <div className="field">
                <textarea
                  className="code-input"
                  rows={7}
                  spellCheck={false}
                  autoCapitalize="off"
                  autoCorrect="off"
                  value={value}
                  placeholder={practice.placeholder ?? 'Пиши код здесь…'}
                  onChange={(e) => {
                    setSelected((s) => ({ ...s, [practice.id]: e.target.value }));
                    setChecked((c) => ({ ...c, [practice.id]: false }));
                  }}
                />

                <div className="code-actions">
                  <button
                    type="button"
                    className="btn btn-ghost"
                    disabled={!value.trim() || isRunning}
                    onClick={() => void runCode(practice.id, value)}
                  >
                    {isRunning ? 'Запуск…' : '▶ Запустить'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    disabled={!value.trim() || isRunning}
                    onClick={() => {
                      setChecked((c) => ({ ...c, [practice.id]: true }));
                      if (isCorrect(practice, value)) onSolved(practice.id);
                      void runCode(practice.id, value);
                    }}
                  >
                    Проверить код
                  </button>
                </div>

                <div className={`code-console code-console-${con.status}`} aria-live="polite">
                  <div className="code-console-head">
                    <span>Консоль</span>
                    <span className="code-console-lang">Python</span>
                  </div>
                  <pre className="code-console-body">
                    {con.text || 'Нажми «Запустить» — здесь будет вывод, как в терминале.'}
                  </pre>
                </div>
              </div>
            ) : (
              <div className="field">
                <input
                  value={value}
                  placeholder={practice.placeholder ?? 'Ответ'}
                  onChange={(e) => {
                    setSelected((s) => ({ ...s, [practice.id]: e.target.value }));
                    setChecked((c) => ({ ...c, [practice.id]: false }));
                  }}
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
                  disabled={!value.trim()}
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

            {showFeedback && feedbackText ? (
              <p className={`feedback ${feedbackOk ? 'ok' : 'bad'}`}>{feedbackText}</p>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
