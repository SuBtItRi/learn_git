import { useCallback, useState } from 'react';
import {
  getSessionUser,
  loginAccount,
  logoutAccount,
  registerAccount,
  updateDisplayName,
  type AuthUser,
} from '../lib/auth';
import { migrateLegacyDataToUser } from '../lib/userData';

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(() => getSessionUser());
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(() => {
    setUser(getSessionUser());
  }, []);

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
  }

  return { user, error, busy, register, login, logout, rename, refresh, setError };
}
