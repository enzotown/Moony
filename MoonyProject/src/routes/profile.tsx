import { createFileRoute } from "@tanstack/react-router";
import { games } from "@/lib/games";
import { PageHeader } from "@/components/launcher/GameCard";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — Moony" },
      { name: "description", content: "Your gaming stats, playtime and most played games." },
      { property: "og:title", content: "Profile — Moony" },
      { property: "og:description", content: "Your gaming identity on Moony." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const top = [...games].sort((a, b) => b.hoursPlayed - a.hoursPlayed).slice(0, 5);
  const hours = games.reduce((a, g) => a + g.hoursPlayed, 0);
  const stats = [
    { label: "Games owned", value: games.length },
    { label: "Hours played", value: hours },
    { label: "Cloud sessions", value: 86 },
    { label: "Achievements", value: 312 },
  ];
  return (
    <>
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8">
        <div className="absolute inset-0 bg-accent-gradient opacity-15" />
        <div className="relative flex items-center gap-6">
          <div className="grid h-24 w-24 place-items-center rounded-2xl bg-accent-gradient font-display text-3xl font-bold shadow-glow">EN</div>
          <div>
            <PageHeader title="enzo" subtitle="Member since 2024 · Level 42" />
            <div className="mt-2 flex items-center gap-2 text-sm text-success"><span className="h-2 w-2 rounded-full bg-success" />Online</div>
          </div>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-5">
            <div className="font-display text-3xl font-bold">{s.value}</div>
            <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>
      <h2 className="mt-10 mb-4 text-lg font-semibold">Most played</h2>
      <div className="flex flex-col gap-2">
        {top.map((g) => (
          <div key={g.id} className="flex items-center gap-4 rounded-xl border border-border bg-card p-3">
            <img src={g.cover} alt={g.title} loading="lazy" width={768} height={1024} className="h-12 w-9 rounded-md object-cover" />
            <div className="flex-1 text-sm font-semibold">{g.title}</div>
            <div className="w-48 overflow-hidden rounded-full bg-secondary"><div className="h-1.5 bg-accent-gradient" style={{ width: `${(g.hoursPlayed / (top[0]?.hoursPlayed ?? 1)) * 100}%` }} /></div>
            <div className="w-16 text-right text-xs text-muted-foreground">{g.hoursPlayed} h</div>
          </div>
        ))}
      </div>
    </>
  );
}
