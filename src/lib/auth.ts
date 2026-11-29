import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  reload,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { pushCloudUserData, syncDown } from './cloudSync';
import { getFirebaseAuth, initFirebase, isFirebaseReady } from './firebase';
import type { UserGender } from './gender';
import {
  loadStoredGender,
  resolveGender,
  storeGender,
  studentWord,
} from './gender';
import { setCurrentUserId } from './storageKeys';

export type AuthUser = {
  id: string;
  login: string;
  email: string;
  displayName: string;
  emailVerified: boolean;
  gender?: UserGender | null;
  metMira?: boolean;
  miraGoal?: string;
  createdAt: string;
};

export type AuthResult =
  | { ok: true; user: AuthUser }
  | { ok: false; error: string };

type ProfileExtra = {
  metMira?: boolean;
  miraGoal?: string;
  gender?: UserGender | null;
};

let profileCache: Record<string, ProfileExtra> = {};

function applyProfile(uid: string, data: ProfileExtra) {
  const prev = profileCache[uid] ?? {};
  const gender =
    resolveGender(data.gender, prev.gender, loadStoredGender(uid)) ?? null;
  const next: ProfileExtra = {
    metMira: data.metMira ?? prev.metMira,
    miraGoal: data.miraGoal ?? prev.miraGoal,
    gender,
  };
  profileCache[uid] = next;
  if (gender) storeGender(uid, gender);
  return next;
}

function mapUser(user: User): AuthUser {
  const extra = applyProfile(user.uid, profileCache[user.uid] ?? {});
  const gender = extra.gender ?? null;
  return {
    id: user.uid,
    login: user.email?.split('@')[0] ?? user.uid.slice(0, 8),
    email: user.email ?? '',
    displayName:
      user.displayName || user.email?.split('@')[0] || studentWord(gender),
    emailVerified: user.emailVerified,
    gender,
    metMira: extra.metMira,
    miraGoal: extra.miraGoal,
    createdAt: user.metadata.creationTime ?? new Date().toISOString(),
  };
}

function friendlyError(code: string): string {
  switch (code) {
    case 'auth/email-already-in-use':
      return 'Эта почта уже зарегистрирована';
    case 'auth/invalid-email':
      return 'Некорректный email';
    case 'auth/weak-password':
      return 'Пароль слишком простой (минимум 6 символов)';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Неверный email или пароль';
    case 'auth/too-many-requests':
      return 'Слишком много попыток. Подожди немного';
    case 'auth/network-request-failed':
      return 'Нет сети. Проверь интернет';
    default:
      return 'Не получилось. Попробуй ещё раз';
  }
}

export async function ensureFirebase(): Promise<boolean> {
  return initFirebase();
}

export function firebaseConfigured(): boolean {
  return isFirebaseReady();
}

export function subscribeAuth(cb: (user: AuthUser | null) => void): () => void {
  const auth = getFirebaseAuth();
  return onAuthStateChanged(auth, (fbUser) => {
    if (!fbUser) {
      setCurrentUserId(null);
      cb(null);
      return;
    }
    setCurrentUserId(fbUser.uid);
    // Show the app immediately from local profile — don't wait on Firestore.
    applyProfile(fbUser.uid, {});
    cb(mapUser(fbUser));

    void (async () => {
      try {
        const data = await syncDown(fbUser.uid);
        applyProfile(fbUser.uid, {
          metMira: data?.metMira,
          miraGoal: data?.miraGoal,
          gender: data?.gender,
        });
        cb(mapUser(fbUser));
        window.dispatchEvent(new Event('kodshag-cloud-synced'));
      } catch {
        /* keep local session */
      }
    })();
  });
}

