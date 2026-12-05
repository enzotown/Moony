const KEY = 'moony-recent';
export function getRecent(): string[] {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; }
}
export function addRecent(id: string) {
  try { localStorage.setItem(KEY, JSON.stringify([id, ...getRecent().filter(x => x !== id)].slice(0, 12))); } catch { /* ignore */ }
}
