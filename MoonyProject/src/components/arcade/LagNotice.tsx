import { useEffect, useRef, useState } from 'react';
import { WifiOff, Gauge } from 'lucide-react';

type Conn = { effectiveType?: string; downlink?: number; rtt?: number; addEventListener?: (e: string, f: () => void) => void; removeEventListener?: (e: string, f: () => void) => void };

/** Small popup that appears when the connection or frame rate drops, then fades away after a few seconds. */
export function LagNotice() {
  const [msg, setMsg] = useState<{ title: string; text: string; offline?: boolean } | null>(null);
  const last = useRef(0);
  useEffect(() => {
    const show = (m: NonNullable<typeof msg>) => {
      if (Date.now() - last.current < 20000) return;
      last.current = Date.now(); setMsg(m);
      setTimeout(() => setMsg(null), 4500);
    };
    const conn = (navigator as Navigator & { connection?: Conn }).connection;
    const checkConn = () => {
      if (!conn) return;
      if ((conn.rtt ?? 0) > 300 || (conn.downlink ?? 10) < 1.5 || ['slow-2g', '2g'].includes(conn.effectiveType ?? '')) show({ title: 'Slow internet', text: 'Your connection is weak — the game may lag.' });
    };
    const offline = () => { last.current = 0; show({ title: 'You are offline', text: 'Check your internet connection.', offline: true }); };
    checkConn();
    conn?.addEventListener?.('change', checkConn);
    window.addEventListener('offline', offline);
    let frames = 0, start = performance.now(), raf = 0, lowStreak = 0;
    const tick = (t: number) => {
      frames++;
      if (t - start >= 2000) {
        const fps = (frames * 1000) / (t - start);
        lowStreak = fps < 25 && document.visibilityState === 'visible' ? lowStreak + 1 : 0;
        if (lowStreak >= 2) show({ title: 'Game is lagging', text: `Running at about ${Math.round(fps)} FPS. Try closing other tabs.` });
        frames = 0; start = t;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); conn?.removeEventListener?.('change', checkConn); window.removeEventListener('offline', offline); };
  }, []);
  if (!msg) return null;
  const Icon = msg.offline ? WifiOff : Gauge;
  return <div role="status" className="pointer-events-none absolute right-3 top-3 z-10 flex animate-rise items-center gap-3 rounded-xl border border-primary/40 bg-media-shade/90 px-4 py-3 text-media-foreground shadow-glow backdrop-blur">
    <Icon className="h-5 w-5 text-primary" />
    <div><p className="text-sm font-bold">{msg.title}</p><p className="text-xs opacity-80">{msg.text}</p></div>
  </div>;
}
