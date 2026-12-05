import { createFileRoute, Link } from '@tanstack/react-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { toast } from 'sonner';
import { Check, X } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { DevShell } from '@/components/dev/DevShell';
import { useSession } from '@/components/dev/useSession';
import { Button } from '@/components/ui/button';

export const Route = createFileRoute('/developers_/review')({
  head: () => ({ meta: [
    { title: 'Review queue — Moony for Developers' }, { name: 'description', content: 'Review submitted games before they go live on Moony.' },
    { property: 'og:title', content: 'Review queue — Moony' }, { property: 'og:description', content: 'Review submitted games.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex' }] }),
  component: Review,
});

function Review() {
  const { isAdmin, ready, session } = useSession();
  return <DevShell><h1 className="text-3xl font-bold">Review queue</h1>
    {!ready ? null : !session || !isAdmin ? <p className="mt-4 text-muted-foreground">Only Moony reviewers can see this page. <Link to="/developers" className="text-primary">Back</Link></p> : <Queue />}</DevShell>;
}

function Queue() {
  const qc = useQueryClient();
  const { data } = useQuery({ queryKey: ['review-queue'], queryFn: async () => (await supabase.from('published_games').select('*').eq('status', 'pending').order('created_at')).data ?? [] });
  const [notes, setNotes] = useState<Record<string, string>>({});
  const decide = async (id: string, status: 'approved' | 'rejected') => {
    const { error } = await supabase.from('published_games').update({ status, review_note: notes[id] ?? '' }).eq('id', id);
    if (error) { toast.error(error.message); return; }
    toast.success(status === 'approved' ? 'Game is live' : 'Sent back to developer');
    qc.invalidateQueries({ queryKey: ['review-queue'] }); qc.invalidateQueries({ queryKey: ['browser-games'] });
  };
  if (!data?.length) return <p className="mt-6 text-muted-foreground">No games waiting for review.</p>;
  return <div className="mt-6 space-y-4">{data.map(g => <div key={g.id} className="grid gap-4 rounded-xl border border-border bg-card p-5 md:grid-cols-[240px_1fr]">
    {g.cover_url && <img src={g.cover_url} alt="" className="aspect-video w-full rounded-lg object-cover" />}
    <div><p className="text-lg font-semibold">{g.title} <span className="text-sm font-normal text-muted-foreground">by {g.studio_name} · {g.contact_email}</span></p>
      <p className="mt-1 text-sm text-muted-foreground">{g.genre} · {g.orientation}{g.mobile_friendly ? ' · mobile' : ''}{g.multiplayer ? ' · multiplayer' : ''}</p>
      <p className="mt-2 text-sm">{g.description}</p><p className="mt-1 text-sm"><b>Controls:</b> {g.controls}</p>
      <a href={g.embed_url} target="_blank" rel="noopener noreferrer" className="mt-1 block truncate text-sm text-primary">{g.embed_url}</a>
      <input placeholder="Note to developer (optional)" value={notes[g.id] ?? ''} onChange={e => setNotes(n => ({ ...n, [g.id]: e.target.value }))} className="mt-3 h-9 w-full rounded-md border border-input bg-background px-3 text-sm" />
      <div className="mt-3 flex gap-2"><Button size="sm" onClick={() => decide(g.id, 'approved')}><Check />Approve</Button><Button size="sm" variant="outline" onClick={() => decide(g.id, 'rejected')}><X />Request changes</Button></div>
    </div></div>)}</div>;
}