export async function registerAccount(
  emailRaw: string,
  password: string,
  displayName?: string,
): Promise<AuthResult> {
  const email = emailRaw.trim().toLowerCase();
  if (!email.includes('@')) return { ok: false, error: 'Введи настоящий email' };
  if (password.length < 6) return { ok: false, error: 'Пароль минимум 6 символов' };

  try {
    const auth = getFirebaseAuth();
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    const name = (displayName?.trim() || email.split('@')[0]).slice(0, 40);
    await updateProfile(cred.user, { displayName: name });
    await sendEmailVerification(cred.user);
    setCurrentUserId(cred.user.uid);
    profileCache[cred.user.uid] = { metMira: false };
    await pushCloudUserData(cred.user.uid, {
      displayName: name,
      metMira: false,
    });
    return { ok: true, user: mapUser(cred.user) };
  } catch (e) {
    const code = (e as { code?: string }).code ?? '';
    return { ok: false, error: friendlyError(code) };
  }
}

export async function loginAccount(emailRaw: string, password: string): Promise<AuthResult> {
  const email = emailRaw.trim().toLowerCase();
  try {
    const auth = getFirebaseAuth();
    const cred = await signInWithEmailAndPassword(auth, email, password);
    await reload(cred.user);
    setCurrentUserId(cred.user.uid);
    if (cred.user.emailVerified) {
      applyProfile(cred.user.uid, {});
      try {
        const data = await syncDown(cred.user.uid);
        applyProfile(cred.user.uid, {
          metMira: data?.metMira,
          miraGoal: data?.miraGoal,
          gender: data?.gender,
        });
      } catch {
        /* local only */
      }
    }
    return { ok: true, user: mapUser(cred.user) };
  } catch (e) {
    const code = (e as { code?: string }).code ?? '';
    return { ok: false, error: friendlyError(code) };
  }
}

export async function logoutAccount() {
  setCurrentUserId(null);
  await signOut(getFirebaseAuth());
}

export async function resendVerificationEmail(): Promise<{ ok: true } | { ok: false; error: string }> {
  const user = getFirebaseAuth().currentUser;
  if (!user) return { ok: false, error: 'Нет сессии' };
  try {
    await sendEmailVerification(user);
    return { ok: true };
  } catch (e) {
    const code = (e as { code?: string }).code ?? '';
    return { ok: false, error: friendlyError(code) };
  }
}

export async function refreshEmailVerification(): Promise<AuthUser | null> {
  const user = getFirebaseAuth().currentUser;
  if (!user) return null;
  await reload(user);
  setCurrentUserId(user.uid);
  if (user.emailVerified) {
    await syncDown(user.uid);
  }
  return mapUser(user);
}

export function getSessionUser(): AuthUser | null {
  if (!isFirebaseReady()) return null;
  const user = getFirebaseAuth().currentUser;
  return user ? mapUser(user) : null;
}

export function updateDisplayName(displayName: string): AuthUser | null {
  const user = getFirebaseAuth().currentUser;
  if (!user) return null;
  const gender = profileCache[user.uid]?.gender;
  const name =
    displayName.trim().slice(0, 40) ||
    user.email?.split('@')[0] ||
    studentWord(gender);
  void updateProfile(user, { displayName: name });
  void pushCloudUserData(user.uid, { displayName: name });
  const mapped = mapUser(user);
  return { ...mapped, displayName: name };
}

export function updateGender(gender: UserGender): AuthUser | null {
  const user = getFirebaseAuth().currentUser;
  if (!user) return null;
  const existing = resolveGender(
    profileCache[user.uid]?.gender,
    loadStoredGender(user.uid),
  );
  // Gender is permanent once chosen.
  if (existing) return mapUser(user);
  storeGender(user.uid, gender);
  applyProfile(user.uid, { gender });
  void pushCloudUserData(user.uid, { gender }).catch(() => {
    /* offline — localStorage already has it */
  });
  return mapUser(user);
}

export function markMetMira(goal?: string): AuthUser | null {
  const user = getFirebaseAuth().currentUser;
  if (!user) return null;
  profileCache[user.uid] = {
    ...(profileCache[user.uid] ?? {}),
    metMira: true,
    miraGoal: goal,
  };
  void pushCloudUserData(user.uid, { metMira: true, miraGoal: goal });
  return mapUser(user);
}
