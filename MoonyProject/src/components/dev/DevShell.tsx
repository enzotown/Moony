import { Link } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { LogOut } from 'lucide-react';
import { Logo } from '@/components/launcher/Logo';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useSession } from './useSession';

export function DevShell({ children }: { children: ReactNode }) {
  const { session, isAdmin } = useSession();
  const nav = 'px-3 py-2 text-sm font-semibold text-muted-foreground hover:text-foreground';
  return <div className="min-h-screen bg-background text-foreground">
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-5">
        <Link to="/developers" className="flex items-center gap-2"><Logo className="h-9 w-9" /><span className="font-display font-bold">Moony <span className="text-primary">for Developers</span></span></Link>
        <nav className="ml-6 hidden items-center md:flex">
          <Link to="/developers" activeOptions={{ exact: true }} className={nav} activeProps={{ className: 'text-foreground' }}>Overview</Link>
          <Link to="/developers/submit" className={nav} activeProps={{ className: 'text-foreground' }}>Submit a game</Link>
          {isAdmin && <Link to="/developers/review" className={nav} activeProps={{ className: 'text-foreground' }}>Review queue</Link>}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="outline" size="sm" asChild><Link to="/" search={{}}>Back to Moony games</Link></Button>
          {session && <Button variant="ghost" size="icon" aria-label="Sign out" onClick={() => supabase.auth.signOut()}><LogOut /></Button>}
        </div>
      </div>
    </header>
    <main className="mx-auto max-w-6xl px-5 py-10">{children}</main>
    <footer className="mx-auto max-w-6xl px-5 pb-8 text-xs text-muted-foreground">© 2026 Moony for Developers</footer>
  </div>;
}
