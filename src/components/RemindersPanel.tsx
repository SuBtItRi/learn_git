import { useEffect, useState } from 'react';
import {
  formatTime,
  isIos,
  isStandalonePwa,
  loadReminderSettings,
  msUntilNext,
  nextReminderLabel,
  notificationsSupported,
  registerServiceWorker,
  requestPermission,
  saveReminderSettings,
  scheduleReminder,
  showReminder,
  subscribeReminderClock,
  type ReminderSettings,
} from '../lib/notifications';

/** Reminder controls — used inside Account */
export function RemindersPanel() {
  const [settings, setSettings] = useState<ReminderSettings>(() => loadReminderSettings());
  const [status, setStatus] = useState('');
  const [testing, setTesting] = useState(false);
  const [nowTick, setNowTick] = useState(0);
  const [inAppBanner, setInAppBanner] = useState<string | null>(null);
  const ios = isIos();
  const standalone = isStandalonePwa();
  const supported = notificationsSupported();

  useEffect(() => {
    void registerServiceWorker();
  }, []);

  useEffect(() => {
    const synced: ReminderSettings = {
      ...settings,
      permission: supported
        ? (Notification.permission as NotificationPermission)
        : 'unsupported',
    };
    saveReminderSettings(synced);
    scheduleReminder(synced);
  }, [settings.enabled, settings.hour, settings.minute, supported]);

  useEffect(() => {
    const id = window.setInterval(() => setNowTick((n) => n + 1), 1000);
    const unsub = subscribeReminderClock(() => setNowTick((n) => n + 1));
    return () => {
      window.clearInterval(id);
      unsub();
    };
  }, []);

  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        scheduleReminder(loadReminderSettings());
        setNowTick((n) => n + 1);
      }
    };
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('focus', onVisible);
    return () => {
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('focus', onVisible);
    };
  }, []);

  useEffect(() => {
    if (!settings.enabled) return;
    const now = new Date();
    if (now.getHours() !== settings.hour || now.getMinutes() !== settings.minute) return;
    setInAppBanner('Сейчас время учёбы! Открой следующий урок.');
  }, [nowTick, settings.enabled, settings.hour, settings.minute]);

  async function enable() {
    if (!supported) {
      setStatus(
        ios
          ? 'На iPhone сначала добавь сайт на домашний экран, открой оттуда, затем включи уведомления.'
          : 'Этот браузер не поддерживает уведомления.',
      );
      return;
    }

    if (ios && !standalone) {
      setStatus(
        'Открой Кодшаг с иконки на домашнем экране (не из Safari), иначе iPhone блокирует уведомления.',
      );
    }

    await registerServiceWorker();
    const permission = await requestPermission();
    if (permission !== 'granted') {
      setSettings((s) => ({ ...s, enabled: false, permission }));
      setStatus(
        permission === 'denied'
          ? 'Разрешение отклонено. Настройки iPhone → Экран «Домой» / Safari → Кодшаг → разреши уведомления.'
          : 'Не удалось получить разрешение.',
      );
      return;
    }

    setSettings((s) => ({ ...s, enabled: true, permission: 'granted' }));
    const wait = nextReminderLabel(settings.hour, settings.minute);
    const soon = msUntilNext(settings.hour, settings.minute) < 3 * 60 * 1000;
    setStatus(
      soon
        ? `Включено на ${formatTime(settings.hour, settings.minute)} (${wait}). Оставь Кодшаг открытым на экране — на iPhone таймер замирает, если свернуть приложение.`
        : `Включено на ${formatTime(settings.hour, settings.minute)} (${wait}).`,
    );
  }

  function disable() {
    setSettings((s) => ({ ...s, enabled: false }));
    setInAppBanner(null);
    setStatus('Напоминания выключены.');
  }

  async function testNow() {
    setTesting(true);
    try {
      if (!supported) {
        setStatus('Уведомления недоступны в этом браузере.');
        return;
      }
      if (ios && !standalone) {
        setStatus('Открой приложение с домашнего экрана, потом жми «Проверить сейчас».');
        return;
      }
      await registerServiceWorker();
      let permission: NotificationPermission | 'unsupported' = Notification.permission;
      if (permission !== 'granted') permission = await requestPermission();
      if (permission !== 'granted') {
        setSettings((s) => ({ ...s, permission, enabled: false }));
        setStatus('Нужно нажать «Разрешить» в системном окне iPhone.');
        return;
      }
      setSettings((s) => ({ ...s, permission: 'granted', enabled: true }));
      const result = await showReminder({
        title: 'Кодшаг — проверка',
        body: 'Если видишь баннер — системные уведомления работают.',
        tag: 'kodshag-test',
      });
      if (result === 'ok') {
        setInAppBanner('Проверка: системное уведомление отправлено.');
        setStatus(
          'Тест отправлен. Если баннера сверху нет — проверь Фокус/Не беспокоить и разрешение уведомлений для Кодшаг.',
        );
      } else {
        setStatus(`Не вышло показать уведомление (${result}).`);
      }
    } finally {
      setTesting(false);
    }
  }

  function setInOneMinute() {
    const d = new Date(Date.now() + 60_000);
    setSettings((s) => ({
      ...s,
      hour: d.getHours(),
      minute: d.getMinutes(),
      enabled: s.enabled || Notification.permission === 'granted',
    }));
    setStatus(
      `Поставлено на ${formatTime(d.getHours(), d.getMinutes())}. Держи Кодшаг открытым на экране до сигнала — иначе iPhone усыпит таймер.`,
    );
  }

  const countdown =
    settings.enabled && supported
      ? nextReminderLabel(settings.hour, settings.minute)
      : null;

  return (
    <div className="reminders-panel" style={{ display: 'grid', gap: 12 }}>
      {inAppBanner ? (
        <div className="tile tile-strong" style={{ margin: 0 }}>
          <h3 style={{ fontStyle: 'italic', fontSize: '1.25rem', margin: 0 }}>{inAppBanner}</h3>
          <button
            type="button"
            className="btn btn-on-strong"
            style={{ marginTop: 12 }}
            onClick={() => setInAppBanner(null)}
          >
            Понятно
          </button>
        </div>
      ) : null}

      <p className="muted" style={{ margin: 0 }}>
        На iPhone сигнал приходит, только пока приложение открыто на экране. Для проверки: включи →
        «Через 1 минуту» → не уходи из Кодшаг.
      </p>

      {!supported ? (
        <p style={{ margin: 0 }}>
          Уведомления недоступны. Открой Кодшаг с иконки на домашнем экране (iOS 16.4+).
        </p>
      ) : null}

      {ios && !standalone ? (
        <p style={{ margin: 0 }}>
          Сейчас открыто не как приложение. Закрой Safari и зайди в Кодшаг с домашнего экрана.
        </p>
      ) : null}

      <div className="toggle-row">
        <div>
          <strong
            style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontSize: '1.15rem',
            }}
          >
            Ежедневная учёба
          </strong>
          <div className="muted" style={{ fontSize: '0.9rem' }}>
            {settings.enabled ? 'Включено' : 'Выключено'}
            {settings.enabled
              ? ` · ${formatTime(settings.hour, settings.minute)}${countdown ? ` · ${countdown}` : ''}`
              : ''}
          </div>
        </div>
        <button
          type="button"
          className={`switch${settings.enabled ? ' on' : ''}`}
          aria-label="Переключить напоминания"
          onClick={() => {
            if (settings.enabled) disable();
            else void enable();
          }}
        />
      </div>

      <label className="field">
        <span>Время</span>
        <input
          type="time"
          value={formatTime(settings.hour, settings.minute)}
          onChange={(e) => {
            const [h, m] = e.target.value.split(':').map(Number);
            setSettings((s) => ({
              ...s,
              hour: Number.isFinite(h) ? h : 0,
              minute: Number.isFinite(m) ? m : 0,
            }));
          }}
        />
      </label>

      {settings.enabled && countdown ? (
        <div>
          <div className="muted" style={{ fontSize: '0.85rem' }}>
            До сигнала
          </div>
          <strong
            style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontSize: '1.6rem',
            }}
          >
            {countdown}
          </strong>
        </div>
      ) : null}

      <div className="cta-row" style={{ flexWrap: 'wrap' }}>
        {!settings.enabled ? (
          <button type="button" className="btn btn-primary" onClick={() => void enable()}>
            Включить
          </button>
        ) : (
          <button type="button" className="btn btn-ghost" onClick={disable}>
            Выключить
          </button>
        )}
        <button type="button" className="btn btn-ghost" onClick={setInOneMinute}>
          Через 1 минуту
        </button>
        <button
          type="button"
          className="btn btn-primary"
          disabled={testing}
          onClick={() => void testNow()}
        >
          {testing ? 'Отправляю…' : 'Проверить'}
        </button>
      </div>

      {status ? <p style={{ margin: 0 }}>{status}</p> : null}
    </div>
  );
}
