import { createFileRoute, Link } from '@tanstack/react-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { toast } from 'sonner';
import { Check, EyeOff, Gamepad2, KeyRound, Trash2, Undo2, X } from 'lucide-react';
import { allBuiltInGames } from '@/lib/browser-games';
import { supabase } from '@/integrations/supabase/client';
import { ArcadeShell } from '@/components/arcade/ArcadeShell';
import { useSession } from '@/components/dev/useSession';
import { Button } from '@/components/ui/button';

export const Route = createFileRoute('/admin')({
  head: () => ({ meta: [
    { title: 'Admin panel — Moony' }, { name: 'description', content: 'Review game submissions and manage cloud gaming access codes.' },
    { property: 'og:title', content: 'Admin panel — Moony' }, { property: 'og:description', content: 'Moony admin tools.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex' }] }),
  component: AdminPage,
});

function AdminPage() {
  const { session, ready, isAdmin } = useSession();
  return <ArcadeShell><div className="mx-auto max-w-5xl space-y-10 px-4 py-8">
    <h1 className="font-display text-4xl tracking-wide">Admin panel</h1>
    {!ready ? null : !session ? <p className="text-muted-foreground"><Link to="/login" className="text-primary">Log in</Link> to continue.</p>
      : !isAdmin ? <p className="text-muted-foreground">Only Moony admins can see this page.</p> : <><Requests /><ManageGames /><Codes /></>}
  </div></ArcadeShell>;
}

function Requests() {
  const qc = useQueryClient();
  const { data } = useQuery({ queryKey: ['review-queue'], queryFn: async () => (await supabase.from('published_games').select('*').eq('status', 'pending').order('created_at')).data ?? [] });
  const decide = async (id: string, status: 'approved' | 'rejected') => {
    const { error } = await supabase.from('published_games').update({ status }).eq('id', id);
    if (error) { toast.error(error.message); return; }
    toast.success(status === 'approved' ? 'Game is live' : 'Request declined');
    qc.invalidateQueries({ queryKey: ['review-queue'] }); qc.invalidateQueries({ queryKey: ['browser-games'] });
  };
  return <section><h2 className="mb-3 text-xl font-bold">Game requests</h2>
    {!data?.length ? <p className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">No requests waiting.</p>
      : <div className="space-y-3">{data.map(g => <div key={g.id} className="flex flex-wrap items-center gap-4 rounded-xl border border-border bg-card p-4">
        {g.cover_url && <img src={g.cover_url} alt="" className="h-16 w-28 rounded-lg object-cover" />}
        <div className="min-w-0 flex-1"><p className="font-semibold">{g.title} <span className="text-sm font-normal text-muted-foreground">· {g.studio_name} · {g.genre}</span></p>
          <a href={g.embed_url} target="_blank" rel="noopener noreferrer" className="block truncate text-sm text-primary">{g.embed_url}</a></div>
        <Button size="sm" onClick={() => decide(g.id, 'approved')}><Check />Accept</Button>
        <Button size="sm" variant="outline" onClick={() => decide(g.id, 'rejected')}><X />Decline</Button>
      </div>)}</div>}
  </section>;
}

