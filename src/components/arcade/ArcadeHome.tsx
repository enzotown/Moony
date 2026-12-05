import { useSuspenseQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import { ArrowRight, Code2, Gamepad2, History, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getRecent } from '@/lib/recent-games';
import { browserGamesQuery, gameCategories, type BrowserGame } from '@/lib/browser-games';
import { GameTile } from './GameTile';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/launcher/Logo';

const grid = 'grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6';

function Row({ title, q, games }: { title: string; q: string; games: BrowserGame[] }) {
  if (!games.length) return null;
  return <section>
    <div className="mb-3 flex items-end justify-between"><h2 className="font-display text-2xl tracking-wide">{title}</h2><Link to="/" search={{ q }} className="flex items-center gap-1 text-sm font-extrabold text-primary hover:underline">See all <ArrowRight className="h-4 w-4" /></Link></div>
    <div className={grid}>{games.slice(0, 6).map(g => <GameTile key={g.id} game={g} />)}</div>
  </section>;
}

export function ArcadeHome({ q }: { q?: string | undefined }) {
  const { data: games } = useSuspenseQuery(browserGamesQuery);
  const term = q?.toLowerCase();
  const filtered = !term || term === 'popular' ? games : term === 'new' ? games.filter(g => g.isNew) : games.filter(g => `${g.title} ${g.genre}`.toLowerCase().includes(term));
  const hero = games[0];
  const [recentIds, setRecentIds] = useState<string[]>([]);
  useEffect(() => setRecentIds(getRecent()), []);
  const recent = recentIds.map(id => games.find(g => g.id === id)).filter((g): g is BrowserGame => Boolean(g));
  return <div className="space-y-12 px-4 py-6 lg:px-8">
    {q ? <section><h1 className="mb-5 font-display text-4xl tracking-wide">{q === 'new' ? 'Fresh drops' : q === 'popular' ? 'Popular right now' : `“${q}”`}</h1>
      {filtered.length ? <div className={grid}>{filtered.map(g => <GameTile key={g.id} game={g} />)}</div> : <p className="py-16 text-center font-bold text-muted-foreground">Nothing here yet — be the first to publish one.</p>}
    </section> : <>
      {hero && <section className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Link to="/play/$gameId" params={{ gameId: hero.id }} className="group relative motion-safe:animate-rise overflow-hidden rounded-lg border border-border">
          <img src={hero.cover} alt={hero.title} className="aspect-[16/9] h-full w-full object-cover transition duration-500 group-hover:scale-105" />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-media-shade via-media-shade/30 to-transparent p-6 text-media-foreground">
            <span className="mb-2 w-fit -rotate-2 rounded-lg bg-primary px-2 py-0.5 font-display text-sm text-primary-foreground">Moony pick</span>
            <h1 className="font-display text-5xl tracking-wide">{hero.title}</h1>
            <p className="mt-1 max-w-md text-sm font-semibold opacity-85">{hero.description}</p>
            <span className="mt-4 flex w-fit items-center gap-2 rounded-xl bg-media-foreground px-5 py-2.5 font-extrabold text-media-shade transition group-hover:bg-primary group-hover:text-primary-foreground"><Play className="h-4 w-4 fill-current" />Play now</span>
          </div>
        </Link>
        <div className="grid grid-cols-2 gap-4">{games.slice(1, 5).map(g => <GameTile key={g.id} game={g} />)}</div>
      </section>}
      {recent.length > 0 && <section><h2 className="mb-3 flex items-center gap-2 font-display text-2xl tracking-wide"><History className="h-5 w-5 text-primary" />Continue playing</h2>
        <div className="flex gap-3 overflow-x-auto pb-2">{recent.map(g => <Link key={g.id} to="/play/$gameId" params={{ gameId: g.id }} title={g.title} className="group w-28 shrink-0 animate-rise">
          <div className="aspect-square overflow-hidden rounded-2xl border-2 border-border bg-secondary transition group-hover:-translate-y-1 group-hover:border-primary">{g.cover ? <img src={g.cover} alt={g.title} className="h-full w-full object-cover" /> : <div className="grid h-full place-items-center bg-gradient-to-br from-primary to-accent p-2 text-center font-display text-sm text-primary-foreground">{g.title}</div>}</div>
          <p className="mt-1 truncate text-xs font-bold">{g.title}</p></Link>)}</div>
      </section>}
      <section><h2 className="mb-3 font-display text-2xl tracking-wide">Pick your vibe</h2>
        <Link to="/controllers" className="mb-4 flex w-fit items-center gap-2 text-sm font-bold text-primary"><Gamepad2 className="h-5 w-5" />Controller games<ArrowRight className="h-4 w-4" /></Link>
        <div className="flex flex-wrap gap-2">{gameCategories.map((c, i) => <Link key={c} to="/" search={{ q: c }} className={`rounded-xl border-2 border-border bg-secondary px-4 py-2 font-extrabold transition hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-primary-foreground ${i % 2 ? 'rotate-1' : '-rotate-1'}`}>{c}</Link>)}</div>
      </section>
      {gameCategories.map(c => <Row key={c} title={c} q={c} games={games.filter(g => g.genre === c)} />)}
      <Row title="All games" q="popular" games={games.slice(5)} />
      <section className="flex flex-col items-start justify-between gap-4 rounded-3xl border-2 border-primary bg-primary/10 p-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4"><Logo className="h-16 w-16 -rotate-6" /><div><h2 className="font-display text-2xl tracking-wide">Made a game? Ship it on Moony.</h2><p className="mt-1 text-sm font-semibold text-muted-foreground">Submit your browser game, pass review, reach new players.</p></div></div>
        <Button asChild size="lg" className="rounded-xl font-extrabold"><Link to="/developers"><Code2 />Open developer portal</Link></Button>
      </section>
    </>}
    <footer className="pb-6 text-xs font-semibold text-muted-foreground">© 2026 Moony · Free browser games</footer>
  </div>;
}
