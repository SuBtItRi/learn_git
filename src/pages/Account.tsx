import { useRef, useState } from 'react';
import { RemindersPanel } from '../components/RemindersPanel';
import type { AuthUser } from '../lib/auth';
import {
  GENDER_OPTIONS,
  loadStoredGender,
  resolveGender,
  type UserGender,
} from '../lib/gender';
import {
  exportCurrentAccountBackup,
  importAccountBackup,
  type AccountBackup,
} from '../lib/userData';
import type { ProgressState } from '../lib/progress';

type Props = {
  user: AuthUser;
  progress: ProgressState;
  onLogout: () => void;
  onRename: (name: string) => void;
  onSetGender: (gender: UserGender) => void;
  onImported: () => void;
};

export function Account({
  user,
  progress,
  onLogout,
  onRename,
  onSetGender,
  onImported,
}: Props) {
  const [name, setName] = useState(user.displayName);
  const [editingName, setEditingName] = useState(false);
  const [status, setStatus] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);
  const gender = resolveGender(user.gender, loadStoredGender(user.id));

  function beginEditName() {
    setName(user.displayName);
    setEditingName(true);
    setStatus('');
  }

  function saveName() {
    const cleaned = name.trim().slice(0, 40);
    if (!cleaned) return;
    onRename(cleaned);
    setName(cleaned);
    setEditingName(false);
    setStatus('Имя сохранено');
  }

  function cancelEditName() {
    setName(user.displayName);
    setEditingName(false);
  }

  function saveGender(next: UserGender) {
    if (gender) return;
    onSetGender(next);
    setStatus('Пол сохранён — изменить его больше нельзя');
  }

  function downloadBackup() {
    const backup = exportCurrentAccountBackup(user.login, user.displayName);
    if (!backup) {
      setStatus('Не удалось создать бэкап');
      return;
    }
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kodshag-${user.login}-backup.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatus('Бэкап скачан — можно перенести на другой телефон/ПК');
  }

  async function onPickFile(file: File | null) {
    if (!file) return;
    try {
      const text = await file.text();
      const data = JSON.parse(text) as AccountBackup;
      const result = importAccountBackup(data);
      if (!result.ok) {
        setStatus(result.error);
        return;
      }
      setStatus('Прогресс восстановлен из файла');
      onImported();
    } catch {
      setStatus('Не удалось прочитать файл');
    }
  }

  return (
    <div className="section fade-up">
      <header className="page-head">
        <div className="brand-mark">Аккаунт</div>
        <h1>{user.displayName}</h1>
        <p className="muted" style={{ margin: 0 }}>
          {user.email || `@${user.login}`}
        </p>
      </header>

      <div className="tile-grid-2">
        <div className="tile">
          <span className="stat-number">{progress.completed.length}</span>
          <span className="muted">уроков</span>
        </div>
        <div className="tile tile-mid">
          <span className="stat-number">{progress.completedBlocks.length}</span>
          <span className="muted">блоков</span>
        </div>
      </div>

      <div className="tile">
        <h2 style={{ fontSize: '1.25rem', fontStyle: 'italic' }}>Как к тебе обращаться</h2>
        {editingName ? (
          <>
            <label className="field" style={{ marginTop: 10 }}>
              <span>Имя</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={40}
                autoFocus
              />
            </label>
            <div className="cta-row" style={{ marginTop: 12 }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={saveName}
                disabled={!name.trim()}
              >
                Сохранить имя
              </button>
              <button type="button" className="btn btn-ghost" onClick={cancelEditName}>
                Отмена
              </button>
            </div>
          </>
        ) : (
          <div className="account-name-row" style={{ marginTop: 12 }}>
            <p className="account-name-value" style={{ margin: '0 0 10px' }}>
              {user.displayName}
            </p>
            <button type="button" className="btn btn-ghost account-edit-chip" onClick={beginEditName}>
              Изменить имя
            </button>
          </div>
        )}
        <p className="muted" style={{ margin: '16px 0 8px' }}>
          {gender
            ? 'Пол выбран — Мира уже знает, как к тебе обращаться'
            : 'Пол — чтобы Мира правильно к тебе обращалась. Выбери один раз.'}
        </p>
        {gender ? (
          <span className="btn btn-primary account-gender-locked" aria-label="Выбранный пол">
            {GENDER_OPTIONS.find((o) => o.id === gender)?.label}
          </span>
        ) : (
          <div className="cta-row" style={{ flexWrap: 'wrap' }}>
            {GENDER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className="btn btn-ghost"
                onClick={() => saveGender(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="tile">
        <h2 style={{ fontSize: '1.25rem', fontStyle: 'italic' }}>Напоминания</h2>
        <div style={{ marginTop: 10 }}>
          <RemindersPanel />
        </div>
      </div>

      <div className="tile">
        <h2 style={{ fontSize: '1.25rem', fontStyle: 'italic' }}>Перенос на другое устройство</h2>
        <p className="muted" style={{ margin: '8px 0 12px' }}>
          Прогресс синхронизируется с облаком после входа по почте. Бэкап — запасной способ
          переноса.
        </p>
        <div className="cta-row">
          <button type="button" className="btn btn-primary" onClick={downloadBackup}>
            Скачать бэкап
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => fileRef.current?.click()}>
            Импорт бэкапа
          </button>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={(e) => void onPickFile(e.target.files?.[0] ?? null)}
        />
      </div>

      {status && <p className="feedback ok">{status}</p>}

      <button type="button" className="btn btn-ghost" onClick={onLogout}>
        Выйти из аккаунта
      </button>
    </div>
  );
}
