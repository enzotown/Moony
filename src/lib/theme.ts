import { useEffect, useSyncExternalStore } from 'react';
import { normalizeTheme } from './hub-state';

export const themes = [
  { id: 'moony', label: 'Moony', hint: 'Black and purple' },
  { id: 'landscape', label: 'Landscape', hint: 'Console · wide shelves' },
  { id: 'portrait', label: 'Portrait', hint: 'Console · vertical library' },
  { id: 'gx', label: 'Gamer GX', hint: 'Dark with neon red' },
  { id: 'retro', label: 'Retro Arcade', hint: 'Bright, bold and blocky' },
] as const;
export type ThemeId = (typeof themes)[number]['id'];

const subscribe = (callback: () => void) => {
  window.addEventListener('moony-theme-change', callback);
  window.addEventListener('storage', callback);
  return () => { window.removeEventListener('moony-theme-change', callback); window.removeEventListener('storage', callback); };
};
const snapshot = (): ThemeId => {
  try { return (normalizeTheme(localStorage.getItem('moony-theme')) ?? 'moony') as ThemeId; } catch { return 'moony'; }
};
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, snapshot, () => 'moony' as ThemeId);
  useEffect(() => { document.documentElement.dataset['theme'] = theme; }, [theme]);
  const setTheme = (t: ThemeId) => {
    try { localStorage.setItem('moony-theme', t); } catch { return; }
    document.documentElement.dataset['theme'] = t;
    window.dispatchEvent(new Event('moony-theme-change'));
  };
  return { theme, setTheme };
}
