import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { curriculum } from '../data/curriculum';
import { teacherName } from '../data/teacherTips';
import {
  loadReminderSettings,
  requestPermission,
  saveReminderSettings,
  scheduleReminder,
} from '../lib/notifications';
import {
  loadMiraSession,
  miraPortrait,
  MOOD_OPTIONS,
  saveMiraSession,
  SLOT_OPTIONS,
  type MiraSession,
  type PostponeSlot,
  type UserMood,
} from '../lib/miraSession';
import { isBlockUnlocked, type ProgressState } from '../lib/progress';

type Props = {
  progress: ProgressState;
};

function nextLessonPath(progress: ProgressState): string {
  const openBlock =
    curriculum.find(
      (b) => isBlockUnlocked(progress, b.id) && !progress.completedBlocks.includes(b.id),
    ) ?? curriculum[0];
  const next =
    openBlock.lessons.find((l) => !progress.completed.includes(l.id)) ?? openBlock.lessons[0];
  return `/lesson/${openBlock.id}/${next.id}`;
}

async function armReminder(hour: number, minute: number, body: string) {
  const permission = await requestPermission();
  const next = {
    ...loadReminderSettings(),
    enabled: true,
    hour,
    minute,
    permission,
  };
  saveReminderSettings(next);
  scheduleReminder(next);
  return { permission, body };
}

export function MiraPopup({ progress }: Props) {
  const navigate = useNavigate();
  const location = useLocation();
  const [session, setSession] = useState<MiraSession>(() => loadMiraSession());
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    saveMiraSession(session);
  }, [session]);

  const onLesson = location.pathname.startsWith('/lesson/');
  const onExam = location.pathname.startsWith('/exam/');
  const hideExpanded = (onLesson || onExam) && session.step === 'minimized';

  const portrait = useMemo(() => miraPortrait(session.emotion), [session.emotion]);

  function patch(partial: Partial<MiraSession>) {
    setSession((s) => ({ ...s, ...partial }));
  }

  function pickMood(mood: UserMood) {
    const opt = MOOD_OPTIONS.find((o) => o.id === mood)!;
    patch({
      mood,
      emotion: opt.emotion,
      message: opt.reply,
      step: 'mood-reply',
    });
  }

  function afterMoodContinue() {
    patch({
      step: 'ready',
      message: 'Готова приступить к уроку?',
      emotion: session.mood === 'great' ? 'happy' : session.mood === 'sad' ? 'care' : session.emotion,
    });
  }

  function sayReady() {
    patch({
      step: 'minimized',
      readyToday: true,
      emotion: 'happy',
      message: 'Супер! Я с тобой на уроке. Если понадоблюсь — позови.',
    });
    navigate(nextLessonPath(progress));
  }

  function askPostponeToday() {
    patch({
      step: 'postpone-today',
      emotion: 'care',
      message: 'Хорошо. Когда встретимся сегодня — утром, в обед или вечером?',
    });
  }

  async function pickSlot(slot: Exclude<PostponeSlot, 'tomorrow'>) {
    const opt = SLOT_OPTIONS.find((s) => s.id === slot)!;
    setBusy(true);
    try {
      await armReminder(opt.hour, opt.minute, `Мира: ${opt.meetLine}`);
      patch({
        step: 'closing',
        postponeSlot: slot,
        emotion: 'happy',
        message: opt.meetLine,
        readyToday: false,
      });
    } finally {
      setBusy(false);
    }
  }

  async function postponeTomorrow() {
    setBusy(true);
    try {
      await armReminder(9, 0, 'Мира ждёт тебя завтра на урок.');
      patch({
        step: 'closing',
        postponeSlot: 'tomorrow',
        emotion: 'sad',
        message: 'Как жаль… Но ничего — я буду тебя ждать завтра.',
        readyToday: false,
      });
    } finally {
      setBusy(false);
    }
  }

  function minimize() {
    patch({ step: 'minimized' });
  }

  function reopen() {
    if (session.readyToday) {
      patch({
        step: 'ready',
        emotion: 'happy',
        message: 'Снова здесь! Готова продолжить урок?',
      });
      return;
    }
    if (session.mood) {
      patch({
        step: 'ready',
        emotion: session.emotion,
        message: 'Готова приступить к уроку?',
      });
      return;
    }
    patch({
      step: 'mood',
      emotion: 'neutral',
      message: 'Привет! Я Мира. Как у тебя настроение сегодня?',
    });
  }

  if (hideExpanded) {
    return (
      <button
        type="button"
        className="mira-fab"
        onClick={reopen}
        aria-label={`Открыть диалог с ${teacherName}`}
      >
        <img src={portrait} alt="" className="mira-fab-img" />
      </button>
    );
  }

  if (session.step === 'minimized') {
    return (
      <button
        type="button"
        className="mira-fab"
        onClick={reopen}
        aria-label={`Открыть диалог с ${teacherName}`}
      >
        <img src={portrait} alt="" className="mira-fab-img" />
        <span className="mira-fab-dot" aria-hidden="true" />
      </button>
    );
  }

  return (
    <div className="mira-overlay" role="dialog" aria-modal="true" aria-label={`Диалог с ${teacherName}`}>
      <div className="mira-sheet fade-up">
        <div className="mira-sheet-head">
          <div className="mira-portrait-wrap" data-emotion={session.emotion}>
            <img key={portrait} src={portrait} alt={teacherName} className="mira-portrait" />
          </div>
          <div className="mira-sheet-meta">
            <p className="mira-sheet-name">{teacherName}</p>
            <p className="mira-sheet-role">твоя учительница</p>
          </div>
          {(session.step === 'closing' || session.readyToday) && (
            <button type="button" className="mira-close" onClick={minimize} aria-label="Свернуть">
              ×
            </button>
          )}
        </div>

        <div className="mira-bubble mira-bubble-popup">
          <p key={session.message}>{session.message}</p>
        </div>

        <div className="mira-actions">
          {session.step === 'mood' &&
            MOOD_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className="btn btn-ghost mira-choice"
                onClick={() => pickMood(opt.id)}
              >
                {opt.label}
              </button>
            ))}

          {session.step === 'mood-reply' && (
            <button type="button" className="btn btn-primary" onClick={afterMoodContinue}>
              Дальше
            </button>
          )}

          {session.step === 'ready' && (
            <>
              <button type="button" className="btn btn-primary" onClick={sayReady} disabled={busy}>
                Да, готова
              </button>
              <button
                type="button"
                className="btn btn-ghost mira-choice"
                onClick={askPostponeToday}
                disabled={busy}
              >
                Отложить сегодня
              </button>
              <button
                type="button"
                className="btn btn-ghost mira-choice"
                onClick={() => void postponeTomorrow()}
                disabled={busy}
              >
                Перенести на завтра
              </button>
            </>
          )}

          {session.step === 'postpone-today' &&
            SLOT_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className="btn btn-ghost mira-choice"
                disabled={busy}
                onClick={() => void pickSlot(opt.id)}
              >
                {opt.label}
              </button>
            ))}

          {session.step === 'closing' && (
            <button type="button" className="btn btn-primary" onClick={minimize}>
              Хорошо
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
