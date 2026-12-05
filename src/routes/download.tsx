import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { ArcadeShell } from '@/components/arcade/ArcadeShell';
import { ArcadeHome } from '@/components/arcade/ArcadeHome';
import { browserGamesQuery } from '@/lib/browser-games';

export const Route = createFileRoute('/download')({
  validateSearch: z.object({ q: z.string().optional() }),
  loader: ({ context }) => context.queryClient.ensureQueryData(browserGamesQuery),
  head: () => ({ meta: [
    { title: 'Moony games — Play instantly' }, { name: 'description', content: 'Discover and play free browser games on Moony, right in your browser.' },
    { property: 'og:title', content: 'Moony games — Play instantly' }, { property: 'og:description', content: 'Discover and play free browser games on Moony, right in your browser.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Page,
});
function Page() {
  const { q } = Route.useSearch();
  return <ArcadeShell><ArcadeHome q={q} /></ArcadeShell>;
}
