type Props = {
  email: string;
  busy: boolean;
  error: string;
  info: string;
  onResend: () => Promise<boolean>;
  onCheck: () => Promise<boolean>;
  onLogout: () => void;
};

export function VerifyEmail({
  email,
  busy,
  error,
  info,
  onResend,
  onCheck,
  onLogout,
}: Props) {
  return (
    <div className="auth-screen fade-up">
      <div className="auth-card tile">
        <p className="brand-mark">Кодшаг</p>
        <h1 className="auth-title">Подтверди почту</h1>
        <p className="muted">
          Мы отправили письмо на <strong>{email}</strong>. Открой ссылку внутри — и Мира тебя
          встретит.
        </p>
        <p className="muted" style={{ marginTop: 0 }}>
          Если письма нет, загляни в «Спам» или «Промоакции».
        </p>

        {error ? <p className="feedback bad">{error}</p> : null}
        {info ? <p className="feedback ok">{info}</p> : null}

        <div className="cta-row" style={{ marginTop: 8 }}>
          <button
            type="button"
            className="btn btn-primary"
            disabled={busy}
            onClick={() => void onCheck()}
          >
            Я подтвердила — проверить
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            disabled={busy}
            onClick={() => void onResend()}
          >
            Отправить письмо снова
          </button>
        </div>

        <button type="button" className="btn btn-ghost" style={{ marginTop: 8 }} onClick={onLogout}>
          Выйти
        </button>
      </div>
    </div>
  );
}
