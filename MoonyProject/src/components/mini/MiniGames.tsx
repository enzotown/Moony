import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { useControls, type PadAction } from '@/lib/gamepad';
import { Button } from '@/components/ui/button';

function Frame({ title, info, children, onReset }: { title: string; info: ReactNode; children: ReactNode; onReset: () => void }) {
  return <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-media-shade p-4 text-media-foreground">
    <div className="flex w-full max-w-md items-center justify-between font-display tracking-wide"><span>{title}</span><span className="text-primary">{info}</span></div>
    {children}
    <div className="flex items-center gap-3 text-xs opacity-70"><span>Arrows / WASD / controller · Space or A</span><Button size="sm" variant="secondary" onClick={onReset}>Restart</Button></div>
  </div>;
}

/* ---------- Moon Marks (tic-tac-toe) ---------- */
const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const winner = (b: string[]) => LINES.find(l => b[l[0]!] && l.every(i => b[i] === b[l[0]!])) ? b[LINES.find(l => b[l[0]!] && l.every(i => b[i] === b[l[0]!]))![0]!] : null;
function MoonMarks() {
  const [b, setB] = useState<string[]>(Array(9).fill(''));
  const [cur, setCur] = useState(4);
  const w = winner(b); const full = b.every(Boolean);
  const play = useCallback((i: number) => setB(prev => {
    if (prev[i] || winner(prev)) return prev;
    const n = [...prev]; n[i] = 'X';
    if (winner(n) || n.every(Boolean)) return n;
    const free = n.map((v, j) => v ? -1 : j).filter(j => j >= 0);
    const pick = (mark: string) => free.find(j => { const t = [...n]; t[j] = mark; return winner(t) === mark; });
    const j = pick('O') ?? pick('X') ?? (n[4] ? undefined : 4) ?? free[Math.floor(Math.random() * free.length)]!;
    n[j] = 'O'; return n;
  }), []);
  useControls(useCallback((a: PadAction) => {
    if (a === 'a') { setCur(c => { play(c); return c; }); return; }
    setCur(c => a === 'left' ? (c % 3 ? c - 1 : c) : a === 'right' ? (c % 3 < 2 ? c + 1 : c) : a === 'up' ? (c > 2 ? c - 3 : c) : a === 'down' ? (c < 6 ? c + 3 : c) : c);
  }, [play]));
  return <Frame title="Moon Marks" info={w ? (w === 'X' ? 'You win!' : 'Moony wins') : full ? 'Draw' : 'Your turn'} onReset={() => setB(Array(9).fill(''))}>
    <div className="grid grid-cols-3 gap-2">{b.map((v, i) => <button key={i} type="button" onClick={() => { setCur(i); play(i); }} className={`grid h-20 w-20 place-items-center rounded-xl bg-secondary font-display text-4xl transition ${cur === i ? 'ring-3 ring-primary' : ''} ${v === 'X' ? 'text-primary' : 'text-warning'}`}>{v === 'X' ? '☾' : v === 'O' ? '★' : ''}</button>)}</div>
  </Frame>;
}

/* ---------- Stack Drop (falling blocks) ---------- */
const W = 10, H = 20;
const SHAPES = [[[1,1,1,1]],[[1,1],[1,1]],[[0,1,0],[1,1,1]],[[1,0,0],[1,1,1]],[[0,0,1],[1,1,1]],[[1,1,0],[0,1,1]],[[0,1,1],[1,1,0]]];
const COLORS = ['bg-primary','bg-warning','bg-success','bg-azure','bg-violet','bg-destructive','bg-accent'];
type Piece = { s: number[][]; c: number; x: number; y: number };
const newPiece = (): Piece => { const c = Math.floor(Math.random() * SHAPES.length); return { s: SHAPES[c]!, c, x: 3, y: 0 }; };
const rotate = (s: number[][]) => s[0]!.map((_, i) => s.map(r => r[i]!).reverse());
function StackDrop() {
  const [grid, setGrid] = useState<number[][]>(() => Array.from({ length: H }, () => Array(W).fill(-1)));
  const [p, setP] = useState<Piece>(newPiece);
  const [score, setScore] = useState(0);
  const [over, setOver] = useState(false);
  const fits = (g: number[][], q: Piece) => q.s.every((r, dy) => r.every((v, dx) => !v || (q.x + dx >= 0 && q.x + dx < W && q.y + dy < H && (g[q.y + dy]?.[q.x + dx] ?? -1) === -1)));
  const st = useRef({ grid, p, over }); st.current = { grid, p, over };
  const drop = useCallback(() => {
    const { grid: g, p: q, over: o } = st.current; if (o) return;
    const n = { ...q, y: q.y + 1 };
    if (fits(g, n)) { setP(n); return; }
    const ng = g.map(r => [...r]); q.s.forEach((r, dy) => r.forEach((v, dx) => { if (v && ng[q.y + dy]) ng[q.y + dy]![q.x + dx] = q.c; }));
    const kept = ng.filter(r => r.some(v => v === -1)); const cleared = H - kept.length;
    const fg = [...Array.from({ length: cleared }, () => Array(W).fill(-1)), ...kept];
    setScore(s => s + [0, 100, 300, 500, 800][cleared]!); setGrid(fg);
    const np = newPiece(); if (!fits(fg, np)) setOver(true); setP(np);
  }, []);
  useEffect(() => { const t = setInterval(drop, Math.max(120, 600 - Math.floor(score / 500) * 60)); return () => clearInterval(t); }, [drop, score]);
  useControls(useCallback((a: PadAction) => {
    const { grid: g, p: q } = st.current;
    const n = a === 'left' ? { ...q, x: q.x - 1 } : a === 'right' ? { ...q, x: q.x + 1 } : a === 'up' || a === 'a' ? { ...q, s: rotate(q.s) } : null;
    if (a === 'down') drop(); else if (n && fits(g, n)) setP(n);
  }, [drop]));
  const view = grid.map(r => [...r]); p.s.forEach((r, dy) => r.forEach((v, dx) => { if (v && view[p.y + dy]) view[p.y + dy]![p.x + dx] = p.c; }));
  return <Frame title="Stack Drop" info={over ? `Game over · ${score}` : score} onReset={() => { setGrid(Array.from({ length: H }, () => Array(W).fill(-1))); setP(newPiece()); setScore(0); setOver(false); }}>
    <div className="grid gap-px rounded-lg border-2 border-primary bg-secondary p-1" style={{ gridTemplateColumns: `repeat(${W}, 1fr)` }}>{view.flat().map((v, i) => <div key={i} className={`h-[min(3.2vh,18px)] w-[min(3.2vh,18px)] rounded-[3px] ${v === -1 ? 'bg-background/60' : COLORS[v]}`} />)}</div>
  </Frame>;
}

