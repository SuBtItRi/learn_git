import { initializeApp, type FirebaseApp } from 'firebase/app';
import {
  browserLocalPersistence,
  getAuth,
  setPersistence,
  type Auth,
} from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

export type FirebaseWebConfig = {
  apiKey: string;
  authDomain: string;
  projectId: string;
  appId: string;
  storageBucket?: string;
  messagingSenderId?: string;
};

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let initPromise: Promise<boolean> | null = null;

function fromEnv(): FirebaseWebConfig | null {
  const apiKey = import.meta.env.VITE_FIREBASE_API_KEY as string | undefined;
  const authDomain = import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined;
  const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined;
  const appId = import.meta.env.VITE_FIREBASE_APP_ID as string | undefined;
  if (!apiKey || !authDomain || !projectId || !appId) return null;
  return {
    apiKey,
    authDomain,
    projectId,
    appId,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET as string | undefined,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined,
  };
}

async function fromPublicFile(): Promise<FirebaseWebConfig | null> {
  try {
    const base = import.meta.env.BASE_URL || '/';
    const res = await fetch(`${base}firebase-config.json`, { cache: 'force-cache' });
    if (!res.ok) return null;
    const json = (await res.json()) as Partial<FirebaseWebConfig>;
    if (!json.apiKey || !json.authDomain || !json.projectId || !json.appId) return null;
    return json as FirebaseWebConfig;
  } catch {
    return null;
  }
}

export function isFirebaseReady() {
  return Boolean(app && auth && db);
}

export function getFirebaseAuth() {
  if (!auth) throw new Error('Firebase Auth ещё не готов');
  return auth;
}

export function getDb() {
  if (!db) throw new Error('Firestore ещё не готов');
  return db;
}

/** Initialize once. Returns false if config is missing. */
export function initFirebase(): Promise<boolean> {
  if (initPromise) return initPromise;
  initPromise = (async () => {
    const config = fromEnv() ?? (await fromPublicFile());
    if (!config) return false;
    app = initializeApp(config);
    auth = getAuth(app);
    // Keep session across tabs/reloads (default, but set explicitly for Safari/PWA).
    await setPersistence(auth, browserLocalPersistence).catch(() => undefined);
    db = getFirestore(app);
    return true;
  })();
  return initPromise;
}
