import { useSuspenseQuery } from '@tanstack/react-query';
import { Link, useNavigate } from '@tanstack/react-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Gamepad2, Play, Search, Maximize } from 'lucide-react';
import { browserGamesQuery, gameCategories } from '@/lib/browser-games';
import { controllerGames } from '@/lib/hub-state';
import { useControls, type PadAction } from '@/lib/gamepad';
import { useTheme } from '@/lib/theme';
import { Button } from '@/components/ui/button';

export function ConsoleHome({ controllersOnly = false }: { controllersOnly?: boolean }) {
  const { data: all } = useSuspenseQuery(browserGamesQuery);
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(0);
  const [clock, setClock] = useState('');
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const source = controllersOnly ? controllerGames(all) : all;
  const games = source.filter(g => (category === 'All' || (category === 'Controller' ? g.controller : g.genre === category)) && g.title.toLowerCase().includes(search.toLowerCase()));
  const current = games[selected] ?? games[0];
  useEffect(() => { const tick = () => setClock(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })); tick(); const timer = setInterval(tick, 30000); return () => clearInterval(timer); }, []);
  useControls(useCallback((action: PadAction) => {
    if (action === 'a' || action === 'start') { if (current) navigate({ to: '/play/$gameId', params: { gameId: current.id } }); return; }
    const step = theme === 'portrait' ? 2 : 4;
    const delta = action === 'left' ? -1 : action === 'right' ? 1 : action === 'up' ? -step : action === 'down' ? step : 0;
    if (!delta) return;
    setSelected(previous => {
      const next = Math.max(0, Math.min(games.length - 1, previous + delta));
      links.current[next]?.focus({ preventScroll: true });
      links.current[next]?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
      return next;
    });
  }, [current, games.length, theme, navigate]));
  return <div className="console-home mx-auto w-full max-w-[1600px] px-4 pb-12 pt-5 sm:px-8">
    <div className="mb-5 flex flex-wrap items-center gap-3">
      <h1 className="font-display text-2xl">{controllersOnly ? 'Controller games' : 'Your next adventure'}</h1>
      <form className="relative ml-auto" onSubmit={e => e.preventDefault()}><Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><input className="h-10 w-48 rounded-md border border-border bg-secondary pl-9 pr-3 text-sm" aria-label="Search console games" placeholder="Search games" value={search} onChange={e => { setSearch(e.target.value); setSelected(0); }} /></form>
      <time className="text-sm font-bold text-muted-foreground">{clock}</time>
      <Button size="icon" variant="ghost" aria-label="Fullscreen console" title="Fullscreen console" onClick={() => { document.documentElement.requestFullscreen?.().catch(() => {}); }}><Maximize /></Button>
    </div>
    {current && <section className="console-feature relative mb-6 overflow-hidden rounded-lg bg-card" key={current.id}>
      {current.cover && <img src={current.cover} alt="" className="absolute inset-0 h-full w-full object-cover" />}
      <div className="relative flex h-full flex-col justify-end bg-gradient-to-r from-media-shade via-media-shade/75 to-transparent p-5 text-media-foreground sm:p-8">
        <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase text-azure">{current.genre}{current.controller && <Gamepad2 className="h-4 w-4" />}</p>
        <h2 className="max-w-xl break-words font-display text-4xl">{current.title}</h2>
        <p className="mt-2 max-w-lg text-sm opacity-85">{current.description}</p>
        <Button asChild className="mt-4 w-fit"><Link to="/play/$gameId" params={{ gameId: current.id }}><Play className="fill-current" />{current.externalOnly ? 'View game' : 'Play'}</Link></Button>
      </div>
    </section>}
    <div className="mb-5 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Game categories">{['All', 'Controller', ...gameCategories].map(c => <Button key={c} variant={category === c ? 'default' : 'secondary'} aria-pressed={category === c} onClick={() => { setCategory(c); setSelected(0); }}>{c}</Button>)}</div>
    <div className="console-game-grid">{games.map((g, index) => <Link key={g.id} ref={el => { links.current[index] = el; }} to="/play/$gameId" params={{ gameId: g.id }} onFocus={() => setSelected(index)} className={`console-game group relative overflow-hidden rounded-lg border-2 bg-card outline-none transition motion-safe:hover:-translate-y-1 ${current?.id === g.id ? 'border-primary ring-2 ring-primary/30' : 'border-border focus:border-primary'}`}>
      <div className="relative aspect-video overflow-hidden">{g.cover ? <img src={g.cover} alt="" loading="lazy" className="h-full w-full object-cover" /> : <div className="grid h-full place-items-center bg-secondary font-display text-3xl text-primary">{g.mini ? '✦' : g.title.slice(0, 2).toUpperCase()}</div>}{g.controller && <Gamepad2 className="absolute right-2 top-2 h-7 w-7 rounded-md bg-media-shade/85 p-1 text-media-foreground" />}</div>
      <div className="flex items-center gap-2 p-3"><span className="truncate text-sm font-bold">{g.title}</span><span className="ml-auto shrink-0 text-[10px] text-muted-foreground">{g.externalOnly ? 'Website' : g.genre}</span></div>
    </Link>)}</div>
    {!games.length && <p className="py-16 text-center text-muted-foreground">No games found.</p>}
  </div>;
}