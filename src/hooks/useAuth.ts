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
import { rememberAuthEmail } from '../lib/authMemory';

export function useAuth() {
  const [ready, setReady] = useState(false);
  const [configured, setConfigured] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [info, setInfo] = useState('');

  useEffect(() => {
    let unsub = () => {};
    let cancelled = false;
    void (async () => {
      const ok = await ensureFirebase();
      if (cancelled) return;
      setConfigured(ok);
      if (!ok) {
        setReady(true);
        return;
      }
      // Wait for the first auth event so a restored session isn't mistaken for «logged out».
      unsub = subscribeAuth((next) => {
        if (cancelled) return;
        setUser(next);
        setReady(true);
      });
    })();
    return () => {
      cancelled = true;
      unsub();
    };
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
      rememberAuthEmail(email);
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
      rememberAuthEmail(email);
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
