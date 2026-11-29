import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { curriculum } from '../data/curriculum';
import { teacherName } from '../data/teacherTips';
import type { AuthUser } from '../lib/auth';
import { syncMiraUp } from '../lib/cloudSync';
import {
  GENDER_OPTIONS,
  loadStoredGender,
  readyWord,
  readyWordCap,
  resolveGender,
  type UserGender,
} from '../lib/gender';
import { getCurrentUserId } from '../lib/storageKeys';
import {
  formatTime,
  loadReminderSettings,
  requestPermission,
  saveReminderSettings,
  scheduleReminder,
} from '../lib/notifications';
import {
  defaultPostponeTime,
  GOAL_OPTIONS,
  isAcquaintanceStep,
  loadMiraSession,
  meetLineForTime,
  miraPortrait,
  moodOptionsFor,
  saveMiraSession,
  type MiraGoalId,
  type MiraSession,
  type UserMood,
} from '../lib/miraSession';
import { isBlockUnlocked, type ProgressState } from '../lib/progress';

type Props = {
  progress: ProgressState;
  user: AuthUser;
  onRename: (name: string) => AuthUser | null | void;
  onSetGender: (gender: UserGender) => AuthUser | null | void;
  onMetMira: (goal?: string) => AuthUser | null | void;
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

export function MiraPopup({ progress, user, onRename, onSetGender, onMetMira }: Props) {
  const navigate = useNavigate();
  const location = useLocation();
  const [session, setSession] = useState<MiraSession>(() => loadMiraSession());
  const [busy, setBusy] = useState(false);
  const [hour, setHour] = useState(() => defaultPostponeTime(false).hour);
  const [minute, setMinute] = useState(() => defaultPostponeTime(false).minute);
  const [nameDraft, setNameDraft] = useState(user.displayName);
  const gender = resolveGender(user.gender, loadStoredGender(getCurrentUserId() ?? user.id));
  const moodOptions = useMemo(() => moodOptionsFor(gender), [gender]);

  useEffect(() => {
    saveMiraSession(session);
    const t = window.setTimeout(() => {
      void syncMiraUp(user.id, session);
    }, 500);
    return () => window.clearTimeout(t);
  }, [session, user.id]);

  useEffect(() => {
    if (gender) return;
    if (session.step === 'meet-gender') return;
    if (
      session.step === 'intro' ||
      session.step === 'meet-name' ||
      session.step === 'meet-name-edit'
    ) {
      return;
    }
    if (user.metMira || session.step === 'meet-why') {
      askGender();
    }
  }, [gender, user.metMira]);

  const onLesson = location.pathname.startsWith('/lesson/');
  const onExam = location.pathname.startsWith('/exam/');
  const acquaintance = isAcquaintanceStep(session.step);
  const hideExpanded =
    !acquaintance && (onLesson || onExam) && session.step === 'minimized';

  const portrait = useMemo(() => miraPortrait(session.emotion), [session.emotion]);
  const hourOptions = useMemo(() => Array.from({ length: 24 }, (_, i) => i), []);
  const minuteOptions = useMemo(() => Array.from({ length: 12 }, (_, i) => i * 5), []);

  function patch(partial: Partial<MiraSession>) {
    setSession((s) => ({ ...s, ...partial }));
  }

  function askMood(name = user.displayName) {
    patch({
      step: 'mood',
      emotion: 'care',
      message: `${name}, как у тебя настроение сегодня?`,
    });
  }

  function beginIntroContinue() {
    patch({
      step: 'meet-name',
      emotion: 'happy',
      message: `Тебя зовут ${user.displayName}? Так мне к тебе обращаться?`,
    });
  }

  function askGender(name = user.displayName) {
    patch({
      step: 'meet-gender',
      emotion: 'care',
      message: `${name}, подскажи пол — так мне проще правильно к тебе обращаться.`,
    });
  }

  function confirmName() {
    askGender(user.displayName);
  }

  function openNameEdit() {
    setNameDraft(user.displayName);
    patch({
      step: 'meet-name-edit',
      emotion: 'care',
      message: 'Напиши, как тебе удобнее. Я запомню.',
    });
  }

  function saveCustomName() {
    const cleaned = nameDraft.trim().slice(0, 40);
    if (!cleaned) return;
    onRename(cleaned);
    askGender(cleaned);
  }

  function pickGender(next: UserGender) {
    if (gender) return;
    const opt = GENDER_OPTIONS.find((g) => g.id === next)!;
    onSetGender(next);
    if (user.metMira) {
      patch({
        step: 'mood',
        emotion: 'happy',
        message: `${opt.miraLine} А сейчас скажи: как настроение, ${user.displayName}?`,
      });
      return;
    }
    patch({
      step: 'meet-why',
      emotion: 'happy',
      message: `${opt.miraLine} А зачем ты здесь — чтобы я подобрала темп?`,
    });
  }

  function pickGoal(goal: MiraGoalId) {
    const opt = GOAL_OPTIONS.find((g) => g.id === goal)!;
    onMetMira(goal);
    patch({
      step: 'mood',
      emotion: 'happy',
      goal,
      message: `${opt.reply} А сейчас скажи: как настроение, ${user.displayName}?`,
    });
  }

  function afterWelcomeBack() {
    askMood(user.displayName);
  }

  function pickMood(mood: UserMood) {
    const opt = moodOptions.find((o) => o.id === mood)!;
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
      message: `${user.displayName}, ${readyWord(gender)} приступить к уроку?`,
      emotion: session.mood === 'great' ? 'happy' : session.mood === 'sad' ? 'care' : session.emotion,
    });
  }

  function sayReady() {
    patch({
      step: 'minimized',
      readyToday: true,
      emotion: 'happy',
      message: `Супер, ${user.displayName}! Я с тобой на уроке. Если понадоблюсь — позови.`,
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
    if (acquaintance) return;
    patch({ step: 'minimized' });
  }

  function reopen() {
    if (session.readyToday) {
      patch({
        step: 'ready',
        emotion: 'happy',
        message: `Снова здесь, ${user.displayName}! ${readyWordCap(gender)} продолжить урок?`,
      });
      return;
    }
    if (session.mood) {
      patch({
        step: 'ready',
        emotion: session.emotion,
        message: `${user.displayName}, ${readyWord(gender)} приступить к уроку?`,
      });
      return;
    }
    askMood();
  }

  const showFab = !acquaintance && (session.step === 'minimized' || hideExpanded);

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
            {(session.step === 'closing' || session.readyToday) && !acquaintance && (
              <button type="button" className="mira-close" onClick={minimize} aria-label="Свернуть">
                ×
              </button>
            )}
          </div>

          <div className="mira-bubble mira-bubble-popup">
            <p key={session.message}>{session.message}</p>
          </div>

          <div className="mira-actions">
            {session.step === 'intro' && (
              <button type="button" className="btn btn-primary" onClick={beginIntroContinue}>
                Давай познакомимся
              </button>
            )}

            {session.step === 'meet-name' && (
              <>
                <button type="button" className="btn btn-primary" onClick={confirmName}>
                  Да, так и зови
                </button>
                <button type="button" className="btn btn-ghost mira-choice" onClick={openNameEdit}>
                  Хочу другое имя
                </button>
              </>
            )}

            {session.step === 'meet-name-edit' && (
              <div className="mira-name-edit">
                <label className="field">
                  <span>Как к тебе обращаться</span>
                  <input
                    value={nameDraft}
                    onChange={(e) => setNameDraft(e.target.value)}
                    maxLength={40}
                    autoFocus
                  />
                </label>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={saveCustomName}
                  disabled={!nameDraft.trim()}
                >
                  Запомни, Мира
                </button>
              </div>
            )}

            {session.step === 'meet-gender' &&
              GENDER_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className="btn btn-ghost mira-choice"
                  onClick={() => pickGender(opt.id)}
                >
                  {opt.label}
                </button>
              ))}

            {session.step === 'meet-why' &&
              GOAL_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className="btn btn-ghost mira-choice"
                  onClick={() => pickGoal(opt.id)}
                >
                  {opt.label}
                </button>
              ))}

            {session.step === 'welcome-back' && (
              <button type="button" className="btn btn-primary" onClick={afterWelcomeBack}>
                Привет, Мира
              </button>
            )}

            {session.step === 'mood' &&
              moodOptions.map((opt) => (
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
                  Да, {readyWord(gender)}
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
