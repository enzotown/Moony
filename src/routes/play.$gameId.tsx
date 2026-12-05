import { useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useSession } from '@/components/dev/useSession';
import { libraryQuery, addToLibrary, removeBySource } from '@/lib/library';
import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Maximize, ThumbsDown, ThumbsUp, Bookmark, RotateCcw, ChevronDown, ChevronUp, ExternalLink, ArrowLeft, Gamepad2 } from 'lucide-react';
import { browserGamesQuery } from '@/lib/browser-games';
import { ArcadeShell } from '@/components/arcade/ArcadeShell';
import { GameTile } from '@/components/arcade/GameTile';
import { Logo } from '@/components/launcher/Logo';
import { Button } from '@/components/ui/button';
import { GameComments } from '@/components/arcade/GameComments';
import { addRecent } from '@/lib/recent-games';
import { LagNotice } from '@/components/arcade/LagNotice';
import { miniGames } from '@/components/mini/MiniGames';
import { launchSound } from '@/lib/hub-audio';
import { useControls, type PadAction } from '@/lib/gamepad';
import { isConsoleStyle } from '@/lib/hub-state';
import { useTheme } from '@/lib/theme';
import { SoundButton } from '@/components/arcade/SoundButton';

export const Route = createFileRoute('/play/$gameId')({
  loader: async ({ context, params }) => {
    const games = await context.queryClient.ensureQueryData(browserGamesQuery);
    const game = games.find(g => g.id === params.gameId);
    if (!game) throw notFound();
    return { title: game.title, description: game.description, cover: game.cover, externalOnly: Boolean(game.externalOnly) };
  },
  head: ({ loaderData }) => { const t = loaderData ? `${loaderData.title} — ${loaderData.externalOnly ? 'Discover on' : 'Play free on'} Moony` : 'Game unavailable — Moony'; const d = loaderData?.description || 'Play free browser games on Moony.'; return { meta: [
    { title: t }, { name: 'description', content: d }, { property: 'og:title', content: t }, { property: 'og:description', content: d },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
    ...(loaderData?.cover.startsWith('https://') ? [{ property: 'og:image', content: loaderData.cover }, { name: 'twitter:image', content: loaderData.cover }] : [])] }; },
  notFoundComponent: () => <ArcadeShell><div className="p-16 text-center">Game not found. <Link to="/" search={{}} className="text-primary">Back home</Link></div></ArcadeShell>,
  component: PlayPage,
});

