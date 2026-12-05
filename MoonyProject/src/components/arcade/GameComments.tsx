import { useEffect, useState, type FormEvent } from 'react';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { useSession } from '@/components/dev/useSession';
import { AuthCard } from '@/components/dev/AuthCard';
import { Button } from '@/components/ui/button';

interface Comment { id: string; user_id: string; author_name: string; body: string; created_at: string }

export function GameComments({ gameId }: { gameId: string }) {
  const { session, isAdmin } = useSession();
  const [items, setItems] = useState<Comment[]>([]);
  const [body, setBody] = useState('');
  const [busy, setBusy] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const load = () => supabase.from('game_comments').select('id,user_id,author_name,body,created_at').eq('game_id', gameId).order('created_at', { ascending: false }).limit(100).then(({ data }) => setItems(data ?? []));
  useEffect(() => { load(); }, [gameId]);
  const post = async (e: FormEvent) => {
    e.preventDefault(); if (!session || !body.trim()) return; setBusy(true);
    const name = (session.user.user_metadata?.['full_name'] as string | undefined) || session.user.email?.split('@')[0] || 'Player';
    const { error } = await supabase.from('game_comments').insert({ game_id: gameId, body: body.trim().slice(0, 500), author_name: name, user_id: session.user.id });
    setBusy(false); if (error) { toast.error('Could not post comment'); return; }
    setBody(''); load();
  };
  const remove = async (id: string) => { await supabase.from('game_comments').delete().eq('id', id); load(); };
  return <section className="mt-6 rounded-xl bg-card p-6">
    <h2 className="text-xl font-bold">Comments <span className="text-sm font-normal text-muted-foreground">({items.length})</span></h2>
    {session ? <form onSubmit={post} className="mt-4 flex flex-col gap-2">
      <textarea value={body} onChange={e => setBody(e.target.value)} maxLength={500} rows={3} placeholder="Say something about this game…" aria-label="Write a comment" className="w-full resize-none rounded-lg border border-input bg-background p-3 text-sm outline-none focus:border-primary" />
      <Button type="submit" disabled={busy || !body.trim()} className="self-end rounded-full">Post comment</Button>
    </form> : showLogin ? <div className="mt-4"><AuthCard title="Log in to comment" /></div>
      : <div className="mt-4 flex items-center justify-between gap-3 rounded-lg bg-secondary p-4 text-sm"><span>You must be logged in to comment.</span><Button className="rounded-full" onClick={() => setShowLogin(true)}>Log in</Button></div>}
    <ul className="mt-5 space-y-3">{items.map(c => <li key={c.id} className="animate-rise rounded-lg bg-secondary p-3">
      <div className="flex items-center gap-2 text-sm"><span className="grid h-7 w-7 place-items-center rounded-full bg-primary font-bold text-primary-foreground">{c.author_name[0]?.toUpperCase()}</span><span className="font-semibold">{c.author_name}</span><span className="text-xs text-muted-foreground">{new Date(c.created_at).toLocaleDateString()}</span>
        {session && (session.user.id === c.user_id || isAdmin) && <button type="button" aria-label="Delete comment" onClick={() => remove(c.id)} className="ml-auto text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>}</div>
      <p className="mt-2 whitespace-pre-wrap break-words text-sm">{c.body}</p></li>)}
      {!items.length && <li className="text-sm text-muted-foreground">No comments yet — be the first!</li>}</ul>
  </section>;
}
