import { Link } from '@tanstack/react-router';
import type { BrowserGame } from '@/lib/browser-games';
import { Gamepad2, ExternalLink } from 'lucide-react';

export function GameTile({ game, large = false }: { game: BrowserGame; large?: boolean }) {
  return <Link to="/play/$gameId" params={{ gameId: game.id }} className={`group relative block motion-safe:animate-rise overflow-hidden rounded-lg border border-border bg-secondary transition duration-200 hover:-translate-y-1 hover:border-primary focus-visible:ring-2 focus-visible:ring-primary ${large ? 'aspect-[16/9] h-full' : 'aspect-[16/10]'}`}>
    {game.cover ? <img src={game.cover} alt={game.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110" />
      : <div className="grid h-full w-full place-items-center bg-gradient-to-br from-primary to-accent p-3 text-center font-display text-xl text-primary-foreground">{game.title}</div>}
    <span className={`absolute bottom-2 left-2 max-w-[calc(100%-1rem)] truncate rounded-full bg-media-shade/85 px-3 py-1 font-display tracking-wide text-media-foreground backdrop-blur transition group-hover:bg-primary ${large ? 'text-lg' : 'text-xs'}`}>{game.title}</span>
    {game.isNew && <span className="absolute right-2 top-2 rotate-6 rounded-md bg-media-foreground px-1.5 py-0.5 font-display text-[11px] uppercase text-media-shade">New</span>}
    {(game.controller || game.externalOnly) && <span className="absolute left-2 top-2 rounded-md bg-media-shade/85 p-1.5 text-media-foreground" title={game.controller ? 'Controller supported' : 'Opens on publisher site'}>{game.controller ? <Gamepad2 className="h-4 w-4" /> : <ExternalLink className="h-3 w-3" />}</span>}
  </Link>;
}
