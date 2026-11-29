import { useEffect, useState } from 'react';
import {
  formatTime,
  loadReminderSettings,
  registerServiceWorker,
  requestPermission,
  saveReminderSettings,
  scheduleReminder,
  type ReminderSettings,
} from '../lib/notifications';

export function Reminders() {
  const [settings, setSettings] = useState<ReminderSettings>(() => loadReminderSettings());
  const [status, setStatus] = useState('');

  useEffect(() => {
    void registerServiceWorker();
  }, []);

  useEffect(() => {
    saveReminderSettings(settings);
    scheduleReminder(settings);
  }, [settings]);

  async function enable() {
    await registerServiceWorker();
    const permission = await requestPermission();
    if (permission !== 'granted') {
      setSettings((s) => ({ ...s, enabled: false, permission }));
      setStatus(
        permission === 'denied'
          ? 'Браузер запретил уведомления. Разреши их в настройках сайта.'
          : 'Этот браузер не поддерживает уведомления.',
      );
      return;
    }
    setSettings((s) => ({ ...s, enabled: true, permission }));
    setStatus(`Готово. Буду напоминать около ${formatTime(settings.hour, settings.minute)}.`);
  }

  function disable() {
    setSettings((s) => ({ ...s, enabled: false }));
    setStatus('Напоминания выключены.');
  }

  return (
    <>
      <header className="page-head fade-up">
        <div className="brand-mark">Кодшаг</div>
        <h1>Напоминания</h1>
        <p className="muted" style={{ margin: 0 }}>
          Мягкий сигнал в выбранное время — открыл телефон и сделал урок.
        </p>
      </header>

      <section className="bento section">
        <div className="tile tile-soft" style={{ display: 'grid', gap: 16 }}>
          <div className="toggle-row">
            <div>
              <strong style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.2rem' }}>
                Ежедневная учёба
              </strong>
              <div className="muted" style={{ fontSize: '0.9rem' }}>
                {settings.enabled ? 'Включено' : 'Выключено'}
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
                  hour: h || 0,
                  minute: m || 0,
                }));
              }}
            />
          </label>

          {!settings.enabled ? (
            <button type="button" className="btn btn-primary" onClick={() => void enable()}>
              Включить уведомления
            </button>
          ) : (
            <button type="button" className="btn btn-ghost" onClick={disable}>
              Выключить
            </button>
          )}

          {status ? <p style={{ margin: 0 }}>{status}</p> : null}
        </div>

        <div className="tile">
          <h3 style={{ fontStyle: 'italic', fontSize: '1.25rem' }}>Как это работает</h3>
          <p className="muted" style={{ marginTop: 0 }}>
            Уведомления через браузер. Для стабильности добавь Кодшаг на домашний экран. Без
            сервера push ограничен — планируем локальные напоминания на выбранное время.
          </p>
        </div>
      </section>
    </>
  );
}
