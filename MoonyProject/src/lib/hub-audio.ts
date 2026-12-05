import { useSyncExternalStore } from 'react';
let audio: AudioContext | undefined;
const subscribe = (fn: () => void) => {
  window.addEventListener('moony-sound-change', fn);
  window.addEventListener('storage', fn);
  return () => { window.removeEventListener('moony-sound-change', fn); window.removeEventListener('storage', fn); };
};
const enabled = () => { try { return localStorage.getItem('moony-sound') !== 'off'; } catch { return false; } };
export function useHubSound() {
  const sound = useSyncExternalStore(subscribe, enabled, () => true);
  return { sound, toggleSound: () => {
    try { localStorage.setItem('moony-sound', sound ? 'off' : 'on'); } catch { return; }
    window.dispatchEvent(new Event('moony-sound-change'));
  } };
}
/** An original, short retro-console arpeggio, started only by a player gesture. */
export async function launchSound() {
  if (!enabled()) return;
  try {
    audio ??= new AudioContext();
    await audio.resume();
    const ctx = audio;
    [440, 660, 880].forEach((frequency, i) => {
      const start = ctx.currentTime + i * 0.09;
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      oscillator.type = 'triangle'; oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.075, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.18);
      oscillator.connect(gain); gain.connect(ctx.destination);
      oscillator.start(start); oscillator.stop(start + 0.2);
    });
  } catch { /* Audio is optional if the browser or device blocks it. */ }
}