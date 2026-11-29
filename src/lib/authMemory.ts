const LAST_EMAIL_KEY = 'kodshag-last-email';
const HAS_ACCOUNT_KEY = 'kodshag-has-account';

export function rememberedEmail() {
  try {
    return localStorage.getItem(LAST_EMAIL_KEY) ?? '';
  } catch {
    return '';
  }
}

export function hadAccountBefore() {
  try {
    return localStorage.getItem(HAS_ACCOUNT_KEY) === '1' || Boolean(rememberedEmail());
  } catch {
    return false;
  }
}

export function rememberAuthEmail(email: string) {
  try {
    localStorage.setItem(LAST_EMAIL_KEY, email.trim().toLowerCase());
    localStorage.setItem(HAS_ACCOUNT_KEY, '1');
  } catch {
    /* ignore */
  }
}
