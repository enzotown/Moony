import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { z } from "zod";
import { recommendedGames as games, type GameStatus } from "@/lib/games";
import { useLauncher } from "@/lib/launcher-store";
import { GameCard, PageHeader } from "@/components/launcher/GameCard";

export const Route = createFileRoute("/library")({
  validateSearch: z.object({ q: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Game Library — Moony" },
      { name: "description", content: "Search and launch every installed and cloud game from one library." },
      { property: "og:title", content: "Game Library — Moony" },
      { property: "og:description", content: "All your games across every platform." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LibraryPage,
});

const filters: { key: "all" | GameStatus; label: string }[] = [
  { key: "all", label: "All" },
  { key: "cloud", label: "Roblox" },
  { key: "available", label: "Steam" },
];

function LibraryPage() {
  const { q = "" } = Route.useSearch();
  const navigate = useNavigate({ from: "/library" });
  const { statusOf } = useLauncher();
  const [filter, setFilter] = useState<"all" | GameStatus>("all");
  const term = q.toLowerCase();
  const list = games.filter(
    (g) =>
      (filter === "all" || statusOf(g) === filter) &&
      [g.title, g.genre, g.platform].some((s) => s.toLowerCase().includes(term)),
  );

  return (
    <>
      <PageHeader title="Recommended games" subtitle={`${games.length} games on Steam and Roblox`}>
        <div className="relative w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => navigate({ search: { q: e.target.value || undefined }, replace: true })}
            placeholder="Filter library…"
            className="h-10 w-full rounded-xl border border-input bg-secondary/60 pl-10 pr-3 text-sm outline-none focus:border-primary/60"
          />
        </div>
      </PageHeader>
      <div className="mt-6 flex gap-2">
        {filters.map((f) => (
          <Button variant="secondary"
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${filter === f.key ? "bg-foreground text-background" : "bg-secondary text-muted-foreground hover:text-foreground"}`}
          >
            {f.label}
          </Button>
        ))}
      </div>
      {list.length ? (
        <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {list.map((g) => <GameCard key={g.id} game={g} />)}
        </div>
      ) : (
        <div className="glass mt-10 rounded-2xl p-12 text-center text-sm text-muted-foreground">No games match “{q}”.</div>
      )}
    </>
  );
}
