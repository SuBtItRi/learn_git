import { type FormEvent, useState } from 'react';
import {
  hadAccountBefore,
  rememberAuthEmail,
  rememberedEmail,
} from '../lib/authMemory';

type Mode = 'login' | 'register';

type Props = {
  busy: boolean;
  error: string;
  info?: string;
  configured: boolean;
  onClearError: () => void;
  onLogin: (email: string, password: string) => Promise<boolean>;
  onRegister: (email: string, password: string, displayName?: string) => Promise<boolean>;
};

export function Auth({
  busy,
  error,
  info,
  configured,
  onClearError,
  onLogin,
  onRegister,
}: Props) {
  const [mode, setMode] = useState<Mode>(() => (hadAccountBefore() ? 'login' : 'register'));
  const [email, setEmail] = useState(() => rememberedEmail());
  const [displayName, setDisplayName] = useState('');
  const [password, setPassword] = useState('');

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const ok =
      mode === 'login'
        ? await onLogin(email, password)
        : await onRegister(email, password, displayName || undefined);
    if (ok) rememberAuthEmail(email);
  }

  function switchMode(next: Mode) {
    setMode(next);
    onClearError();
  }

  if (!configured) {
    return (
      <div className="auth-screen fade-up">
        <div className="auth-card tile">
          <p className="brand-mark">Кодшаг</p>
          <h1 className="auth-title">Почти готово</h1>
          <p className="muted">
            Для входа с подтверждением почты нужен бесплатный Firebase (1–2 минуты). Создай проект и
            пришли конфиг — я подключу.
          </p>
          <ol className="auth-steps">
            <li>
              Открой{' '}
              <a href="https://console.firebase.google.com/" target="_blank" rel="noreferrer">
                console.firebase.google.com
              </a>
            </li>
            <li>Создай проект → добавь Web-приложение</li>
            <li>Authentication → Sign-in method → Email/Password → включить</li>
            <li>Firestore Database → создать (production) → правила для своего uid</li>
            <li>
              Authentication → Settings → Authorized domains → добавь{' '}
              <code>subtitri.github.io</code>
            </li>
            <li>Project settings → скопируй firebaseConfig и пришли сюда</li>
          </ol>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-screen fade-up">
      <div className="auth-card tile">
        <p className="brand-mark">Кодшаг</p>
        <h1 className="auth-title">{mode === 'login' ? 'Вход' : 'Регистрация'}</h1>
        <p className="muted" style={{ margin: '0 0 8px' }}>
          {mode === 'login'
            ? 'Войди по почте — прогресс сохранится в облаке на твоём аккаунте.'
            : 'Укажи почту: придёт письмо со ссылкой подтверждения, как на настоящем сайте.'}
        </p>

        <form className="auth-form" onSubmit={(e) => void onSubmit(e)}>
          <label className="field">
            <span>Email</span>
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@mail.com"
              required
            />
          </label>

          {mode === 'register' && (
            <label className="field">
              <span>Имя</span>
              <input
                autoComplete="nickname"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="как к тебе обращаться"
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
              minLength={6}
            />
          </label>

          {error ? <p className="feedback bad">{error}</p> : null}
          {info ? <p className="feedback ok">{info}</p> : null}

          <button className="btn btn-primary" type="submit" disabled={busy}>
            {busy ? 'Секунду…' : mode === 'login' ? 'Войти' : 'Зарегистрироваться'}
          </button>
        </form>

        <div className="auth-switch">
          {mode === 'login' ? (
            <button type="button" className="btn btn-ghost" onClick={() => switchMode('register')}>
              Нет аккаунта? Создать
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
