import { Link } from "@tanstack/react-router";
import { Apple, ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/launcher/Logo";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/download", label: "Home" },
  { to: "/library", label: "Games" },
  { to: "/cloud", label: "Cloud gaming" },
] as const;

export function PublicHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center px-5 lg:px-10">
        <Link to="/" className="flex items-center gap-2.5" aria-label="Moony home">
          <Logo className="h-9 w-9" />
          <span className="font-display text-base font-bold">MOONY</span>
        </Link>
        <nav className="ml-10 hidden items-center gap-7 md:flex">
          {links.map((item) => <Link key={item.to} to={item.to} activeProps={{className: "text-primary"}} className="text-sm font-medium text-muted-foreground transition hover:text-foreground">{item.label}</Link>)}
        </nav>
        <div className="ml-auto hidden items-center gap-2 md:flex">
          <Button variant="ghost" asChild><Link to="/app">Open launcher</Link></Button>
          <Button asChild><Link to="/download" hash="get-moony"><Apple />Get Moony</Link></Button>
        </div>
        <Button className="ml-auto md:hidden" variant="ghost" size="icon" onClick={() => setOpen((value) => !value)} aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <div className="border-t border-border bg-background p-5 md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((item) => <Link key={item.to} to={item.to} onClick={() => setOpen(false)} className="rounded-md px-3 py-3 text-sm font-medium hover:bg-secondary">{item.label}</Link>)}
            <Link to="/app" onClick={() => setOpen(false)} className="mt-2 flex items-center justify-between rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground">Open launcher <ArrowRight className="h-4 w-4" /></Link>
          </nav>
        </div>
      )}
    </header>
  );
}