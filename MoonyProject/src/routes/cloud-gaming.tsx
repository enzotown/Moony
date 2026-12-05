import { createFileRoute, Link } from '@tanstack/react-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { toast } from 'sonner';
import { Apple, Cloud, KeyRound, Lock, Play } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { ArcadeShell } from '@/components/arcade/ArcadeShell';
import { useSession } from '@/components/dev/useSession';
import { Button } from '@/components/ui/button';
import { games } from '@/lib/games';
import { useLauncher } from '@/lib/launcher-store';

export const Route = createFileRoute('/cloud-gaming')({
  head: () => ({ meta: [
    { title: 'Cloud gaming early access — Moony' }, { name: 'description', content: 'Play big PC games on any Mac or laptop with Moony cloud gaming. Early access with a code.' },
    { property: 'og:title', content: 'Cloud gaming early access — Moony' }, { property: 'og:description', content: 'Big PC games on your Mac, streamed from the cloud. Early access by invite code.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: CloudGaming,
});

function CloudGaming() {
  const { session, ready } = useSession();
  const { data: hasAccess, isLoading } = useQuery({
    queryKey: ['cloud-access', session?.user.id], enabled: !!session,
    queryFn: async () => Boolean((await supabase.from('cloud_access').select('user_id').eq('user_id', session!.user.id).maybeSingle()).data),
  });
  return <ArcadeShell><div className="mx-auto max-w-6xl space-y-8 px-4 py-8">
    <section className="relative overflow-hidden rounded-3xl border-2 border-primary bg-gradient-to-br from-primary/25 via-card to-card p-8">
      <span className="inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground"><Cloud className="h-3.5 w-3.5" />Early access</span>
      <h1 className="mt-4 font-display text-5xl tracking-wide">Moony Cloud</h1>
      <p className="mt-2 max-w-xl font-semibold text-muted-foreground">Big PC games on your Mac or any laptop — no downloads. We're still building the streaming servers, so for now you can try a preview of how sessions will work.</p>
      <p className="mt-3 flex items-center gap-2 text-sm font-semibold"><Apple className="h-4 w-4" />Works in your browser on Mac, Windows and Chromebook.</p>
    </section>
    {!ready || (session && isLoading) ? null : !session ? <Gate><p className="text-muted-foreground">Log in to unlock cloud gaming.</p><Button asChild className="mt-4"><Link to="/login">Log in</Link></Button></Gate>
      : !hasAccess ? <Redeem /> : <Catalog />}
  </div></ArcadeShell>;
}

function Gate({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-md rounded-2xl border border-border bg-card p-8 text-center"><Lock className="mx-auto mb-3 h-8 w-8 text-primary" />{children}</div>;
}

function Redeem() {
  const qc = useQueryClient();
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true);
    const { data, error } = await supabase.rpc('redeem_access_code', { _code: code });
    setBusy(false);
    if (error || !data) { toast.error('That code is not valid or has been used up.'); return; }
    toast.success('Welcome to Moony Cloud early access!'); qc.invalidateQueries({ queryKey: ['cloud-access'] });
  };
  return <Gate><h2 className="text-xl font-bold">Enter your early-access code</h2><p className="mt-1 text-sm text-muted-foreground">Codes are handed out by the Moony team.</p>
    <form onSubmit={submit} className="mt-5 flex gap-2"><input value={code} onChange={e => setCode(e.target.value)} placeholder="MOON-XXXX" aria-label="Access code" className="h-11 min-w-0 flex-1 rounded-xl border-2 border-border bg-secondary px-4 font-mono font-bold uppercase outline-none focus:border-primary" />
      <Button type="submit" size="lg" disabled={!code.trim() || busy}><KeyRound />Unlock</Button></form></Gate>;
}

function Catalog() {
  const { startCloud } = useLauncher();
  return <section><div className="mb-4 flex items-end justify-between"><h2 className="font-display text-2xl tracking-wide">Cloud games</h2><p className="text-xs font-semibold text-muted-foreground">Preview only · live streaming not connected yet</p></div>
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{games.map(g => <button key={g.id} type="button" onClick={() => startCloud(g)} className="group relative overflow-hidden rounded-2xl border-2 border-border bg-secondary text-left transition hover:-translate-y-1 hover:border-primary">
      <img src={g.cover} alt={g.title} loading="lazy" className="aspect-[16/10] w-full object-cover transition group-hover:scale-105" />
      <div className="flex items-center justify-between p-3"><span className="truncate text-sm font-bold">{g.title}</span><Play className="h-4 w-4 text-primary" /></div>
    </button>)}</div></section>;
}
