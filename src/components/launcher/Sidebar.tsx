import { Link } from "@tanstack/react-router";
import { Cloud, Download, Home, Library, Settings, User } from "lucide-react";
import { Logo } from "./Logo";
import { useLauncher } from "@/lib/launcher-store";

const nav = [
  { to: "/app", label: "Home", icon: Home },
  { to: "/library", label: "Library", icon: Library },
  { to: "/cloud", label: "Cloud Gaming", icon: Cloud },
  { to: "/downloads", label: "Downloads", icon: Download },
] as const;

export function Sidebar() {
  const { downloads } = useLauncher();
  const item = "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:bg-sidebar-accent hover:text-foreground";
  const active = { className: "bg-sidebar-accent text-foreground shadow-[inset_2px_0_0_var(--primary)]" };
  return (
    <aside className="flex w-60 shrink-0 flex-col border-r border-sidebar-border bg-sidebar p-4">
      <Link to="/app" className="mb-8 flex items-center gap-3 px-2">
        <Logo />
        <div className="leading-tight">
          <div className="font-display text-sm font-bold tracking-[0.2em]">MOONY</div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Cloud Gaming</div>
        </div>
      </Link>
      <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground/70">Menu</p>
      <nav className="flex flex-col gap-1">
        {nav.map(({ to, label, icon: Icon }) => (
          <Link key={to} to={to} className={item} activeProps={active} activeOptions={{ exact: to === "/app" }}>
            <Icon className="h-4 w-4" />
            <span className="flex-1">{label}</span>
            {to === "/downloads" && downloads.length > 0 && (
              <span className="rounded-full bg-primary/20 px-2 py-0.5 text-[10px] font-bold text-primary">{downloads.length}</span>
            )}
          </Link>
        ))}
      </nav>
      <div className="mt-auto flex flex-col gap-1">
        <Link to="/profile" className={item} activeProps={active}><User className="h-4 w-4" />Profile</Link>
        <Link to="/settings" className={item} activeProps={active}><Settings className="h-4 w-4" />Settings</Link>
        <div className="glass mt-3 rounded-xl p-3">
          <div className="flex items-center gap-2 text-xs"><span className="h-2 w-2 animate-pulse rounded-full bg-success" />Cloud online</div>
          <p className="mt-1 text-[11px] text-muted-foreground">Frankfurt · 18 ms</p>
        </div>
      </div>
    </aside>
  );
}
