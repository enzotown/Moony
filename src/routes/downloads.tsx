import { createFileRoute, Link } from '@tanstack/react-router';
import { ExternalLink, Download, Gamepad2 } from 'lucide-react';
import { games } from '@/lib/games';
import { PageHeader } from '@/components/launcher/GameCard';
import { Button } from '@/components/ui/button';
export const Route = createFileRoute('/downloads')({
  head: () => ({ meta: [
    { title: 'Game downloads — Moony' }, { name: 'description', content: 'Install real games through Steam and get the official Roblox app.' },
    { property: 'og:title', content: 'Game downloads — Moony' }, { property: 'og:description', content: 'Hand off game downloads to official Steam and Roblox clients.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }), component: DownloadsPage,
});
function DownloadsPage() {
  return <><PageHeader title="Game downloads" subtitle="Downloads and progress are managed by the official game clients." />
    <div className="mt-8 flex flex-wrap gap-3"><Button variant="outline" asChild><a href="https://store.steampowered.com/about/" target="_blank" rel="noopener noreferrer"><ExternalLink />Get Steam</a></Button><Button variant="outline" asChild><a href="https://www.roblox.com/download" target="_blank" rel="noopener noreferrer"><Download />Get Roblox</a></Button><Button variant="ghost" asChild><Link to="/download"><Gamepad2 />Get Moony</Link></Button></div>
    <div className="mt-8 divide-y divide-border">{games.filter(game => game.steamAppId).map(game => <div key={game.id} className="flex items-center gap-4 py-4"><img src={game.cover} alt={game.title} width={60} height={80} className="h-20 w-14 rounded-md object-cover" /><div className="min-w-0 flex-1"><h2 className="text-sm font-semibold">{game.title}</h2><p className="mt-1 text-xs text-muted-foreground">Steam · {game.genre}</p></div><Button variant="secondary" asChild><a href={`steam://install/${game.steamAppId}`}><Download />Install<span className="hidden sm:inline">with Steam</span></a></Button></div>)}</div>
  </>;
}