function PlayPage() {
  const { gameId } = Route.useParams();
  const { data: games } = useSuspenseQuery(browserGamesQuery);
   const game = games.find(g => g.id === gameId);
  const frame = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [started, setStarted] = useState(false);
  const [launching, setLaunching] = useState(false);
  const launchTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const { theme } = useTheme();
  const [vote, setVote] = useState<'up' | 'down' | null>(null);
  const { session } = useSession();
  const { data: lib = [], refetch } = useQuery(libraryQuery(session?.user.id));
  const saved = lib.some(i => i.source_id === gameId);
  const toggleSave = async () => {
    if (!game) return;
    if (!session) { toast('Log in to save games to your library'); return; }
    try { saved ? await removeBySource(gameId) : await addToLibrary({ kind: 'game', source_id: gameId, title: game.title, url: game.embedUrl, icon_url: game.cover || null }); await refetch(); toast(saved ? 'Removed from My Library' : 'Added to My Library'); } catch { toast.error('Could not update your library'); }
  };
  const [reload, setReload] = useState(0);
  const [barHidden, setBarHidden] = useState(false);
  useEffect(() => { setLoading(true); setStarted(false); setLaunching(false); addRecent(gameId); const t = setTimeout(() => setLoading(false), 1800); return () => { clearTimeout(t); clearTimeout(launchTimer.current); }; }, [gameId]);
  const launch = useCallback(() => {
    if (!game || game.externalOnly || launching || loading) return;
    void launchSound();
    setLaunching(true);
    clearTimeout(launchTimer.current);
    launchTimer.current = setTimeout(() => { setLaunching(false); setStarted(true); }, 650);
  }, [game, launching, loading]);
  useControls(useCallback((action: PadAction) => { if (isConsoleStyle(theme) && !started && (action === 'a' || action === 'start')) launch(); }, [theme, started, launch]), false);
  if (!game) return <ArcadeShell><p className="p-8">Game unavailable.</p></ArcadeShell>;
  const next = games.filter(g => g.id !== gameId);
  return <ArcadeShell><div className="play-layout grid gap-5 p-4 lg:grid-cols-[1fr_300px] lg:p-6">
    <div className="min-w-0">
      {isConsoleStyle(theme) && <div className="mb-3 flex items-center gap-3"><Button asChild variant="ghost"><Link to="/" search={{}}><ArrowLeft />Back to games</Link></Button>{game.controller && <span className="ml-auto flex items-center gap-2 text-xs font-bold text-primary"><Gamepad2 className="h-4 w-4" />Controller supported</span>}</div>}
      <div ref={frame} className="game-frame overflow-hidden rounded-2xl bg-card">
        <div className="game-stage relative aspect-video w-full bg-media-shade">
          {started && game.mini && (() => { const G = miniGames[game.id]; return G ? <div className="absolute inset-0"><G /></div> : null; })()}
          {started && !game.mini && <iframe key={reload} src={game.embedUrl} title={game.title} allow="fullscreen; autoplay; gamepad; accelerometer; gyroscope" allowFullScreen sandbox="allow-scripts allow-same-origin allow-pointer-lock allow-forms allow-popups" className="absolute inset-0 h-full w-full border-0" />}
           {!started && !launching && <div className="absolute inset-0 grid place-items-center overflow-hidden text-media-foreground">
            {game.cover && <img src={game.cover} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-md" />}
            <div className="relative flex flex-col items-center gap-4 text-center">
              {game.cover ? <img src={game.cover} alt={game.title} className="h-28 w-28 animate-rise rounded-2xl object-cover shadow-glow" /> : <Logo className="h-28 w-28 animate-rise" />}
              <h1 className="text-3xl font-bold">{game.title}</h1>
              {loading ? <div className="flex flex-col items-center gap-3"><Logo className="h-10 w-10 motion-safe:animate-pulse" /><div className="h-1.5 w-48 overflow-hidden rounded-full bg-media-foreground/20"><div className="h-full w-full origin-left bg-primary motion-safe:animate-[grow_1.8s_ease-out]" /></div><p className="text-xs opacity-80">Moony is loading your game…</p></div>
                 : game.externalOnly ? <div className="flex flex-col items-center gap-2"><Button size="lg" className="min-h-12 h-auto max-w-[90%] whitespace-normal rounded-lg px-5 py-3 text-base" asChild><a href={game.embedUrl} target="_blank" rel="noopener noreferrer">{game.websiteLabel ?? `Play on ${new URL(game.embedUrl).hostname}`}<ExternalLink /></a></Button><p className="max-w-xs text-xs opacity-80">Opens on the publisher’s website, outside Moony.</p></div>
                 : <Button size="lg" className="h-12 rounded-lg px-10 text-base" onClick={launch}>Play now</Button>}
            </div>
          </div>}
           {launching && <div role="status" className="launch-overlay absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-background text-foreground"><Logo className="h-16 w-20" /><span className="font-display text-2xl">{game.title}</span><div className="h-1 w-36 overflow-hidden rounded-full bg-secondary"><div className="h-full origin-left bg-primary motion-safe:animate-[grow_.65s_ease-out]" /></div></div>}
          {started && !game.mini && <LagNotice />}
          {barHidden && <button type="button" onClick={() => setBarHidden(false)} aria-label="Show Moony bar" className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center opacity-0 hover:opacity-100 focus:opacity-100 gap-1.5 rounded-t-xl bg-primary px-4 py-1.5 text-xs font-bold text-primary-foreground shadow-glow transition hover:pb-2.5"><Logo className="h-5 w-5" />Moony<ChevronUp className="h-3 w-3" /></button>}
        </div>
        {!barHidden && <div className="flex animate-rise items-center gap-3 px-4 py-3">
          <Logo className="h-7 w-7" /><span className="truncate font-semibold">{game.title}</span>
          <div className="ml-auto flex items-center gap-1">
             <SoundButton />
            <Button variant={vote === 'up' ? 'default' : 'ghost'} size="icon" aria-label="Like" onClick={() => setVote(vote === 'up' ? null : 'up')}><ThumbsUp /></Button>
            <Button variant={vote === 'down' ? 'default' : 'ghost'} size="icon" aria-label="Dislike" onClick={() => setVote(vote === 'down' ? null : 'down')}><ThumbsDown /></Button>
            <Button variant={saved ? 'default' : 'ghost'} size="icon" aria-label="Save" onClick={toggleSave}><Bookmark /></Button>
             <Button variant="ghost" size="icon" aria-label="Restart" disabled={game.externalOnly || launching} onClick={() => { setReload(r => r + 1); setStarted(false); launch(); }}><RotateCcw /></Button>
             <Button variant="ghost" size="icon" aria-label="Fullscreen" onClick={() => { if (!started) launch(); frame.current?.requestFullscreen().catch(() => {}); }}><Maximize /></Button>
            <Button variant="ghost" size="icon" aria-label="Hide Moony bar" onClick={() => setBarHidden(true)}><ChevronDown /></Button>
          </div>
        </div>}
      </div>
      <div className="mt-6 rounded-xl bg-card p-6">
        <p className="text-xs text-muted-foreground">Games › {game.genre} › {game.title}</p>
        <h2 className="mt-2 text-2xl font-bold">{game.title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">By {game.developer}</p>
        {game.description && <p className="mt-4 max-w-2xl text-sm leading-6">{game.description}</p>}
      </div>
      <GameComments gameId={game.id} />
    </div>
     <aside className="play-next"><h2 className="mb-3 font-semibold">Play next</h2>{next.length ? <div className="grid grid-cols-2 gap-3">{next.slice(0, 12).map(g => <GameTile key={g.id} game={g} />)}</div> : <Link to="/developers" className="block rounded-xl border-2 border-dashed border-border p-6 text-center text-sm text-muted-foreground hover:border-primary">More games coming soon. Publish yours →</Link>}</aside>
  </div></ArcadeShell>;
}
