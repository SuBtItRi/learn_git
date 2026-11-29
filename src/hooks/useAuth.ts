import { useEffect, useState } from 'react';
import {
  ensureFirebase,
  firebaseConfigured,
  loginAccount,
  logoutAccount,
  markMetMira,
  refreshEmailVerification,
  registerAccount,
  resendVerificationEmail,
  subscribeAuth,
  updateDisplayName,
  updateGender,
  type AuthUser,
} from '../lib/auth';
import type { UserGender } from '../lib/gender';
import { saveMiraSession, sessionAfterAuth } from '../lib/miraSession';
import { migrateLegacyDataToUser } from '../lib/userData';

export function useAuth() {
  const [ready, setReady] = useState(false);
  const [configured, setConfigured] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [info, setInfo] = useState('');

  useEffect(() => {
    let unsub = () => {};
    void (async () => {
      const ok = await ensureFirebase();
      setConfigured(ok);
      setReady(true);
      if (!ok) return;
      unsub = subscribeAuth((next) => {
        setUser(next);
      });
    })();
    return () => unsub();
  }, []);

  function startMiraDialogue(nextUser: AuthUser) {
    saveMiraSession(sessionAfterAuth(nextUser));
  }

  async function register(email: string, password: string, displayName?: string) {
    setBusy(true);
    setError('');
    setInfo('');
    try {
      const result = await registerAccount(email, password, displayName);
      if (!result.ok) {
        setError(result.error);
        return false;
      }
      migrateLegacyDataToUser(result.user.id);
      setUser(result.user);
      setInfo('Письмо с подтверждением отправлено на почту');
      return true;
    } finally {
      setBusy(false);
    }
  }

  async function login(email: string, password: string) {
    setBusy(true);
    setError('');
    setInfo('');
    try {
      const result = await loginAccount(email, password);
      if (!result.ok) {
        setError(result.error);
        return false;
      }
      setUser(result.user);
      if (result.user.emailVerified) {
        startMiraDialogue(result.user);
      }
      return true;
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    await logoutAccount();
    setUser(null);
    setError('');
    setInfo('');
  }

  function rename(displayName: string) {
    const next = updateDisplayName(displayName);
    if (next) setUser({ ...next });
    return next;
  }

  function setGender(gender: UserGender) {
    const next = updateGender(gender);
    if (next) setUser({ ...next });
    return next;
  }

  function finishAcquaintance(goal?: string) {
    const next = markMetMira(goal);
    if (next) setUser({ ...next });
    return next;
  }

  async function resendVerify() {
    setBusy(true);
    setError('');
    setInfo('');
    try {
      const result = await resendVerificationEmail();
      if (!result.ok) {
        setError(result.error);
        return false;
      }
      setInfo('Письмо отправлено ещё раз. Проверь почту и «Спам».');
      return true;
    } finally {
      setBusy(false);
    }
  }

  async function checkVerified() {
    setBusy(true);
    setError('');
    try {
      const next = await refreshEmailVerification();
      if (!next) {
        setError('Сессия потеряна — войди снова');
        return false;
      }
      setUser(next);
      if (!next.emailVerified) {
        setError('Почта ещё не подтверждена. Открой ссылку из письма.');
        return false;
      }
      startMiraDialogue(next);
      setInfo('');
      return true;
    } finally {
      setBusy(false);
    }
  }

  return {
    ready,
    configured,
    firebaseConfigured: firebaseConfigured(),
    user,
    error,
    info,
    busy,
    register,
    login,
    logout,
    rename,
    setGender,
    finishAcquaintance,
    resendVerify,
    checkVerified,
    setError,
    setInfo,
  };
}
