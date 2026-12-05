import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { ArcadeShell } from '@/components/arcade/ArcadeShell';
import { ArcadeHome } from '@/components/arcade/ArcadeHome';
import { browserGamesQuery } from '@/lib/browser-games';

export const Route = createFileRoute('/app')({
  validateSearch: z.object({ q: z.string().optional() }),
  loader: ({ context }) => context.queryClient.ensureQueryData(browserGamesQuery),
  head: () => ({ meta: [
    { title: 'Moony — Your game hub' }, { name: 'description', content: 'Jump into free browser games on Moony and find your next favorite.' },
    { property: 'og:title', content: 'Moony — Your game hub' }, { property: 'og:description', content: 'Jump into free browser games on Moony and find your next favorite.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Page,
});
function Page() {
  const { q } = Route.useSearch();
  return <ArcadeShell><ArcadeHome q={q} /></ArcadeShell>;
}
