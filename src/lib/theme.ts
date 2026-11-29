export type AppTheme = 'light' | 'dark';

const KEY = 'kodshag-theme-v1';

export const THEME_OPTIONS: { id: AppTheme; label: string; hint: string }[] = [
  { id: 'light', label: 'Светлая', hint: 'Нежный розовый' },
  { id: 'dark', label: 'Тёмная', hint: 'Тёмно-розовый фон' },
];

export function parseTheme(value: unknown): AppTheme | null {
  if (value === 'light' || value === 'dark') return value;
  return null;
}

export function loadTheme(): AppTheme {
  try {
    return parseTheme(localStorage.getItem(KEY)) ?? 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme: AppTheme) {
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* ignore */
  }
}

export function applyTheme(theme: AppTheme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#3a1f2c' : '#C45C7A');
}
