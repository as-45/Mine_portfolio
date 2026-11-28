// two small functions. One decides which theme to start with; the other applies a theme and saves it
export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

// Which theme to start with: the saved choice, else the computer's setting
export function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // localStorage can be blocked; ignore and fall back
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// Put the theme on the page and remember it
export function applyTheme(theme: Theme): void {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // ignore
  }
}