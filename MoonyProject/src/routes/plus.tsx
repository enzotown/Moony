import { createFileRoute } from '@tanstack/react-router';
import { Check, Crown } from 'lucide-react';
import { ArcadeShell } from '@/components/arcade/ArcadeShell';
import { Button } from '@/components/ui/button';

export const Route = createFileRoute('/plus')({
  head: () => ({ meta: [
    { title: 'Moony+ — Premium for Moony' }, { name: 'description', content: 'Moony+ is the premium plan for Moony: priority cloud gaming, no ads and exclusive styles.' },
    { property: 'og:title', content: 'Moony+ — Premium for Moony' }, { property: 'og:description', content: 'Priority cloud gaming, no ads and exclusive styles.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: PlusPage,
});

const perks = ['Skip the line for cloud gaming', 'No ads, ever', 'Exclusive Moony styles and profile badge', 'Early access to new mini games', 'Cloud saves for Moony mini games'];

function PlusPage() {
  return <ArcadeShell><div className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-12 lg:grid-cols-2">
    <div>
      <span className="inline-flex items-center gap-2 rounded-full bg-primary/15 px-3 py-1 text-sm font-bold text-primary"><Crown className="h-4 w-4" />Premium</span>
      <h1 className="mt-4 font-display text-6xl">Moony<span className="text-primary">+</span></h1>
      <p className="mt-3 text-lg text-muted-foreground">Everything in Moony, turned up. Built for players who want faster cloud gaming and a cleaner Moony.</p>
    </div>
    <div className="rounded-3xl border-2 border-primary bg-card p-8 shadow-glow">
      <ul className="space-y-3">{perks.map(p => <li key={p} className="flex items-center gap-3 font-semibold"><Check className="h-5 w-5 shrink-0 text-primary" />{p}</li>)}</ul>
      <Button size="lg" className="mt-8 w-full rounded-xl" disabled>Coming soon</Button>
      <p className="mt-3 text-center text-xs text-muted-foreground">Moony+ isn't on sale yet — we'll open sign-ups soon.</p>
    </div>
  </div></ArcadeShell>;
}
