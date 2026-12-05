import { createFileRoute } from "@tanstack/react-router";
import { Activity, Cloud, Cpu, Gauge, MonitorPlay, Search, Server, Wifi } from "lucide-react";
import { useMemo, useState } from "react";
import { games } from "@/lib/games";
import { useLauncher } from "@/lib/launcher-store";
import { GameCard, PageHeader } from "@/components/launcher/GameCard";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/cloud")({
  head: () => ({ meta: [
    { title: "Cloud Gaming — Moony" },
    { name: "description", content: "Browse cloud-ready games and configure a nearby streaming rig." },
    { property: "og:title", content: "Cloud Gaming — Moony" },
    { property: "og:description", content: "No giant downloads. Choose a game and start a cloud session." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ]}),
  component: CloudPage,
});

const servers = [
  { name: "Frankfurt", ping: 18, load: 42 }, { name: "Amsterdam", ping: 24, load: 67 },
  { name: "Paris", ping: 29, load: 31 }, { name: "London", ping: 34, load: 80 },
];
const qualities = ["720p60", "1080p60", "1440p120", "4K60"];
const categories = ["All", "Adventure", "Action", "Racing", "Strategy"];

function CloudPage() {
  const { startCloud } = useLauncher();
  const [server, setServer] = useState("Frankfurt");
  const [quality, setQuality] = useState("1080p60");
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const selectedServer = servers.find((item) => item.name === server) ?? { name: "Frankfurt", ping: 18, load: 42 };
  const cloud = useMemo(() => games.filter((game) => game.cloudReady && game.title.toLowerCase().includes(query.toLowerCase()) && (category === "All" || game.genre.includes(category))), [category, query]);
  const stats = [
    { icon: Wifi, label: "Demo latency", value: `${selectedServer.ping} ms` }, { icon: Gauge, label: "Demo bandwidth", value: "240 Mbps" },
    { icon: MonitorPlay, label: "Quality", value: quality }, { icon: Cpu, label: "Rig", value: "RTX class" },
  ];
  return <>
    <PageHeader title="Cloud gaming" subtitle="Cloud previews · Live streaming is not connected.">
      <div className="relative w-full sm:w-72"><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search cloud games…" className="h-10 w-full rounded-md border border-input bg-secondary pl-10 pr-3 text-sm outline-none focus:border-primary" /></div>
    </PageHeader>
    <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_340px]">
      <div className="relative overflow-hidden rounded-lg border border-border bg-card p-6 md:p-8">
        <div className="relative"><div className="flex items-center gap-2 text-sm text-success"><span className="h-2 w-2 animate-pulse rounded-full bg-success" />Demonstration · Not connected</div><h2 className="mt-3 text-3xl font-bold">Preview your cloud session</h2><p className="mt-1 text-sm text-muted-foreground">{server} · {quality} · Preview session</p><div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-4">{stats.map(({ icon: Icon, label, value }) => <div key={label} className="bg-background p-4"><Icon className="h-4 w-4 text-primary" /><div className="mt-3 text-sm font-semibold">{value}</div><div className="text-[11px] text-muted-foreground">{label}</div></div>)}</div><Button size="lg" onClick={() => startCloud()} className="mt-7"><Cloud />Try cloud preview</Button></div>
      </div>
      <div className="rounded-lg border border-border bg-card p-5"><h3 className="flex items-center gap-2 text-sm font-semibold"><Server className="h-4 w-4" />Edge server</h3><div className="mt-3 grid gap-2">{servers.map((item) => <Button key={item.name} variant={server === item.name ? "default" : "outline"} onClick={() => setServer(item.name)} className="justify-between"><span>{item.name}</span><span className="flex items-center gap-2 text-xs opacity-70"><Activity className="h-3 w-3" />{item.ping} ms</span></Button>)}</div><h3 className="mt-6 text-sm font-semibold">Stream quality</h3><div className="mt-3 grid grid-cols-2 gap-2">{qualities.map((item) => <Button key={item} size="sm" variant={quality === item ? "default" : "secondary"} onClick={() => setQuality(item)}>{item}</Button>)}</div></div>
    </div>
    <div className="mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><h2 className="text-xl font-semibold">Cloud catalog</h2><p className="mt-1 text-xs text-muted-foreground">Demonstration catalog · These games are not available for live streaming here.</p></div><div className="flex flex-wrap gap-2">{categories.map((item) => <Button key={item} size="sm" variant={category === item ? "default" : "secondary"} onClick={() => setCategory(item)}>{item}</Button>)}</div></div>
    {cloud.length ? <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">{cloud.map((game) => <GameCard key={game.id} game={game} />)}</div> : <div className="mt-5 rounded-lg border border-border p-10 text-center text-sm text-muted-foreground">No cloud games match this filter.</div>}
  </>;
}