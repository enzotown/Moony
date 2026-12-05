import { createFileRoute, Link } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { CheckCircle2, Clock3, Rocket, Users, XCircle, ShieldCheck, Gauge } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { DevShell } from '@/components/dev/DevShell';
import { AuthCard } from '@/components/dev/AuthCard';
import { useSession } from '@/components/dev/useSession';
import { Button } from '@/components/ui/button';

export const Route = createFileRoute('/developers')({
  head: () => ({ meta: [
    { title: 'Moony for Developers — Publish your web game' }, { name: 'description', content: 'Submit your browser game to Moony. Every game is reviewed by our team before it goes live.' },
    { property: 'og:title', content: 'Moony for Developers' }, { property: 'og:description', content: 'Submit your browser game to Moony. Every game is reviewed before it goes live.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Overview,
});

const statusUi = { pending: { icon: Clock3, label: 'In review', cls: 'text-warning' }, approved: { icon: CheckCircle2, label: 'Live on Moony', cls: 'text-success' }, rejected: { icon: XCircle, label: 'Changes needed', cls: 'text-destructive' } } as const;

function Overview() {
  const { session, ready } = useSession();
  return <DevShell>
    <section className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
      <div><p className="text-sm font-semibold text-primary">Moony for Developers</p><h1 className="mt-2 text-4xl font-bold leading-tight">Bring your web game to Moony players.</h1><p className="mt-4 max-w-xl text-muted-foreground">Submit your HTML5 game, pass our quality review, and get featured on the Moony homepage.</p>
        <div className="mt-6 flex gap-3"><Button size="lg" asChild><Link to="/developers/submit"><Rocket />Submit a game</Link></Button></div></div>
      <ol className="space-y-3">{[['1', 'Submit', 'Tell us about your game and send a playable link.'], ['2', 'Quality review', 'Our team tests gameplay, performance and content. Usually a few days.'], ['3', 'Go live', 'Approved games appear on Moony for every player.']].map(([n, t, d]) => <li key={n} className="flex gap-4 rounded-xl border border-border bg-card p-4"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary font-bold text-primary-foreground">{n}</span><div><p className="font-semibold">{t}</p><p className="text-sm text-muted-foreground">{d}</p></div></li>)}</ol>
    </section>
    <section className="mt-12 grid gap-4 sm:grid-cols-3">{[[Gauge, 'Loads fast', 'Playable within ~10 seconds on a normal connection.'], [ShieldCheck, 'Safe for everyone', 'No malware, adult content, or misleading ads.'], [Users, 'Your own work', 'You own the game or have the rights to publish it.']].map(([Icon, t, d]) => { const I = Icon as typeof Gauge; return <div key={t as string} className="rounded-xl border border-border bg-card p-5"><I className="h-6 w-6 text-primary" /><p className="mt-3 font-semibold">{t as string}</p><p className="mt-1 text-sm text-muted-foreground">{d as string}</p></div>; })}</section>
    <section className="mt-12"><h2 className="mb-4 text-2xl font-bold">Your submissions</h2>{!ready ? null : session ? <Submissions userId={session.user.id} /> : <AuthCard />}</section>
  </DevShell>;
}

function Submissions({ userId }: { userId: string }) {
  const { data } = useQuery({ queryKey: ['my-games', userId], queryFn: async () => (await supabase.from('published_games').select('id,title,status,review_note,created_at').eq('developer_id', userId).order('created_at', { ascending: false })).data ?? [] });
  if (!data?.length) return <div className="rounded-xl border border-dashed border-border p-8 text-center text-muted-foreground">No submissions yet. <Link to="/developers/submit" className="text-primary">Submit your first game →</Link></div>;
  return <div className="overflow-hidden rounded-xl border border-border">{data.map(g => { const s = statusUi[g.status as keyof typeof statusUi] ?? statusUi.pending; const I = s.icon; return <div key={g.id} className="flex flex-wrap items-center gap-3 border-b border-border bg-card p-4 last:border-0"><div className="min-w-0 flex-1"><p className="font-semibold">{g.title}</p><p className="text-xs text-muted-foreground">Submitted {new Date(g.created_at).toLocaleDateString()}</p>{g.review_note && <p className="mt-1 text-sm">Reviewer: {g.review_note}</p>}</div><span className={`flex items-center gap-1.5 text-sm font-semibold ${s.cls}`}><I className="h-4 w-4" />{s.label}</span>{g.status === 'approved' && <Button size="sm" variant="secondary" asChild><Link to="/play/$gameId" params={{ gameId: g.id }}>View</Link></Button>}</div>; })}</div>;
}
