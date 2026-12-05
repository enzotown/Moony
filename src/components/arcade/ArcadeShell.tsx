import { Link, useNavigate, useRouterState } from '@tanstack/react-router';
import { Car, Cloud, Crown, Gamepad, Palette, Puzzle as PuzzleIcon, Code2, Shield, Compass, Crosshair, Flame, Ghost, Home, Menu, Puzzle, Search, Sparkles, Trophy, Users, X } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Logo } from '@/components/launcher/Logo';
import { Button } from '@/components/ui/button';
import { useSession } from '@/components/dev/useSession';
import { supabase } from '@/integrations/supabase/client';
import { ControllerButton } from './ControllerButton';
import { themes, useTheme } from '@/lib/theme';
import { isConsoleStyle } from '@/lib/hub-state';
import { ConsoleToolbar } from './ConsoleToolbar';
import { SoundButton } from './SoundButton';

const main = [
  { icon: Home, label: 'Home', q: undefined }, { icon: Sparkles, label: 'New', q: 'new' }, { icon: Flame, label: 'Popular', q: 'popular' },
] as const;
const cats = [
  { icon: Car, label: 'Racing', q: 'Racing' }, { icon: Crosshair, label: 'Action', q: 'Action' }, { icon: Puzzle, label: 'Puzzle', q: 'Puzzle' },
  { icon: Ghost, label: 'Arcade', q: 'Arcade' }, { icon: Compass, label: 'Adventure', q: 'Adventure' }, { icon: Trophy, label: 'Sports', q: 'Sports' }, { icon: Users, label: 'Multiplayer', q: 'Multiplayer' }, { icon: PuzzleIcon, label: 'Mini games', q: 'Mini' },
] as const;

export function ArcadeShell({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const { session, isAdmin } = useSession();
  const { theme, setTheme } = useTheme();
  const [styleOpen, setStyleOpen] = useState(false);
  const current = useRouterState({ select: s => (s.location.search as { q?: string }).q });
  const path = useRouterState({ select: s => s.location.pathname });
  const cls = (active: boolean) => `group relative flex h-11 items-center gap-4 rounded-lg px-3 text-sm font-semibold transition ${active ? 'bg-primary/15 text-foreground' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'}`;
  const bar = (active: boolean) => active ? <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r bg-primary" /> : null;
  const Item = ({ icon: Icon, label, q }: { icon: typeof Home; label: string; q: string | undefined }) => {
    const active = path === '/' && current === q;
    return <Link to="/" search={q ? { q } : {}} title={label} aria-label={label} onClick={() => setOpen(false)} className={cls(active)}>
      {bar(active)}<Icon className={`h-5 w-5 shrink-0 transition group-hover:scale-110 ${active ? 'text-primary' : ''}`} strokeWidth={2.2} />
      <span className={`${open ? 'block' : 'hidden'} truncate`}>{label}</span>
    </Link>;
  };
  const Extra = ({ to, icon: Icon, label }: { to: '/cloud-gaming' | '/admin' | '/developers' | '/console' | '/controllers' | '/plus'; icon: typeof Home; label: string }) => {
    const active = path.startsWith(to);
    return <Link to={to} title={label} aria-label={label} onClick={() => setOpen(false)} className={cls(active)}>{bar(active)}<Icon className={`h-5 w-5 shrink-0 transition group-hover:scale-110 ${active ? 'text-primary' : ''}`} strokeWidth={2.2} /><span className={`${open ? 'block' : 'hidden'} truncate`}>{label}</span></Link>;
  };
  if (isConsoleStyle(theme)) return <div className="console-shell min-h-screen bg-background text-foreground"><ConsoleToolbar />{children}</div>;
  return <div className="min-h-screen bg-background text-foreground">
    <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center gap-3 border-b border-border bg-background/90 px-3 backdrop-blur">
      <Button variant="ghost" size="icon" onClick={() => setOpen(!open)} aria-label="Toggle menu" className="shrink-0">{open ? <X /> : <Menu />}</Button>
      <Link to="/" search={{}} className="group flex shrink-0 items-center gap-1.5"><Logo className="h-7 w-9" /><span className="hidden font-display text-xl sm:block">moony<span className="text-primary">.</span></span></Link>
      <form className="relative mx-auto w-full max-w-lg" onSubmit={e => { e.preventDefault(); navigate({ to: '/', search: q ? { q } : {} }); }}>
        <input value={q} onChange={e => setQ(e.target.value)} aria-label="Search games" placeholder="What do you want to play?" className="h-11 w-full rounded-2xl border-2 border-border bg-secondary px-5 pr-11 text-sm font-semibold outline-none transition focus:border-primary" />
        <Search className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      </form>
      <Button asChild className="hidden shrink-0 rounded-xl font-bold lg:inline-flex"><Link to="/plus"><Crown />Moony+</Link></Button>
      <ControllerButton />
      <div className="hidden sm:block"><SoundButton /></div>
      <div className="relative shrink-0"><Button variant="secondary" size="icon" className="rounded-xl" aria-label="Change style" aria-expanded={styleOpen} onClick={() => setStyleOpen(!styleOpen)}><Palette /></Button>
        {styleOpen && <div role="menu" className="absolute right-0 top-12 z-50 w-60 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-glow"><p className="px-3 py-2 text-xs font-bold uppercase text-muted-foreground">Moony style</p>
          {themes.map(t => <Button key={t.id} variant="ghost" role="menuitem" onClick={() => { setTheme(t.id); setStyleOpen(false); }} className={`flex w-full justify-start rounded-md px-3 py-2 text-left text-sm ${theme === t.id ? 'font-bold text-primary' : ''}`}>{t.label}<span className="ml-auto pl-3 text-[10px] text-muted-foreground">{t.hint}</span></Button>)}</div>}</div>
      <Button asChild variant="secondary" className="hidden shrink-0 rounded-xl font-bold sm:inline-flex"><Link to="/developers"><Code2 />Developers</Link></Button>
      {session ? <Button variant="outline" className="shrink-0 rounded-xl font-bold" onClick={() => supabase.auth.signOut()}>Log out</Button> : <Button asChild className="shrink-0 rounded-xl bg-media-foreground font-bold text-media-shade hover:bg-media-foreground/85"><Link to="/login">Log in</Link></Button>}
    </header>
    <aside className={`fixed bottom-0 left-0 top-16 z-30 flex-col gap-0.5 overflow-y-auto border-r border-border bg-sidebar px-2 py-3 transition-all duration-300 ${open ? 'flex w-60' : 'hidden w-[64px] md:flex'}`}>
      {main.map(i => <Item key={i.label} {...i} />)}
      <Extra to="/cloud-gaming" icon={Cloud} label="Cloud gaming" />
      <Extra to="/console" icon={Gamepad} label="Console mode" />
      <Extra to="/controllers" icon={Gamepad} label="Controller games" />
      <Extra to="/plus" icon={Crown} label="Moony+" />
      <div className="mx-3 my-2 h-px bg-border" />
      {open && <p className="px-3 pb-1 pt-1 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Categories</p>}
      {cats.map(i => <Item key={i.label} {...i} />)}
      <div className="mx-3 my-2 h-px bg-border" />
      <Extra to="/developers" icon={Code2} label="Publish a game" />
      {isAdmin && <Extra to="/admin" icon={Shield} label="Admin panel" />}
    </aside>
    <main className={`pt-16 transition-all ${open ? 'md:pl-60' : 'md:pl-[64px]'}`}>{children}</main>
  </div>;
}
