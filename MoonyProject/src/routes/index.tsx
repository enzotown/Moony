import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { ArcadeShell } from '@/components/arcade/ArcadeShell';
import { ArcadeHome } from '@/components/arcade/ArcadeHome';
import { browserGamesQuery } from '@/lib/browser-games';
import { useTheme } from '@/lib/theme';
import { isConsoleStyle } from '@/lib/hub-state';
import { ConsoleHome } from '@/components/arcade/ConsoleHome';

export const Route = createFileRoute('/')({
  validateSearch: z.object({ q: z.string().optional() }),
  loader: ({ context }) => context.queryClient.ensureQueryData(browserGamesQuery),
  head: () => ({ meta: [
    { title: 'Moony — Play free browser games' }, { name: 'description', content: 'Play free browser games instantly on Moony. No downloads — just click and play.' },
    { property: 'og:title', content: 'Moony — Play free browser games' }, { property: 'og:description', content: 'Play free browser games instantly on Moony. No downloads — just click and play.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Page,
});
function Page() {
  const { q } = Route.useSearch();
  const { theme } = useTheme();
  return <ArcadeShell>{isConsoleStyle(theme) ? <ConsoleHome /> : <ArcadeHome q={q} />}</ArcadeShell>;
}
