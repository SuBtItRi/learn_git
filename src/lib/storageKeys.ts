let currentUid: string | null = null;

export function setCurrentUserId(uid: string | null) {
  currentUid = uid;
}

export function getCurrentUserId() {
  return currentUid;
}

export function userStorageKey(base: string, userId?: string | null): string {
  const id = userId ?? currentUid;
  if (!id) return base;
  return `kodshag-u-${id}-${base.replace(/^kodshag-/, '')}`;
}
