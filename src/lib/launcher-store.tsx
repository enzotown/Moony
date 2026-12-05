import { useContext, useEffect, useState, type ReactNode } from 'react';
import { games, type Game } from './games';
import { CloudSession, type PreviewSession } from '@/components/launcher/CloudSession';
import { LauncherCtx, type LauncherContextValue } from './launcher-context';
export type { Download } from './launcher-context';

export function LauncherProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<PreviewSession | null>(null);
  useEffect(() => {
    if (!session || session.phase === 'preview' || session.phase === 'unavailable') return;
    const timer = setInterval(() => setSession(current => {
      if (!current || current.phase === 'preview' || current.phase === 'unavailable') return current;
      const elapsed = current.elapsed + 1;
      return { ...current, elapsed, phase: elapsed >= 15 ? 'unavailable' : elapsed >= 12 ? 'connecting' : 'waiting' };
    }), 1000);
    return () => clearInterval(timer);
  }, [session?.phase]);
  const openPreview = (game?: Game) => {
    const selected = game ?? games[0];
    if (selected) setSession({ game: selected, phase: 'preview', elapsed: 0 });
  };
  const value: LauncherContextValue = {
    downloads: [], statusOf: g => g.status,
    play: g => {
      if (g.steamAppId) window.location.assign(`steam://run/${g.steamAppId}`);
      else window.open(g.officialUrl, '_blank', 'noopener,noreferrer');
    },
    install: g => {
      if (g.steamAppId) window.location.assign(`steam://install/${g.steamAppId}`);
      else window.open('https://www.roblox.com/download', '_blank', 'noopener,noreferrer');
    },
    togglePause: () => {}, cancel: () => {}, startCloud: openPreview,
  };
  return <LauncherCtx.Provider value={value}>{children}<CloudSession session={session} onClose={() => setSession(null)} onJoin={() => setSession(current => current ? { ...current, phase: 'waiting', elapsed: 0 } : null)} /></LauncherCtx.Provider>;
}
export function useLauncher() {
  const context = useContext(LauncherCtx);
  if (!context) throw new Error('useLauncher outside provider');
  return context;
}
