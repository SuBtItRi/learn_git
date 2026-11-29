import { type FormEvent, useState } from 'react';

type Mode = 'login' | 'register';

type Props = {
  busy: boolean;
  error: string;
  onClearError: () => void;
  onLogin: (login: string, password: string) => Promise<boolean>;
  onRegister: (login: string, password: string, displayName?: string) => Promise<boolean>;
};

export function Auth({ busy, error, onClearError, onLogin, onRegister }: Props) {
  const [mode, setMode] = useState<Mode>('login');
  const [loginName, setLoginName] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [password, setPassword] = useState('');

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (mode === 'login') {
      await onLogin(loginName, password);
    } else {
      await onRegister(loginName, password, displayName || loginName);
    }
  }

  function switchMode(next: Mode) {
    setMode(next);
    onClearError();
  }

  return (
    <div className="auth-screen fade-up">
      <div className="auth-card tile">
        <p className="brand-mark">Кодшаг</p>
        <h1 className="auth-title">{mode === 'login' ? 'Вход' : 'Регистрация'}</h1>
        <p className="muted" style={{ margin: '0 0 8px' }}>
          {mode === 'login'
            ? 'Войди — прогресс, Мира и напоминания подтянутся с твоего аккаунта.'
            : 'Создай аккаунт: всё сохраняется отдельно для тебя на этом устройстве.'}
        </p>

        <form className="auth-form" onSubmit={(e) => void onSubmit(e)}>
          <label className="field">
            <span>Логин</span>
            <input
              autoComplete="username"
              value={loginName}
              onChange={(e) => setLoginName(e.target.value)}
              placeholder="например mira"
              required
              minLength={3}
            />
          </label>

          {mode === 'register' && (
            <label className="field">
              <span>Имя (как к тебе обращаться)</span>
              <input
                autoComplete="nickname"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="необязательно"
              />
            </label>
          )}

          <label className="field">
            <span>Пароль</span>
            <input
              type="password"
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={4}
            />
          </label>

          {error ? <p className="feedback bad">{error}</p> : null}

          <button className="btn btn-primary" type="submit" disabled={busy}>
            {busy ? 'Секунду…' : mode === 'login' ? 'Войти' : 'Создать аккаунт'}
          </button>
        </form>

        <div className="auth-switch">
          {mode === 'login' ? (
            <button type="button" className="btn btn-ghost" onClick={() => switchMode('register')}>
              Нет аккаунта? Зарегистрироваться
            </button>
          ) : (
            <button type="button" className="btn btn-ghost" onClick={() => switchMode('login')}>
              Уже есть аккаунт? Войти
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