/* ---------- Chomp Run (maze muncher) ---------- */
const MAZE = ['###############','#.....#.....o.#','#.##..#..##.#.#','#o#.......#...#','#.#.##.##.#.#.#','#...#.....#.#.#','###.#.###...#.#','#.......#.#...#','#.##.##...#.#.#','#..#....#...#o#','##.#.##.#.#.#.#','#o.....P......#','###############'];
type V = { x: number; y: number };
const DIRS: Record<string, V> = { up: { x: 0, y: -1 }, down: { x: 0, y: 1 }, left: { x: -1, y: 0 }, right: { x: 1, y: 0 } };
function ChompRun() {
  const start = () => { const dots = new Set<string>(); let pl: V = { x: 1, y: 1 }; MAZE.forEach((r, y) => [...r].forEach((c, x) => { if (c === '.' || c === 'o') dots.add(`${x},${y}`); if (c === 'P') pl = { x, y }; })); return { dots, pl, dir: 'left', want: 'left', ghosts: [{ x: 1, y: 1 }, { x: 13, y: 1 }], score: 0, over: '', tick: 0 }; };
  const [s, setS] = useState(start);
  const wall = (v: V) => MAZE[v.y]?.[v.x] === '#';
  useControls(useCallback((a: PadAction) => { if (DIRS[a]) setS(o => ({ ...o, want: a })); }, []));
  useEffect(() => { const t = setInterval(() => setS(o => {
    if (o.over) return o;
    const step = (v: V, d: string) => ({ x: v.x + DIRS[d]!.x, y: v.y + DIRS[d]!.y });
    const dir = !wall(step(o.pl, o.want)) ? o.want : o.dir;
    const pl = wall(step(o.pl, dir)) ? o.pl : step(o.pl, dir);
    const dots = new Set(o.dots); let score = o.score; if (dots.delete(`${pl.x},${pl.y}`)) score += 10;
    const ghosts = o.tick % 2 ? o.ghosts : o.ghosts.map(g => { const opts = Object.keys(DIRS).map(d => step(g, d)).filter(v => !wall(v)); opts.sort((a, b) => (Math.abs(a.x - pl.x) + Math.abs(a.y - pl.y)) - (Math.abs(b.x - pl.x) + Math.abs(b.y - pl.y))); return Math.random() < 0.7 ? opts[0]! : opts[Math.floor(Math.random() * opts.length)]!; });
    const hit = ghosts.some(g => g.x === pl.x && g.y === pl.y);
    return { ...o, pl, dir, dots, score, ghosts, tick: o.tick + 1, over: hit ? 'Caught!' : dots.size ? '' : 'Cleared!' };
  }), 180); return () => clearInterval(t); }, []);
  return <Frame title="Chomp Run" info={s.over ? `${s.over} ${s.score}` : s.score} onReset={() => setS(start())}>
    <div className="grid rounded-lg bg-background p-1" style={{ gridTemplateColumns: `repeat(${MAZE[0]!.length}, 1fr)` }}>
      {MAZE.flatMap((r, y) => [...r].map((c, x) => { const g = s.ghosts.findIndex(q => q.x === x && q.y === y); const k = `${x},${y}`;
        return <div key={k} className={`grid h-[min(4.5vh,24px)] w-[min(4.5vh,24px)] place-items-center ${c === '#' ? 'rounded-sm bg-primary/70' : ''}`}>
          {s.pl.x === x && s.pl.y === y ? <span className="h-4/5 w-4/5 rounded-full bg-warning" /> : g >= 0 ? <span className={`h-4/5 w-4/5 rounded-t-full ${g ? 'bg-azure' : 'bg-destructive'}`} /> : s.dots.has(k) ? <span className={`rounded-full bg-media-foreground ${MAZE[y]![x] === 'o' ? 'h-2.5 w-2.5' : 'h-1 w-1'}`} /> : null}
        </div>; }))}
    </div>
  </Frame>;
}

