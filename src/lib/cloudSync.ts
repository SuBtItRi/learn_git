import { doc, getDoc, setDoc } from 'firebase/firestore';
import { getDb, isFirebaseReady } from './firebase';
import type { UserGender } from './gender';
import type { MiraSession } from './miraSession';
import type { ReminderSettings } from './notifications';
import type { ProgressState } from './progress';
import {
  loadUserMira,
  loadUserProgress,
  loadUserReminders,
  saveUserMira,
  saveUserProgress,
  saveUserReminders,
} from './userData';

type CloudBundle = {
  progress: ProgressState;
  mira: MiraSession;
  reminders: ReminderSettings;
  displayName?: string;
  gender?: UserGender | null;
  metMira?: boolean;
  miraGoal?: string;
  updatedAt: string;
};

function userDoc(uid: string) {
  return doc(getDb(), 'users', uid);
}

export async function pullCloudUserData(uid: string): Promise<CloudBundle | null> {
  if (!isFirebaseReady()) return null;
  const snap = await getDoc(userDoc(uid));
  if (!snap.exists()) return null;
  return snap.data() as CloudBundle;
}

export async function pushCloudUserData(
  uid: string,
  partial: Partial<Omit<CloudBundle, 'updatedAt'>>,
): Promise<void> {
  if (!isFirebaseReady()) return;
  const current = (await pullCloudUserData(uid)) ?? {
    progress: loadUserProgress(uid),
    mira: loadUserMira(uid),
    reminders: loadUserReminders(uid),
    updatedAt: new Date().toISOString(),
  };
  const next: CloudBundle = {
    ...current,
    ...partial,
    progress: partial.progress ?? current.progress,
    mira: partial.mira ?? current.mira,
    reminders: partial.reminders ?? current.reminders,
    updatedAt: new Date().toISOString(),
  };
  await setDoc(userDoc(uid), next, { merge: true });
}

/** Hydrate local cache from cloud (or keep local if cloud empty). */
export async function syncDown(uid: string) {
  const cloud = await pullCloudUserData(uid);
  if (!cloud) {
    await pushCloudUserData(uid, {
      progress: loadUserProgress(uid),
      mira: loadUserMira(uid),
      reminders: loadUserReminders(uid),
    });
    return;
  }
  saveUserProgress(cloud.progress, uid);
  if (cloud.mira) saveUserMira(cloud.mira, uid);
  if (cloud.reminders) saveUserReminders(cloud.reminders, uid);
}

export async function syncProgressUp(uid: string, progress: ProgressState) {
  saveUserProgress(progress, uid);
  try {
    await pushCloudUserData(uid, { progress });
  } catch {
    // offline / rules — local still saved
  }
}

export async function syncMiraUp(uid: string, mira: MiraSession) {
  saveUserMira(mira, uid);
  try {
    await pushCloudUserData(uid, { mira });
  } catch {
    /* ignore */
  }
}

export async function syncRemindersUp(uid: string, reminders: ReminderSettings) {
  saveUserReminders(reminders, uid);
  try {
    await pushCloudUserData(uid, { reminders });
  } catch {
    /* ignore */
  }
}
