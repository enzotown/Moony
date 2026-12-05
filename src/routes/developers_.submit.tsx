import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { toast } from 'sonner';
import { ArrowLeft, ArrowRight, Check, Send } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { DevShell } from '@/components/dev/DevShell';
import { AuthCard, field } from '@/components/dev/AuthCard';
import { useSession } from '@/components/dev/useSession';
import { Button } from '@/components/ui/button';
import { gameCategories } from '@/lib/browser-games';

export const Route = createFileRoute('/developers_/submit')({
  head: () => ({ meta: [
    { title: 'Submit a game — Moony for Developers' }, { name: 'description', content: 'Send your web game to Moony for quality review.' },
    { property: 'og:title', content: 'Submit a game — Moony for Developers' }, { property: 'og:description', content: 'Send your web game to Moony for quality review.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: SubmitPage,
});

const steps = ['Game info', 'Technical', 'Media', 'Requirements'] as const;
const checks = ['I own this game or have the rights to publish it.', 'The game loads and is playable within about 10 seconds.', 'The game has no malware, adult content, or misleading ads.', 'The game works when shown inside another website.', 'I agree that Moony may review, feature, or remove my game.'];
const empty = { title: '', studio_name: '', contact_email: '', genre: 'Arcade', description: '', controls: '', embed_url: '', orientation: 'landscape', mobile_friendly: false, multiplayer: false, cover_url: '' };

function SubmitPage() {
  const { session, ready } = useSession();
  return <DevShell><Link to="/developers" className="text-sm text-muted-foreground hover:text-foreground">← Overview</Link><h1 className="mt-3 text-3xl font-bold">Submit a game</h1><p className="mt-1 text-muted-foreground">Every submission is tested by the Moony team before it goes live.</p>
    <div className="mt-8">{!ready ? null : session ? <Wizard email={session.user.email ?? ''} /> : <AuthCard />}</div></DevShell>;
}

function Wizard({ email }: { email: string }) {
  const [step, setStep] = useState(0);
  const [f, setF] = useState({ ...empty, contact_email: email });
  const [agreed, setAgreed] = useState<boolean[]>(checks.map(() => false));
  const [busy, setBusy] = useState(false);
  const qc = useQueryClient(); const navigate = useNavigate();
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF(p => ({ ...p, [k]: v }));
  const https = (u: string) => /^https:\/\/[^\s]+\.[^\s]+/.test(u);
  const errors = [
    [!f.title.trim() && 'Add a game name.', !f.studio_name.trim() && 'Add your studio or developer name.', f.description.trim().length < 40 && 'Description needs at least 40 characters.', !/^\S+@\S+\.\S+$/.test(f.contact_email) && 'Add a valid contact email.'],
    [!https(f.embed_url) && 'Game link must be a full https:// address.', f.controls.trim().length < 5 && 'Describe the controls (e.g. "WASD to move, mouse to aim").'],
    [!https(f.cover_url) && 'Add an https:// link to a cover image (16:9, at least 800×450).'],
    [agreed.some(a => !a) && 'Confirm every requirement to submit.'],
  ].map(list => list.filter(Boolean) as string[]);
  const next = () => { if (errors[step]!.length) { toast.error(errors[step]![0]); return; } setStep(s => s + 1); };
  const submit = async () => {
    if (errors.some(e => e.length)) { toast.error(errors.flat()[0]); return; }
    setBusy(true);
    const { error } = await supabase.from('published_games').insert(f);
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    toast.success('Submitted! Your game is now in review.');
    qc.invalidateQueries({ queryKey: ['my-games'] });
    navigate({ to: '/developers' });
  };
  const label = 'block text-sm font-medium';
  return <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
    <ol className="space-y-2">{steps.map((s, i) => <li key={s} className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${i === step ? 'bg-secondary font-semibold' : 'text-muted-foreground'}`}><span className={`grid h-6 w-6 place-items-center rounded-full text-xs ${i < step ? 'bg-success text-background' : i === step ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}>{i < step ? <Check className="h-3 w-3" /> : i + 1}</span>{s}</li>)}</ol>
    <div className="rounded-xl border border-border bg-card p-6">
      <h2 className="mb-5 text-xl font-semibold">{steps[step]}</h2>
      <div className="space-y-4">
        {step === 0 && <>
          <label className={label}>Game name<input maxLength={60} value={f.title} onChange={e => set('title', e.target.value)} className={`${field} mt-1`} /></label>
          <label className={label}>Studio / developer name<input maxLength={60} value={f.studio_name} onChange={e => set('studio_name', e.target.value)} className={`${field} mt-1`} /></label>
          <label className={label}>Contact email<input type="email" value={f.contact_email} onChange={e => set('contact_email', e.target.value)} className={`${field} mt-1`} /></label>
          <label className={label}>Category<select value={f.genre} onChange={e => set('genre', e.target.value)} className={`${field} mt-1`}>{gameCategories.map(c => <option key={c}>{c}</option>)}</select></label>
          <label className={label}>Description <span className="text-muted-foreground">({f.description.length}/500, min 40)</span><textarea maxLength={500} rows={4} value={f.description} onChange={e => set('description', e.target.value)} className="mt-1 w-full rounded-md border border-input bg-background p-3 text-sm outline-none focus:border-primary" /></label>
        </>}
        {step === 1 && <>
          <label className={label}>Playable game link<input type="url" placeholder="https://my-game.example.com" value={f.embed_url} onChange={e => set('embed_url', e.target.value)} className={`${field} mt-1`} /><span className="mt-1 block text-xs text-muted-foreground">Must load inside other websites (no frame blocking).</span></label>
          <label className={label}>Controls<input maxLength={200} placeholder="WASD to move, mouse to aim" value={f.controls} onChange={e => set('controls', e.target.value)} className={`${field} mt-1`} /></label>
          <label className={label}>Screen orientation<select value={f.orientation} onChange={e => set('orientation', e.target.value)} className={`${field} mt-1`}><option value="landscape">Landscape</option><option value="portrait">Portrait</option><option value="both">Both</option></select></label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.mobile_friendly} onChange={e => set('mobile_friendly', e.target.checked)} />Works on phones and tablets</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.multiplayer} onChange={e => set('multiplayer', e.target.checked)} />Multiplayer game</label>
        </>}
        {step === 2 && <>
          <label className={label}>Cover image link<input type="url" placeholder="https://…/cover.jpg" value={f.cover_url} onChange={e => set('cover_url', e.target.value)} className={`${field} mt-1`} /><span className="mt-1 block text-xs text-muted-foreground">16:9, at least 800×450, no borders or extra text.</span></label>
          {https(f.cover_url) && <img src={f.cover_url} alt="Cover preview" className="aspect-video w-full max-w-md rounded-lg object-cover" />}
        </>}
        {step === 3 && <div className="space-y-3">{checks.map((c, i) => <label key={c} className="flex items-start gap-3 rounded-md bg-secondary p-3 text-sm"><input type="checkbox" className="mt-0.5" checked={agreed[i]} onChange={e => setAgreed(a => a.map((v, j) => j === i ? e.target.checked : v))} />{c}</label>)}</div>}
      </div>
      <div className="mt-6 flex justify-between">
        <Button variant="outline" disabled={step === 0} onClick={() => setStep(s => s - 1)}><ArrowLeft />Back</Button>
        {step < steps.length - 1 ? <Button onClick={next}>Next<ArrowRight /></Button> : <Button onClick={submit} disabled={busy}><Send />Submit for review</Button>}
      </div>
    </div>
  </div>;
}
