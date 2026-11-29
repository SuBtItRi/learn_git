import { useCallback, useState } from 'react';
import {
  getSessionUser,
  loginAccount,
  logoutAccount,
  markMetMira,
  registerAccount,
  updateDisplayName,
  type AuthUser,
} from '../lib/auth';
import { saveMiraSession, sessionAfterAuth } from '../lib/miraSession';
import { migrateLegacyDataToUser } from '../lib/userData';

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(() => getSessionUser());
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(() => {
    setUser(getSessionUser());
  }, []);

  function startMiraDialogue(nextUser: AuthUser) {
    saveMiraSession(sessionAfterAuth(nextUser));
  }

  async function register(login: string, password: string, displayName?: string) {
    setBusy(true);
    setError('');
    try {
      const result = await registerAccount(login, password, displayName);
      if (!result.ok) {
        setError(result.error);
        return false;
      }
      migrateLegacyDataToUser(result.user.id);
      startMiraDialogue(result.user);
      setUser(result.user);
      return true;
    } finally {
      setBusy(false);
    }
  }

  async function login(login: string, password: string) {
    setBusy(true);
    setError('');
    try {
      const result = await loginAccount(login, password);
      if (!result.ok) {
        setError(result.error);
        return false;
      }
      startMiraDialogue(result.user);
      setUser(result.user);
      return true;
    } finally {
      setBusy(false);
    }
  }

  function logout() {
    logoutAccount();
    setUser(null);
    setError('');
  }

  function rename(displayName: string) {
    const next = updateDisplayName(displayName);
    if (next) setUser({ ...next });
    return next;
  }

  function finishAcquaintance(goal?: string) {
    const next = markMetMira(goal);
    if (next) setUser({ ...next });
    return next;
  }

  return {
    user,
    error,
    busy,
    register,
    login,
    logout,
    rename,
    finishAcquaintance,
    refresh,
    setError,
  };
}
