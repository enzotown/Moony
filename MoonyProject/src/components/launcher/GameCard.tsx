import { Cloud, Download, HardDrive, MoreHorizontal, Play } from "lucide-react";
import { toast } from "sonner";
import { type Game, statusLabel } from "@/lib/games";
import { useLauncher } from "@/lib/launcher-store";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export function StatusPill({ status }: { status: Game["status"] }) {
  const Icon = status === "installed" ? HardDrive : status === "cloud" ? Cloud : Download;
  const color = status === "installed" ? "text-success" : status === "cloud" ? "text-azure" : "text-muted-foreground";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full bg-background/70 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur ${color}`}>
      <Icon className="h-3 w-3" />{statusLabel[status]}
    </span>
  );
}

export function GameCard({ game }: { game: Game }) {
  const { statusOf, install, startCloud, downloads } = useLauncher();
  const status = statusOf(game);
  const downloading = downloads.find((d) => d.gameId === game.id);
  return (
    <div className="group relative overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow">
      <div className="relative aspect-[3/4] overflow-hidden">
        <img src={game.cover} alt={game.title} loading="lazy" width={768} height={1024} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
        <div className="absolute left-3 top-3"><StatusPill status={status} /></div>
        {downloading && (
          <div className="absolute inset-x-3 bottom-3 h-1 overflow-hidden rounded-full bg-background/60">
            <div className="h-full bg-accent-gradient transition-all" style={{ width: `${downloading.progress}%` }} />
          </div>
        )}
      </div>
      <div className="p-3.5">
        <h3 className="truncate text-sm font-semibold">{game.title}</h3>
        <p className="text-xs text-muted-foreground">{game.genre} · {game.platform}</p>
        <div className="mt-3 flex items-center gap-2">
          <Button asChild className="h-9 min-w-0 flex-1 rounded-lg px-2 text-xs font-semibold">
            <a href={game.steamAppId ? `steam://run/${game.steamAppId}` : game.officialUrl} target={game.steamAppId ? undefined : "_blank"} rel="noopener noreferrer"><Play className="h-3.5 w-3.5" />{game.steamAppId ? "Open Steam" : "Open Roblox"}</a>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger className="grid h-9 w-9 place-items-center rounded-lg bg-secondary text-muted-foreground transition hover:bg-accent hover:text-foreground" aria-label="More options">
              <MoreHorizontal className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {game.cloudReady && <DropdownMenuItem onClick={() => startCloud(game)}>Cloud preview</DropdownMenuItem>}
              {status === "available" && <DropdownMenuItem onClick={() => install(game)}>Install with Steam</DropdownMenuItem>}
              <DropdownMenuItem onClick={() => toast(`${game.title} added to favorites`)}>Add to favorites</DropdownMenuItem>
              <DropdownMenuItem asChild><a href={game.officialUrl} target="_blank" rel="noopener noreferrer">Official game page</a></DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}

export function Section({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <div className="mb-4 flex items-end justify-between">
        <h2 className="text-lg font-semibold">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function PageHeader({ title, subtitle, children }: { title: string; subtitle?: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
