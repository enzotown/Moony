export type ConsoleStyle = 'landscape' | 'portrait';
export function isConsoleStyle(theme: string): theme is ConsoleStyle {
  return theme === 'landscape' || theme === 'portrait';
}
export function normalizeTheme(value: string | null) {
  if (value === 'console') return 'landscape';
  return ['moony', 'landscape', 'portrait', 'gx', 'retro'].includes(value ?? '') ? value : 'moony';
}
export function controllerGames<T extends { controller?: boolean; externalOnly?: boolean }>(games: T[]): T[] {
  return games.filter(game => game.controller === true && !game.externalOnly);
}