/* ---------- Neon Noodle (snake) ---------- */
function NeonNoodle() {
  const N = 18;
  const start = () => ({ body: [{ x: 8, y: 9 }, { x: 7, y: 9 }], dir: 'right', food: { x: 13, y: 9 }, over: false });
  const [s, setS] = useState(start);
  useControls(useCallback((a: PadAction) => { if (DIRS[a]) setS(o => { const d = DIRS[a]!, c = DIRS[o.dir]!; return d.x === -c.x && d.y === -c.y ? o : { ...o, dir: a }; }); }, []));
  useEffect(() => { const t = setInterval(() => setS(o => {
    if (o.over) return o;
    const h = { x: o.body[0]!.x + DIRS[o.dir]!.x, y: o.body[0]!.y + DIRS[o.dir]!.y };
    if (h.x < 0 || h.y < 0 || h.x >= N || h.y >= N || o.body.some(b => b.x === h.x && b.y === h.y)) return { ...o, over: true };
    const ate = h.x === o.food.x && h.y === o.food.y;
    const body = [h, ...o.body]; if (!ate) body.pop();
    return { ...o, body, food: ate ? { x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N) } : o.food };
  }), 120); return () => clearInterval(t); }, []);
  return <Frame title="Neon Noodle" info={s.over ? `Game over · ${s.body.length - 2}` : s.body.length - 2} onReset={() => setS(start())}>
    <div className="grid rounded-lg border-2 border-primary bg-background" style={{ gridTemplateColumns: `repeat(${N}, 1fr)` }}>
      {Array.from({ length: N * N }, (_, i) => { const x = i % N, y = Math.floor(i / N); const on = s.body.some(b => b.x === x && b.y === y);
        return <div key={i} className={`h-[min(3.6vh,20px)] w-[min(3.6vh,20px)] ${on ? 'rounded-sm bg-primary shadow-glow' : s.food.x === x && s.food.y === y ? 'rounded-full bg-warning' : ''}`} />; })}
    </div>
  </Frame>;
}

/* ---------- Paddle Duel (pong) ---------- */
function PaddleDuel() {
  const start = () => ({ bx: 50, by: 50, vx: 1.2, vy: 0.8, me: 40, ai: 40, score: [0, 0] as [number, number], move: 0 });
  const [s, setS] = useState(start);
  useControls(useCallback((a: PadAction) => { if (a === 'up') setS(o => ({ ...o, me: Math.max(0, o.me - 8) })); if (a === 'down') setS(o => ({ ...o, me: Math.min(80, o.me + 8) })); }, []));
  useEffect(() => { const t = setInterval(() => setS(o => {
    let { bx, by, vx, vy } = o; const score: [number, number] = [...o.score];
    bx += vx; by += vy; if (by < 0 || by > 98) vy = -vy;
    const ai = Math.max(0, Math.min(80, o.ai + Math.sign(by - (o.ai + 10)) * 0.9));
    if (bx < 4 && by > o.me && by < o.me + 20) { vx = Math.abs(vx) * 1.05; vy += (by - o.me - 10) / 15; }
    if (bx > 94 && by > ai && by < ai + 20) vx = -Math.abs(vx) * 1.05;
    if (bx < 0 || bx > 98) { score[bx < 0 ? 1 : 0]++; return { ...start(), me: o.me, ai, score, vx: bx < 0 ? 1.2 : -1.2 }; }
    return { ...o, bx, by, vx, vy, ai, score };
  }), 16); return () => clearInterval(t); }, []);
  return <Frame title="Paddle Duel" info={`${s.score[0]} : ${s.score[1]}`} onReset={() => setS(start())}>
    <div className="relative aspect-[4/3] w-full max-w-md rounded-lg border-2 border-primary bg-background" onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); const me = Math.max(0, Math.min(80, ((e.clientY - r.top) / r.height) * 100 - 10)); setS(o => ({ ...o, me })); }}>
      <div className="absolute left-1/2 top-0 h-full w-px bg-border" />
      <div className="absolute left-[2%] w-[2%] rounded bg-primary" style={{ top: `${s.me}%`, height: '20%' }} />
      <div className="absolute right-[2%] w-[2%] rounded bg-warning" style={{ top: `${s.ai}%`, height: '20%' }} />
      <div className="absolute h-[3%] w-[2.25%] rounded-full bg-media-foreground" style={{ left: `${s.bx}%`, top: `${s.by}%` }} />
    </div>
  </Frame>;
}

export const miniGames: Record<string, () => ReactNode> = { 'moon-marks': MoonMarks, 'stack-drop': StackDrop, 'chomp-run': ChompRun, 'neon-noodle': NeonNoodle, 'paddle-duel': PaddleDuel };
