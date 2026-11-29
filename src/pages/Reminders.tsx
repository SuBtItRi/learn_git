import { useEffect, useState } from 'react';
import {
  formatTime,
  isIos,
  isStandalonePwa,
  loadReminderSettings,
  nextReminderLabel,
  notificationsSupported,
  registerServiceWorker,
  requestPermission,
  saveReminderSettings,
  scheduleReminder,
  showReminder,
  type ReminderSettings,
} from '../lib/notifications';

export function Reminders() {
  const [settings, setSettings] = useState<ReminderSettings>(() => loadReminderSettings());
  const [status, setStatus] = useState('');
  const [testing, setTesting] = useState(false);
  const ios = isIos();
  const standalone = isStandalonePwa();
  const supported = notificationsSupported();

  useEffect(() => {
    void registerServiceWorker();
  }, []);

  useEffect(() => {
    saveReminderSettings(settings);
    scheduleReminder(settings);
  }, [settings]);

  // Re-arm timer when user returns to the tab
  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        scheduleReminder(loadReminderSettings());
      }
    };
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('focus', onVisible);
    return () => {
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('focus', onVisible);
    };
  }, []);

  async function enable() {
    if (!supported) {
      setStatus(
        ios
          ? 'На iPhone сначала добавь сайт на домашний экран (Поделиться → На экран «Домой»), открой оттуда, затем включи уведомления.'
          : 'Этот браузер не поддерживает уведомления.',
      );
      return;
    }

    if (ios && !standalone) {
      setStatus(
        'На iPhone уведомления работают только из иконки на домашнем экране. Поделиться → На экран «Домой», открой Кодшаг оттуда и нажми снова.',
      );
    }

    await registerServiceWorker();
    const permission = await requestPermission();
    if (permission !== 'granted') {
      setSettings((s) => ({ ...s, enabled: false, permission }));
      setStatus(
        permission === 'denied'
          ? 'Браузер запретил уведомления. Разреши их в настройках Safari/Chrome для этого сайта.'
          : 'Не удалось получить разрешение на уведомления.',
      );
      return;
    }
    setSettings((s) => ({ ...s, enabled: true, permission }));
    setStatus(
      `Готово. Следующее напоминание около ${formatTime(settings.hour, settings.minute)} (${nextReminderLabel(settings.hour, settings.minute)}). Нажми «Проверить сейчас», чтобы убедиться.`,
    );
  }

  function disable() {
    setSettings((s) => ({ ...s, enabled: false }));
    setStatus('Напоминания выключены.');
  }

  async function testNow() {
    setTesting(true);
    try {
      if (!supported) {
        setStatus('Уведомления здесь недоступны.');
        return;
      }
      await registerServiceWorker();
      let permission = Notification.permission as NotificationPermission | 'unsupported';
      if (permission !== 'granted') {
        permission = await requestPermission();
      }
      if (permission !== 'granted') {
        setSettings((s) => ({ ...s, permission, enabled: false }));
        setStatus('Сначала разреши уведомления в системном окне браузера.');
        return;
      }
      setSettings((s) => ({ ...s, permission: 'granted', enabled: true }));
      await showReminder({
        title: 'Кодшаг — проверка',
        body: 'Если видишь это — уведомления работают.',
        tag: 'kodshag-test',
      });
      setStatus('Тестовое уведомление отправлено. Если его нет — проверь баннеры/фокус и что сайт открыт с домашнего экрана (на iPhone).');
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Не удалось показать уведомление.');
    } finally {
      setTesting(false);
    }
  }

  return (
    <>
      <header className="page-head fade-up">
        <div className="brand-mark">Кодшаг</div>
        <h1>Напоминания</h1>
        <p className="muted" style={{ margin: 0 }}>
          Сигнал в выбранное время. На телефоне надёжнее через иконку на домашнем экране.
        </p>
      </header>

      <section className="bento section">
        {ios && !standalone ? (
          <div className="tile tile-mid">
            <h3 style={{ fontStyle: 'italic', fontSize: '1.25rem' }}>Важно для iPhone</h3>
            <p className="muted" style={{ marginTop: 0 }}>
              В обычной вкладке Safari/Chrome уведомления часто не работают. Добавь сайт: Поделиться →
              «На экран „Домой“», открой Кодшаг с иконки и включи напоминания там.
            </p>
          </div>
        ) : null}

        {!supported ? (
          <div className="tile">
            <p style={{ margin: 0 }}>
              Этот браузер не даёт веб-уведомления. Попробуй Safari на iPhone (с домашнего экрана) или
              Chrome на Android.
            </p>
          </div>
        ) : null}

        <div className="tile tile-soft" style={{ display: 'grid', gap: 16 }}>
          <div className="toggle-row">
            <div>
              <strong style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.2rem' }}>
                Ежедневная учёба
              </strong>
              <div className="muted" style={{ fontSize: '0.9rem' }}>
                {settings.enabled ? 'Включено' : 'Выключено'}
                {settings.enabled
                  ? ` · ${formatTime(settings.hour, settings.minute)} · ${nextReminderLabel(settings.hour, settings.minute)}`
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

          <div style={{ display: 'grid', gap: 10 }}>
            {!settings.enabled ? (
              <button type="button" className="btn btn-primary" onClick={() => void enable()}>
                Включить уведомления
              </button>
            ) : (
              <button type="button" className="btn btn-ghost" onClick={disable}>
                Выключить
              </button>
            )}
            <button
              type="button"
              className="btn btn-primary"
              disabled={testing}
              onClick={() => void testNow()}
            >
              {testing ? 'Отправляю…' : 'Проверить сейчас'}
            </button>
          </div>

          {status ? <p style={{ margin: 0 }}>{status}</p> : null}
        </div>

        <div className="tile">
          <h3 style={{ fontStyle: 'italic', fontSize: '1.25rem' }}>Как это работает</h3>
          <p className="muted" style={{ marginTop: 0 }}>
            Без сервера push браузер может забыть таймер, если вкладка полностью выгружена. Открой
            Кодшаг хотя бы раз в день — таймер перезапустится. Кнопка «Проверить сейчас» показывает,
            разрешены ли уведомления прямо сейчас.
          </p>
        </div>
      </section>
    </>
  );
}
