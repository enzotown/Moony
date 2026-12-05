import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Apple, ArrowRight, Download, ExternalLink, Gamepad2, Play, Search } from 'lucide-react';
import { browserGames, recommendedGames } from '@/lib/games';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/launcher/Logo';

const categories = ['All games', 'Action', 'Adventure', 'Strategy', 'Simulation', 'Puzzle'] as const;

export function GameDiscovery({ desktop = false }: { desktop?: boolean }) {
  const [category, setCategory] = useState<string>('All games');
  const [query, setQuery] = useState('');
  const [featuredId, setFeaturedId] = useState('counter-strike-2');
  const featured = recommendedGames.find(game => game.id === featuredId) ?? recommendedGames[0];
  const filtered = recommendedGames.filter(game => {
    const matchesCategory = category === 'All games' || (category === 'Action' ? /Shooter|Battle/.test(game.genre) : game.genre.includes(category));
    return matchesCategory && `${game.title} ${game.genre}`.toLowerCase().includes(query.toLowerCase());
  });
  if (!featured) return null;

  return <>
    <section className="mx-auto max-w-[1440px] px-5 pb-6 pt-8 lg:px-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3"><Logo className="h-14 w-14" /><div><h1 className="text-3xl font-bold">Moony</h1><p className="mt-1 text-sm text-muted-foreground">Your games. Your next favorite.</p></div></div>
        <Button variant="outline" asChild><Link to={desktop ? '/downloads' : '/app'}><Gamepad2 />{desktop ? 'My games' : 'Preview launcher'}<ArrowRight /></Link></Button>
      </div>
      <div className="mb-6 border-l-2 border-primary bg-secondary/45 px-4 py-3"><p className="font-semibold">Launcher coming soon</p><p className="mt-1 text-sm leading-6 text-muted-foreground">We're working on the Moony launcher. We're building cloud gaming first, then the desktop launcher.</p></div>
      <div className="relative isolate min-h-[350px] overflow-hidden rounded-lg bg-media-shade text-media-foreground sm:min-h-[390px]">
        <img src={featured.hero ?? featured.cover} alt={`${featured.title} official artwork`} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-media-shade via-media-shade/65 to-media-shade/10" />
        <div className="relative flex min-h-[350px] flex-col justify-center px-6 py-10 sm:min-h-[390px] sm:px-10">
          <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase"><Gamepad2 className="h-4 w-4" />Editor's pick · Steam</p>
          <h2 className="max-w-lg text-4xl font-bold sm:text-5xl">{featured.title}</h2>
          <p className="mt-4 text-sm text-media-foreground/80">{featured.genre}</p>
          <div className="mt-7 flex flex-wrap gap-3"><Button size="lg" asChild><a href={`steam://run/${featured.steamAppId}`}><Play className="h-4 w-4 fill-current" />Open in Steam</a></Button><Button size="lg" variant="secondary" asChild><a href={featured.officialUrl} target="_blank" rel="noopener noreferrer">Game page <ExternalLink className="h-4 w-4" /></a></Button></div>
          <p className="mt-4 text-xs text-media-foreground/70">Requires Steam and the game in your library.</p>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-3">
        {recommendedGames.filter(game => game.steamAppId).slice(0, 3).map(game => <Button key={game.id} variant="outline" aria-pressed={featured.id === game.id} onClick={() => setFeaturedId(game.id)} className={`h-16 min-w-0 justify-start overflow-hidden px-2 sm:h-20 sm:px-3 ${featured.id === game.id ? 'border-primary bg-accent' : 'bg-card'}`}><img src={game.cover} alt="" className="h-12 w-9 shrink-0 rounded object-cover sm:h-14 sm:w-11" /><span className="min-w-0 text-left"><span className="block whitespace-normal text-xs font-semibold sm:text-sm">{game.title}</span><span className="mt-1 hidden text-xs text-muted-foreground sm:block">{game.genre}</span></span></Button>)}
      </div>
    </section>
    <section className="mx-auto max-w-[1440px] px-5 py-6 lg:px-10">
      <div className="mb-5"><h2 className="text-2xl font-bold">Play in your browser</h2><p className="mt-1 text-sm text-muted-foreground">No download. Click and play right here on Moony.</p></div>
      {browserGames.map(game => <Link key={game.id} to="/play/$gameId" params={{ gameId: game.id }} className="group relative block overflow-hidden rounded-lg bg-media-shade text-media-foreground"><img src={game.cover} alt={`${game.title} gameplay`} className="h-56 w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105 sm:h-72" /><div className="absolute inset-0 bg-gradient-to-t from-media-shade via-media-shade/30 to-transparent" /><div className="absolute bottom-0 left-0 flex w-full flex-wrap items-end justify-between gap-4 p-6"><div><p className="text-xs font-semibold uppercase">Made by Moony players · {game.genre}</p><h3 className="mt-1 text-3xl font-bold">{game.title}</h3></div><span className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-6 font-semibold text-primary-foreground"><Play className="h-4 w-4 fill-current" />Play now</span></div></Link>)}
    </section>
    <section className="mx-auto max-w-[1440px] px-5 py-6 lg:px-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4"><div><h2 className="text-2xl font-bold">Recommended for you</h2><p className="mt-1 text-sm text-muted-foreground">Big adventures. Competitive favorites. Something different.</p></div><form onSubmit={event => event.preventDefault()} className="relative w-full sm:w-64"><Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><input aria-label="Search recommended games" value={query} onChange={event => setQuery(event.target.value)} placeholder="Find your next game" className="h-10 w-full rounded-md border border-input bg-card pl-9 pr-3 text-sm outline-none focus:border-primary" /></form></div>
      <div className="mb-6 flex flex-wrap gap-2">{categories.map(item => <Button key={item} size="sm" variant={category === item ? 'default' : 'secondary'} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</Button>)}</div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-6">
        {filtered.filter(game => !game.embedUrl).map(game => <article key={game.id} className="group min-w-0"><a href={game.officialUrl} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-lg bg-secondary"><img src={game.cover} alt={`${game.title} official artwork`} width={600} height={900} loading="lazy" className="aspect-[2/3] w-full object-cover transition-transform duration-300 group-hover:scale-105" /></a><h3 className="mt-3 truncate text-sm font-semibold">{game.title}</h3><p className="mt-1 truncate text-xs text-muted-foreground">{game.genre}</p><Button variant="secondary" size="sm" className="mt-3 w-full text-xs" asChild><a href={game.steamAppId ? `steam://run/${game.steamAppId}` : game.officialUrl} target={game.steamAppId ? undefined : "_blank"} rel="noopener noreferrer"><Play className="h-3 w-3" />{game.steamAppId ? "Open Steam" : "Open Roblox"}</a></Button></article>)}
      </div>
      {!filtered.length && <p className="py-12 text-center text-muted-foreground">No games found.</p>}
    </section>
    <section id="get-moony" className="mt-8 scroll-mt-20 border-y border-border bg-secondary/45">
      <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 px-5 py-9 sm:flex-row sm:items-center lg:px-10"><div className="flex items-center gap-4"><Logo className="h-16 w-16 shrink-0" /><div><h2 className="text-xl font-bold">Moony launcher coming soon</h2><p className="mt-2 text-sm text-muted-foreground">We're working on it — cloud gaming comes first. Mac launcher download isn't available yet.</p></div></div><div className="flex flex-wrap gap-3"><Button disabled><Apple />Coming soon <Download /></Button><Button variant="outline" asChild><Link to="/app">Preview launcher <ArrowRight /></Link></Button></div></div>
    </section>
    <footer className="mx-auto max-w-[1440px] px-5 py-7 text-xs text-muted-foreground lg:px-10">© 2026 Moony · Independent launcher. Not affiliated with Valve or Roblox.</footer>
  </>;
}