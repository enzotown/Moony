import { useEffect, useState } from 'react';

export type PadAction = 'up' | 'down' | 'left' | 'right' | 'a' | 'b' | 'start';
type Listener = (a: PadAction) => void;
const listeners = new Set<Listener>();
let running = false;
const prev: Record<string, boolean> = {};

// Standard Gamepad mapping (Xbox, PlayStation, Razer Kishi and most phone controllers).
const BUTTONS: [number, PadAction][] = [[12, 'up'], [13, 'down'], [14, 'left'], [15, 'right'], [0, 'a'], [1, 'b'], [9, 'start']];

function poll() {
  if (!listeners.size) { running = false; return; }
  for (const pad of navigator.getGamepads?.() ?? []) {
    if (!pad) continue;
    const state: [string, boolean][] = BUTTONS.map(([i, act]) => [act, Boolean(pad.buttons[i]?.pressed)]);
    const [x = 0, y = 0] = pad.axes;
    state.push(['left', x < -0.5], ['right', x > 0.5], ['up', y < -0.5], ['down', y > 0.5]);
    const now: Record<string, boolean> = {};
    for (const [act, on] of state) now[act] = now[act] || on;
    for (const act of Object.keys(now)) {
      const key = `${pad.index}:${act}`;
      if (now[act] && !prev[key]) listeners.forEach(l => l(act as PadAction));
      prev[key] = Boolean(now[act]);
    }
  }
  requestAnimationFrame(poll);
}

const KEYS: Record<string, PadAction> = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', Space: 'a', Enter: 'start', Escape: 'b' };

/** Calls handler for keyboard and controller presses. */
export function useControls(handler: Listener, keyboard = true) {
  useEffect(() => {
    listeners.add(handler);
    if (!running) { running = true; requestAnimationFrame(poll); }
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && (e.target.closest('input, textarea, select') || e.target.isContentEditable)) return;
      const a = KEYS[e.code]; if (a && keyboard) { e.preventDefault(); handler(a); }
    };
    window.addEventListener('keydown', onKey);
    return () => { listeners.delete(handler); window.removeEventListener('keydown', onKey); };
  }, [handler, keyboard]);
}

export function useGamepads() {
  const [names, setNames] = useState<string[]>([]);
  useEffect(() => {
    const read = () => setNames((navigator.getGamepads?.() ?? []).filter((p): p is Gamepad => Boolean(p)).map(p => p.id));
    read();
    window.addEventListener('gamepadconnected', read); window.addEventListener('gamepaddisconnected', read);
    const t = setInterval(read, 1500);
    return () => { window.removeEventListener('gamepadconnected', read); window.removeEventListener('gamepaddisconnected', read); clearInterval(t); };
  }, []);
  return names;
}
