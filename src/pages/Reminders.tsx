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
        <h1 className="display">Напоминания</h1>
        <p className="muted" style={{ margin: 0 }}>
          Короткий сигнал в выбранное время: открыл телефон — сделал урок.
        </p>
      </header>

      <section className="section">
        <div className="panel" style={{ display: 'grid', gap: 16 }}>
          <div className="toggle-row">
            <div>
              <strong>Ежедневная учёба</strong>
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
            <span>Время (твой часовой пояс устройства)</span>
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

        <div className="panel">
          <p style={{ marginTop: 0 }}>
            Уведомления работают через браузер. Чтобы они доходили стабильнее: добавь Кодшаг на
            домашний экран и не закрывай вкладку насовсем в день учёбы. Push без сервера на вебе
            ограничен — мы планируем локальные напоминания в выбранное время.
          </p>
        </div>
      </section>
    </>
  );
}
