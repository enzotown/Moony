import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Switch } from "@/components/ui/switch";
import { PageHeader } from "@/components/launcher/GameCard";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — Moony" },
      { name: "description", content: "Configure account, downloads, gaming, cloud and appearance preferences." },
      { property: "og:title", content: "Settings — Moony" },
      { property: "og:description", content: "Tune Moony to your setup." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SettingsPage,
});

type Row = { label: string; desc: string; type: "toggle"; on: boolean } | { label: string; desc: string; type: "select"; options: string[] };
const sections: Record<string, Row[]> = {
  General: [
    { label: "Launch on startup", desc: "Open Moony when your computer starts", type: "toggle", on: true },
    { label: "Minimize to tray", desc: "Keep running in the background when closed", type: "toggle", on: true },
    { label: "Language", desc: "Interface language", type: "select", options: ["English", "Deutsch", "Français", "Español"] },
  ],
  Account: [
    { label: "Two-factor authentication", desc: "Extra security at sign-in", type: "toggle", on: false },
    { label: "Profile visibility", desc: "Who can see your activity", type: "select", options: ["Friends", "Everyone", "Only me"] },
  ],
  Downloads: [
    { label: "Bandwidth limit", desc: "Cap download speed", type: "select", options: ["Unlimited", "50 MB/s", "20 MB/s", "5 MB/s"] },
    { label: "Auto-update games", desc: "Install updates automatically", type: "toggle", on: true },
    { label: "Pause while playing", desc: "Pause downloads during gameplay", type: "toggle", on: true },
  ],
  Gaming: [
    { label: "In-game overlay", desc: "Shift+Tab overlay with friends and chat", type: "toggle", on: true },
    { label: "FPS counter", desc: "Show frame rate in-game", type: "toggle", on: false },
  ],
  "Cloud Gaming": [
    { label: "Default quality", desc: "Preferred streaming resolution", type: "select", options: ["Auto", "1080p60", "1440p120", "4K60"] },
    { label: "Preferred region", desc: "Closest server is chosen automatically", type: "select", options: ["Auto", "Frankfurt", "Amsterdam", "Paris", "London"] },
    { label: "Low-latency mode", desc: "Reduce input lag at slight quality cost", type: "toggle", on: true },
  ],
  Appearance: [
    { label: "Accent", desc: "Highlight color", type: "select", options: ["Violet / Blue", "Blue", "Violet"] },
    { label: "Reduced motion", desc: "Minimize animations", type: "toggle", on: false },
  ],
  Notifications: [
    { label: "Download complete", desc: "Notify when a game is ready", type: "toggle", on: true },
    { label: "Friend activity", desc: "When friends come online", type: "toggle", on: false },
    { label: "Sounds", desc: "Play notification sounds", type: "toggle", on: true },
  ],
};

function SettingsPage() {
  const [tab, setTab] = useState("General");
  return (
    <>
      <PageHeader title="Settings" />
      <div className="mt-8 grid gap-8 md:grid-cols-[200px_1fr]">
        <nav className="flex flex-col gap-1">
          {Object.keys(sections).map((s) => (
            <button key={s} onClick={() => setTab(s)} className={`rounded-lg px-3 py-2 text-left text-sm font-medium transition ${tab === s ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"}`}>{s}</button>
          ))}
        </nav>
        <div key={tab} className="animate-in fade-in slide-in-from-bottom-1 rounded-2xl border border-border bg-card duration-300">
          <h2 className="border-b border-border px-6 py-4 font-semibold">{tab}</h2>
          {(sections[tab] ?? []).map((r) => (
            <div key={r.label} className="flex items-center justify-between gap-6 border-b border-border px-6 py-4 last:border-0">
              <div>
                <div className="text-sm font-medium">{r.label}</div>
                <div className="text-xs text-muted-foreground">{r.desc}</div>
              </div>
              {r.type === "toggle" ? (
                <Switch defaultChecked={r.on} onCheckedChange={(v) => toast(`${r.label} ${v ? "enabled" : "disabled"}`)} />
              ) : (
                <select onChange={(e) => toast(`${r.label}: ${e.target.value}`)} className="h-9 rounded-lg border border-input bg-secondary px-3 text-sm outline-none">
                  {r.options.map((o) => <option key={o}>{o}</option>)}
                </select>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
