import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { curriculum } from '../data/curriculum';
import { teacherName } from '../data/teacherTips';
import {
  formatTime,
  loadReminderSettings,
  requestPermission,
  saveReminderSettings,
  scheduleReminder,
} from '../lib/notifications';
import {
  defaultPostponeTime,
  loadMiraSession,
  meetLineForTime,
  miraPortrait,
  MOOD_OPTIONS,
  saveMiraSession,
  type MiraSession,
  type UserMood,
} from '../lib/miraSession';
import { isBlockUnlocked, type ProgressState } from '../lib/progress';

type Props = {
  progress: ProgressState;
  userName?: string;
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

function tomorrowDayKey() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

async function armReminder(hour: number, minute: number, tomorrow: boolean) {
  const permission = await requestPermission();
  const next = {
    ...loadReminderSettings(),
    enabled: true,
    hour,
    minute,
    permission,
    earliestDay: tomorrow ? tomorrowDayKey() : null,
  };
  saveReminderSettings(next);
  scheduleReminder(next);
  return permission;
}

export function MiraPopup({ progress, userName }: Props) {
  const navigate = useNavigate();
  const location = useLocation();
  const [session, setSession] = useState<MiraSession>(() => {
    const loaded = loadMiraSession();
    if (loaded.step === 'mood' && userName && !loaded.mood) {
      return {
        ...loaded,
        message: `Привет, ${userName}! Я Мира. Как у тебя настроение сегодня?`,
      };
    }
    return loaded;
  });
  const [busy, setBusy] = useState(false);
  const [hour, setHour] = useState(() => defaultPostponeTime(false).hour);
  const [minute, setMinute] = useState(() => defaultPostponeTime(false).minute);

  useEffect(() => {
    saveMiraSession(session);
  }, [session]);

  const onLesson = location.pathname.startsWith('/lesson/');
  const onExam = location.pathname.startsWith('/exam/');
  const hideExpanded = (onLesson || onExam) && session.step === 'minimized';

  const portrait = useMemo(() => miraPortrait(session.emotion), [session.emotion]);
  const hourOptions = useMemo(() => Array.from({ length: 24 }, (_, i) => i), []);
  const minuteOptions = useMemo(() => Array.from({ length: 12 }, (_, i) => i * 5), []);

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
    const t = defaultPostponeTime(false);
    setHour(t.hour);
    setMinute(t.minute);
    patch({
      step: 'postpone-today',
      postponeKind: 'today',
      emotion: 'care',
      message: 'Хорошо. Выбери время уведомления — и я напомню.',
    });
  }

  function askPostponeTomorrow() {
    const t = defaultPostponeTime(true);
    setHour(t.hour);
    setMinute(t.minute);
    patch({
      step: 'postpone-tomorrow',
      postponeKind: 'tomorrow',
      emotion: 'sad',
      message: 'Как жаль… Но ничего. Выбери время на завтра — я буду тебя ждать.',
    });
  }

  async function confirmPostpone(tomorrow: boolean) {
    const snappedMinute = minute - (minute % 5);
    setMinute(snappedMinute);
    setBusy(true);
    try {
      await armReminder(hour, snappedMinute, tomorrow);
      const line = meetLineForTime(hour, snappedMinute, tomorrow);
      patch({
        step: 'closing',
        emotion: tomorrow ? 'sad' : 'happy',
        message: line,
        readyToday: false,
        postponeKind: tomorrow ? 'tomorrow' : 'today',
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
      message: userName
        ? `Привет, ${userName}! Я Мира. Как у тебя настроение сегодня?`
        : 'Привет! Я Мира. Как у тебя настроение сегодня?',
    });
  }

  const showFab = session.step === 'minimized' || hideExpanded;

  if (showFab) {
    return (
      <button
        type="button"
        className="mira-fab"
        onClick={reopen}
        aria-label={`Открыть диалог с ${teacherName}`}
      >
        <img src={portrait} alt="" className="mira-fab-img" />
        {session.step === 'minimized' && !hideExpanded && (
          <span className="mira-fab-dot" aria-hidden="true" />
        )}
      </button>
    );
  }

  const pickingTime =
    session.step === 'postpone-today' || session.step === 'postpone-tomorrow';

  return (
    <div className="mira-overlay" role="dialog" aria-modal="true" aria-label={`Диалог с ${teacherName}`}>
      <div className="mira-stage fade-up">
        <div className="mira-hero" data-emotion={session.emotion}>
          <img key={portrait} src={portrait} alt={teacherName} className="mira-hero-img" />
        </div>

        <div className="mira-panel">
          <div className="mira-panel-top">
            <div>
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
                  onClick={askPostponeTomorrow}
                  disabled={busy}
                >
                  Перенести на завтра
                </button>
              </>
            )}

            {pickingTime && (
              <div className="mira-time-picker">
                <p className="mira-time-label">Время уведомления</p>
                <div className="mira-time-row" role="group" aria-label="Время уведомления">
                  <label className="mira-time-field">
                    <span>Часы</span>
                    <select
                      className="mira-time-select"
                      value={hour}
                      onChange={(e) => setHour(Number(e.target.value))}
                    >
                      {hourOptions.map((h) => (
                        <option key={h} value={h}>
                          {String(h).padStart(2, '0')}
                        </option>
                      ))}
                    </select>
                  </label>
                  <span className="mira-time-colon" aria-hidden="true">
                    :
                  </span>
                  <label className="mira-time-field">
                    <span>Минуты</span>
                    <select
                      className="mira-time-select"
                      value={minute - (minute % 5)}
                      onChange={(e) => setMinute(Number(e.target.value))}
                    >
                      {minuteOptions.map((m) => (
                        <option key={m} value={m}>
                          {String(m).padStart(2, '0')}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <p className="mira-time-hint">Напомню в {formatTime(hour, minute - (minute % 5))}</p>
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={busy}
                  onClick={() => void confirmPostpone(session.step === 'postpone-tomorrow')}
                >
                  Поставить напоминание
                </button>
              </div>
            )}

            {session.step === 'closing' && (
              <button type="button" className="btn btn-primary" onClick={minimize}>
                Хорошо
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
