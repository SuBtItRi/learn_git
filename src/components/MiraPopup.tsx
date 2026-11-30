import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { curriculum } from '../data/curriculum';
import { teacherName } from '../data/teacherTips';
import type { AuthUser } from '../lib/auth';
import { syncMiraUp } from '../lib/cloudSync';
import {
  GENDER_OPTIONS,
  loadStoredGender,
  readyWord,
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
  CHAT_QUICK,
  detectChatPhase,
  miraAiReply,
  miraChatGreeting,
  type ChatMessage,
  type ChatPhase,
} from '../lib/miraChat';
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
  const [chatLog, setChatLog] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [chatThinking, setChatThinking] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const chatLogRef = useRef<HTMLDivElement>(null);
  const gender = resolveGender(user.gender, loadStoredGender(getCurrentUserId() ?? user.id));
  const moodOptions = useMemo(() => moodOptionsFor(gender), [gender]);
  const chatPhase: ChatPhase = detectChatPhase(
    location.pathname,
    progress,
    session.readyToday,
  );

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

  function openChat(phase = chatPhase) {
    const greet = miraChatGreeting(user.displayName, phase, gender);
    setChatLog([
      {
        id: `m-${Date.now()}`,
        role: 'mira',
        text: greet.text,
      },
    ]);
    setChatInput('');
    patch({
      step: 'chat',
      emotion: greet.emotion,
      message: greet.text,
    });
  }

  function reopen() {
    // Simple AI support dialogue before / after (or during) a lesson
    openChat(detectChatPhase(location.pathname, progress, session.readyToday));
  }

  function sendChat(raw: string) {
    const text = raw.trim();
    if (!text || chatThinking) return;
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: 'user', text };
    setChatLog((log) => [...log, userMsg]);
    setChatInput('');
    setChatThinking(true);
    window.setTimeout(() => {
      const reply = miraAiReply(text, {
        name: user.displayName,
        phase: detectChatPhase(location.pathname, progress, session.readyToday),
        gender,
        completedCount: progress.completed.length,
      });
      setChatLog((log) => [
        ...log,
        { id: `m-${Date.now()}`, role: 'mira', text: reply.text },
      ]);
      patch({ emotion: reply.emotion, message: reply.text });
      setChatThinking(false);
    }, 380 + Math.min(600, text.length * 12));
  }

  useEffect(() => {
    if (session.step !== 'chat') return;
    // Scroll only inside the chat log — scrollIntoView on iOS pans the whole page sideways
    const log = chatLogRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [chatLog, chatThinking, session.step]);

  const showFab = !acquaintance && (session.step === 'minimized' || hideExpanded);
  const compactFab = onLesson || onExam;
  const quickChips = CHAT_QUICK[chatPhase].map((chip) => {
    if (chip.includes('Готов')) {
      return gender === 'male' ? 'Готов учиться' : 'Готова учиться';
    }
    return chip;
  });

  useEffect(() => {
    const root = document.body;
    if (showFab) {
      root.dataset.miraFab = compactFab ? 'compact' : 'full';
    } else {
      delete root.dataset.miraFab;
    }
    return () => {
      delete root.dataset.miraFab;
    };
  }, [showFab, compactFab]);

  // Lock page scroll while Mira dialogue is open (stops iOS sideways pan)
  useEffect(() => {
    if (showFab) {
      document.documentElement.classList.remove('mira-open');
      return;
    }
    document.documentElement.classList.add('mira-open');
    return () => {
      document.documentElement.classList.remove('mira-open');
    };
  }, [showFab]);

  function lockKeyboardScroll() {
    const reset = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollLeft = 0;
      document.body.scrollLeft = 0;
      // Undo any residual iOS focus-zoom scale if it slipped through
      const vv = window.visualViewport;
      if (vv && Math.abs(vv.scale - 1) > 0.01) {
        document.documentElement.style.setProperty('--vv-top', `${Math.max(0, vv.offsetTop)}px`);
        document.documentElement.style.setProperty('--vv-height', `${vv.height}px`);
      }
    };
    reset();
    requestAnimationFrame(reset);
    window.setTimeout(reset, 50);
    window.setTimeout(reset, 300);
  }

  if (showFab) {
    return (
      <button
        type="button"
        className="mira-fab"
        onClick={reopen}
        aria-label={`Открыть диалог с ${teacherName}`}
      >
        <span className="mira-fab-clip">
          <img src={portrait} alt="" className="mira-fab-img" />
        </span>
        {session.step === 'minimized' && !hideExpanded && (
          <span className="mira-fab-dot" aria-hidden="true" />
        )}
      </button>
    );
  }

  const pickingTime =
    session.step === 'postpone-today' || session.step === 'postpone-tomorrow';

  return (
    <div
      className="mira-overlay mira-overlay-compact"
      role="dialog"
      aria-modal="true"
      aria-label={`Диалог с ${teacherName}`}
    >
      <div className={`mira-stage fade-up mira-stage-compact${session.step === 'chat' ? ' mira-stage-chat' : ''}`}>
        <div className={`mira-panel mira-panel-compact${session.step === 'chat' ? ' mira-panel-chat' : ''}`}>
          <div className="mira-panel-top">
            <div className="mira-panel-identity">
              <img
                key={portrait}
                src={portrait}
                alt=""
                className="mira-chat-avatar"
              />
              <div>
                <p className="mira-sheet-name">{teacherName}</p>
                <p className="mira-sheet-role">
                  {session.step === 'chat' ? 'ИИ-поддержка · диалог' : 'твоя учительница'}
                </p>
              </div>
            </div>
            {(session.step === 'closing' ||
              session.step === 'chat' ||
              session.readyToday) &&
              !acquaintance && (
              <button type="button" className="mira-close" onClick={minimize} aria-label="Свернуть">
                ×
              </button>
            )}
          </div>

          {session.step === 'chat' ? (
            <div className="mira-chat" aria-live="polite">
              <div className="mira-chat-log" ref={chatLogRef}>
                {chatLog.map((msg) => (
                  <div
                    key={msg.id}
                    className={`mira-chat-msg mira-chat-${msg.role}`}
                  >
                    {msg.text}
                  </div>
                ))}
                {chatThinking ? (
                  <div className="mira-chat-msg mira-chat-mira mira-chat-thinking">Мира печатает…</div>
                ) : null}
                <div ref={chatEndRef} />
              </div>
              <div className="mira-chat-chips">
                {quickChips.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    className="mira-chip"
                    disabled={chatThinking}
                    onClick={() => sendChat(chip)}
                  >
                    {chip}
                  </button>
                ))}
              </div>
              <form
                className="mira-chat-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  sendChat(chatInput);
                }}
              >
                <input
                  className="mira-chat-input"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onFocus={lockKeyboardScroll}
                  placeholder="Напиши Мире…"
                  maxLength={280}
                  enterKeyHint="send"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  disabled={chatThinking}
                />
                <button
                  type="submit"
                  className="btn btn-primary mira-chat-send"
                  disabled={chatThinking || !chatInput.trim()}
                >
                  →
                </button>
              </form>
              <div className="mira-chat-footer">
                {!onLesson && !onExam ? (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      patch({
                        step: 'minimized',
                        readyToday: true,
                        emotion: 'happy',
                        message: `Погнали, ${user.displayName}! Я рядом.`,
                      });
                      navigate(nextLessonPath(progress));
                    }}
                  >
                    К уроку
                  </button>
                ) : (
                  <button type="button" className="btn btn-ghost" onClick={minimize}>
                    Вернуться к уроку
                  </button>
                )}
                <button
                  type="button"
                  className="mira-chat-link"
                  onClick={() => {
                    patch({
                      step: 'ready',
                      emotion: 'happy',
                      message: `${user.displayName}, ${readyWord(gender)} приступить к уроку?`,
                    });
                  }}
                >
                  Отложить / выбрать время
                </button>
              </div>
            </div>
          ) : (
            <>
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
                    onFocus={lockKeyboardScroll}
                    maxLength={40}
                    autoFocus
                    autoComplete="off"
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
                  onClick={() => openChat()}
                  disabled={busy}
                >
                  Поговорить с Мирой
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
              <>
                <button type="button" className="btn btn-primary" onClick={minimize}>
                  Хорошо
                </button>
                <button type="button" className="btn btn-ghost mira-choice" onClick={() => openChat()}>
                  Ещё поговорить
                </button>
              </>
            )}
          </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
