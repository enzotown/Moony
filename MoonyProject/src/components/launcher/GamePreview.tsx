import { Cloud, Download, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Game } from "@/lib/games";

export function GamePreview({ game, onPlay, compact = false }: { game: Game; onPlay: () => void; compact?: boolean }) {
  return <section aria-label={`${game.title} game preview`} className={`relative isolate flex items-center justify-center overflow-hidden rounded-lg bg-media-shade text-media-foreground ${compact ? "min-h-[380px]" : "min-h-[420px] md:aspect-video md:min-h-0"}`}>
    <img src={game.hero ?? game.cover} alt={`${game.title} official artwork`} width={1920} height={1088} className="absolute inset-0 -z-20 h-full w-full object-cover" />
    <div className="absolute inset-0 -z-10 bg-media-shade/55" />
    <div className="flex flex-col items-center px-5 pb-14 pt-12 text-center">
      <img src={game.icon ?? game.cover} alt="" width={80} height={80} className="mb-4 h-20 w-20 rounded-lg border border-media-foreground/20 object-cover shadow-lg" />
      <h1 className="text-3xl font-bold">{game.title}</h1>
      <p className="mt-2 text-sm text-media-foreground/80">{game.genre}</p>
      <Button size="lg" className="mt-6 h-12 min-w-48 rounded-full" onClick={onPlay}><Play className="fill-current" />Play now</Button>
    </div>
    <div className="absolute inset-x-4 bottom-5 flex flex-col items-center gap-2 text-center text-xs text-media-foreground/85">
      <span className="inline-flex items-center gap-1.5"><Cloud className="h-3.5 w-3.5" />Cloud preview · Streaming not connected</span>
      {game.id === "roblox" && <Button variant="link" size="sm" className="h-auto p-0 text-media-foreground" asChild><a href="https://www.roblox.com/download" target="_blank" rel="noopener noreferrer"><Download />Get official Roblox</a></Button>}
      {game.platform === "Roblox" && game.id !== "roblox" && <Button variant="link" size="sm" className="h-auto p-0 text-media-foreground" asChild><a href={game.officialUrl} target="_blank" rel="noopener noreferrer">Open on Roblox</a></Button>}
    </div>
  </section>;
}