function ManageGames() {
  const qc = useQueryClient();
  const [filter, setFilter] = useState('');
  const { data: hidden = [] } = useQuery({ queryKey: ['hidden-games'], queryFn: async () => (await supabase.from('hidden_games').select('game_id')).data?.map(h => h.game_id) ?? [] });
  const { data: community = [] } = useQuery({ queryKey: ['admin-community'], queryFn: async () => (await supabase.from('published_games').select('id,title,status,studio_name').neq('status', 'pending').order('created_at', { ascending: false })).data ?? [] });
  const refresh = () => { qc.invalidateQueries({ queryKey: ['hidden-games'] }); qc.invalidateQueries({ queryKey: ['admin-community'] }); qc.invalidateQueries({ queryKey: ['browser-games'] }); };
  const toggle = async (id: string, off: boolean) => {
    const { error } = off ? await supabase.from('hidden_games').delete().eq('game_id', id) : await supabase.from('hidden_games').insert({ game_id: id });
    if (error) { toast.error(error.message); return; } toast.success(off ? 'Game is back on Moony' : 'Game removed from Moony'); refresh();
  };
  const del = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}" permanently?`)) return;
    const { error } = await supabase.from('published_games').delete().eq('id', id);
    if (error) { toast.error(error.message); return; } toast.success('Game deleted'); refresh();
  };
  const list = allBuiltInGames().filter(g => g.title.toLowerCase().includes(filter.toLowerCase()));
  return <section><h2 className="mb-3 flex items-center gap-2 text-xl font-bold"><Gamepad2 className="h-5 w-5 text-primary" />Manage games</h2>
    <input aria-label="Filter games" placeholder="Search games…" value={filter} onChange={e => setFilter(e.target.value)} className="mb-3 h-10 w-full rounded-lg border border-input bg-secondary px-3 text-sm outline-none focus:border-primary" />
    <div className="max-h-96 divide-y divide-border overflow-y-auto rounded-xl border border-border bg-card">
      {community.filter(g => g.title.toLowerCase().includes(filter.toLowerCase())).map(g => <div key={g.id} className="flex items-center gap-3 px-4 py-2 text-sm"><span className="min-w-0 flex-1 truncate font-semibold">{g.title} <span className="font-normal text-muted-foreground">· {g.studio_name} · {g.status}</span></span>
        <Button size="sm" variant="outline" onClick={() => del(g.id, g.title)}><Trash2 />Delete</Button></div>)}
      {list.map(g => { const off = hidden.includes(g.id); return <div key={g.id} className={`flex items-center gap-3 px-4 py-2 text-sm ${off ? 'opacity-60' : ''}`}><span className="min-w-0 flex-1 truncate font-semibold">{g.title} <span className="font-normal text-muted-foreground">· {g.genre}{off ? ' · removed' : ''}</span></span>
        <Button size="sm" variant={off ? 'secondary' : 'outline'} onClick={() => toggle(g.id, off)}>{off ? <><Undo2 />Restore</> : <><EyeOff />Remove</>}</Button></div>; })}
    </div>
  </section>;
}

const randomCode = () => 'MOON-' + Array.from(crypto.getRandomValues(new Uint8Array(4)), b => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b % 32]).join('');

function Codes() {
  const qc = useQueryClient();
  const [code, setCode] = useState(randomCode());
  const [uses, setUses] = useState(1);
  const [note, setNote] = useState('');
  const { data } = useQuery({ queryKey: ['access-codes'], queryFn: async () => (await supabase.from('access_codes').select('*').order('created_at', { ascending: false })).data ?? [] });
  const create = async () => {
    const { error } = await supabase.from('access_codes').insert({ code: code.trim().toUpperCase(), max_uses: uses, note });
    if (error) { toast.error(error.message.includes('duplicate') ? 'That code already exists' : error.message); return; }
    toast.success('Code created'); setCode(randomCode()); setNote(''); qc.invalidateQueries({ queryKey: ['access-codes'] });
  };
  const remove = async (id: string) => { await supabase.from('access_codes').delete().eq('id', id); qc.invalidateQueries({ queryKey: ['access-codes'] }); };
  const input = 'h-10 rounded-lg border border-input bg-secondary px-3 text-sm outline-none focus:border-primary';
  return <section><h2 className="mb-3 flex items-center gap-2 text-xl font-bold"><KeyRound className="h-5 w-5 text-primary" />Cloud gaming early-access codes</h2>
    <div className="flex flex-wrap gap-2 rounded-xl border border-border bg-card p-4">
      <input aria-label="Code" value={code} onChange={e => setCode(e.target.value)} className={`${input} w-40 font-mono`} />
      <input aria-label="Uses" type="number" min={1} value={uses} onChange={e => setUses(Math.max(1, Number(e.target.value)))} className={`${input} w-24`} />
      <input aria-label="Note" placeholder="Note (who is it for?)" value={note} onChange={e => setNote(e.target.value)} className={`${input} min-w-0 flex-1`} />
      <Button onClick={create} disabled={!code.trim()}>Add code</Button>
    </div>
    <div className="mt-3 divide-y divide-border rounded-xl border border-border bg-card">{(data ?? []).map(c => <div key={c.id} className="flex items-center gap-4 px-4 py-3 text-sm">
      <button type="button" className="font-mono font-bold" title="Copy" onClick={() => { navigator.clipboard.writeText(c.code); toast.success('Copied'); }}>{c.code}</button>
      <span className="text-muted-foreground">{c.uses}/{c.max_uses} used</span><span className="truncate text-muted-foreground">{c.note}</span>
      <Button size="icon" variant="ghost" className="ml-auto" aria-label="Delete code" onClick={() => remove(c.id)}><Trash2 /></Button>
    </div>)}{!data?.length && <p className="p-4 text-sm text-muted-foreground">No codes yet.</p>}</div>
  </section>;
}
