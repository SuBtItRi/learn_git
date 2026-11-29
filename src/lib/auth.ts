export type AuthUser = {
  id: string;
  login: string;
  displayName: string;
  salt: string;
  hash: string;
  createdAt: string;
  /** Finished first Mira acquaintance dialogue */
  metMira?: boolean;
  miraGoal?: string;
};

export type AuthState = {
  users: AuthUser[];
  sessionUserId: string | null;
};

const AUTH_KEY = 'kodshag-auth-v1';

function emptyAuth(): AuthState {
  return { users: [], sessionUserId: null };
}

export function loadAuth(): AuthState {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    if (!raw) return emptyAuth();
    const parsed = JSON.parse(raw) as AuthState;
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      sessionUserId: parsed.sessionUserId ?? null,
    };
  } catch {
    return emptyAuth();
  }
}

function saveAuth(state: AuthState) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(state));
}

function toHex(buf: ArrayBuffer): string {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function fromHex(hex: string): Uint8Array {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}

function randomSalt(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return toHex(bytes.buffer);
}

function newId(): string {
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  return `u-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

async function hashPassword(password: string, saltHex: string): Promise<string> {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    enc.encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: fromHex(saltHex) as BufferSource,
      iterations: 120_000,
      hash: 'SHA-256',
    },
    keyMaterial,
    256,
  );
  return toHex(bits);
}

export function normalizeLogin(login: string): string {
  return login.trim().toLowerCase();
}

export function getSessionUser(): AuthUser | null {
  const auth = loadAuth();
  if (!auth.sessionUserId) return null;
  return auth.users.find((u) => u.id === auth.sessionUserId) ?? null;
}

export function isLoggedIn(): boolean {
  return Boolean(getSessionUser());
}

export type AuthResult =
  | { ok: true; user: AuthUser }
  | { ok: false; error: string };

export async function registerAccount(
  loginRaw: string,
  password: string,
  displayName?: string,
): Promise<AuthResult> {
  const login = normalizeLogin(loginRaw);
  if (login.length < 3) return { ok: false, error: 'Логин минимум 3 символа' };
  if (!/^[a-z0-9._-]+$/i.test(login)) {
    return { ok: false, error: 'Логин: только буквы, цифры, . _ -' };
  }
  if (password.length < 4) return { ok: false, error: 'Пароль минимум 4 символа' };

  const auth = loadAuth();
  if (auth.users.some((u) => u.login === login)) {
    return { ok: false, error: 'Такой логин уже занят' };
  }

  const salt = randomSalt();
  const hash = await hashPassword(password, salt);
  const user: AuthUser = {
    id: newId(),
    login,
    displayName: (displayName?.trim() || loginRaw.trim()).slice(0, 40),
    salt,
    hash,
    createdAt: new Date().toISOString(),
    metMira: false,
  };

  auth.users.push(user);
  auth.sessionUserId = user.id;
  saveAuth(auth);
  return { ok: true, user };
}

export async function loginAccount(loginRaw: string, password: string): Promise<AuthResult> {
  const login = normalizeLogin(loginRaw);
  const auth = loadAuth();
  const user = auth.users.find((u) => u.login === login);
  if (!user) return { ok: false, error: 'Неверный логин или пароль' };

  const hash = await hashPassword(password, user.salt);
  if (hash !== user.hash) return { ok: false, error: 'Неверный логин или пароль' };

  auth.sessionUserId = user.id;
  saveAuth(auth);
  return { ok: true, user };
}

export function logoutAccount() {
  const auth = loadAuth();
  auth.sessionUserId = null;
  saveAuth(auth);
}

export function updateDisplayName(displayName: string): AuthUser | null {
  const auth = loadAuth();
  if (!auth.sessionUserId) return null;
  const user = auth.users.find((u) => u.id === auth.sessionUserId);
  if (!user) return null;
  user.displayName = displayName.trim().slice(0, 40) || user.login;
  saveAuth(auth);
  return user;
}

export function markMetMira(goal?: string): AuthUser | null {
  const auth = loadAuth();
  if (!auth.sessionUserId) return null;
  const user = auth.users.find((u) => u.id === auth.sessionUserId);
  if (!user) return null;
  user.metMira = true;
  if (goal) user.miraGoal = goal;
  saveAuth(auth);
  return user;
}

export function patchSessionUser(partial: Partial<AuthUser>): AuthUser | null {
  const auth = loadAuth();
  if (!auth.sessionUserId) return null;
  const user = auth.users.find((u) => u.id === auth.sessionUserId);
  if (!user) return null;
  Object.assign(user, partial);
  saveAuth(auth);
  return user;
}

export function userStorageKey(base: string, userId?: string | null): string {
  const id = userId ?? getSessionUser()?.id;
  if (!id) return base;
  return `kodshag-u-${id}-${base.replace(/^kodshag-/, '')}`;
}
