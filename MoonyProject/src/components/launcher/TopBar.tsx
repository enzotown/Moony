import { Link, useNavigate } from "@tanstack/react-router";
import { Bell, Cloud, Download, Gamepad2, Search, User } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Logo } from "./Logo";
import { useLauncher } from "@/lib/launcher-store";
import { Button } from "@/components/ui/button";

const nav = [
  { to: "/app", label: "Home" },
  { to: "/library", label: "Recommend" },
  { to: "/downloads", label: "My games" },
  { to: "/cloud", label: "Cloud gaming" },
] as const;

export function TopBar() {
  const navigate = useNavigate();
  const { downloads } = useLauncher();
  const [q, setQ] = useState("");
  return (
    <header className="z-40 h-[68px] shrink-0 border-b border-border bg-background/90">
      <div className="mx-auto flex h-full max-w-[1440px] items-center gap-6 px-5 lg:px-10">
        <Link to="/app" className="flex shrink-0 items-center gap-2.5" aria-label="Moony home">
          <Logo className="h-9 w-9" />
          <span className="font-display text-base font-bold text-primary">MOONY</span>
        </Link>
        <nav className="hidden h-full items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link key={item.to} to={item.to} activeOptions={{ exact: item.to === "/app" }} className="flex h-full items-center border-b-2 border-transparent px-3 text-sm font-semibold text-muted-foreground transition hover:text-foreground" activeProps={{ className: "border-primary text-foreground" }}>
              {item.label}
              {item.to === "/downloads" && downloads.length > 0 && <span className="ml-2 rounded-full bg-primary px-1.5 py-0.5 text-[9px] font-bold text-primary-foreground">{downloads.length}</span>}
            </Link>
          ))}
        </nav>
        <form className="relative ml-auto hidden w-full max-w-[260px] sm:block" onSubmit={(event) => { event.preventDefault(); navigate({ to: "/library", search: { q } }); }}>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(event) => setQ(event.target.value)} placeholder="Search games" className="h-9 w-full rounded-full border border-input bg-secondary/70 pl-9 pr-4 text-xs outline-none transition focus:border-primary" />
        </form>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" onClick={() => toast("No new notifications")} aria-label="Notifications"><Bell /></Button>
          <Button variant="ghost" size="icon" asChild><Link to="/downloads" aria-label="Downloads"><Download /></Link></Button>
          <Button variant="ghost" size="icon" asChild><Link to="/profile" aria-label="Profile"><User /></Link></Button>
        </div>
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-50 flex h-16 items-center justify-around border-t border-border bg-background/95 px-2 backdrop-blur md:hidden">
        <Link to="/app" className="flex flex-col items-center gap-1 text-[10px] text-muted-foreground" activeProps={{ className: "text-primary" }}><Gamepad2 className="h-5 w-5" />Home</Link>
        <Link to="/library" className="flex flex-col items-center gap-1 text-[10px] text-muted-foreground" activeProps={{ className: "text-primary" }}><Search className="h-5 w-5" />Games</Link>
        <Link to="/cloud" className="flex flex-col items-center gap-1 text-[10px] text-muted-foreground" activeProps={{ className: "text-primary" }}><Cloud className="h-5 w-5" />Cloud</Link>
        <Link to="/downloads" className="flex flex-col items-center gap-1 text-[10px] text-muted-foreground" activeProps={{ className: "text-primary" }}><Download className="h-5 w-5" />Downloads</Link>
      </nav>
    </header>
  );
}