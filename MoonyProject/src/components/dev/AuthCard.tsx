import { useState, type FormEvent } from 'react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable/index';
import { Button } from '@/components/ui/button';

export const field = 'h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:border-primary';

export function AuthCard({ title }: { title?: string } = {}) {
  const [mode, setMode] = useState<'in' | 'up'>('in');
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent) => {
    e.preventDefault(); setBusy(true);
    const { data, error } = mode === 'in' ? await supabase.auth.signInWithPassword({ email, password }) : await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.href } });
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    if (mode === 'up' && !data.session) toast.success('Check your email to confirm your account.');
  };
  const google = async () => { const r = await lovable.auth.signInWithOAuth('google', { redirect_uri: window.location.href }); if (r.error) toast.error('Google sign-in failed'); };
  return <div className="mx-auto max-w-sm rounded-xl border border-border bg-card p-6">
    <h2 className="text-lg font-semibold">{title ?? (mode === 'in' ? 'Sign in to your developer account' : 'Create a developer account')}</h2>
    <button type="button" onClick={google} className="mt-5 flex h-10 w-full items-center justify-center gap-2.5 rounded-md border border-[#8E918F] bg-[#131314] text-sm font-medium text-[#E3E3E3]">
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
      Continue with Google</button>
    <form onSubmit={submit} className="mt-4 space-y-3">
      <input type="email" required placeholder="Email" aria-label="Email" value={email} onChange={e => setEmail(e.target.value)} className={field} />
      <input type="password" required minLength={8} placeholder="Password (8+ characters)" aria-label="Password" value={password} onChange={e => setPassword(e.target.value)} className={field} />
      <Button type="submit" className="w-full" disabled={busy}>{mode === 'in' ? 'Sign in' : 'Create account'}</Button>
    </form>
    <button type="button" onClick={() => setMode(mode === 'in' ? 'up' : 'in')} className="mt-4 text-sm text-primary">{mode === 'in' ? 'New here? Create an account' : 'Have an account? Sign in'}</button>
  </div>;
}
