import { createFileRoute } from '@tanstack/react-router';
import { useEffect } from 'react';
import { browserGamesQuery } from '@/lib/browser-games';
import { useTheme } from '@/lib/theme';
import { isConsoleStyle } from '@/lib/hub-state';
import { ArcadeShell } from '@/components/arcade/ArcadeShell';
import { ConsoleHome } from '@/components/arcade/ConsoleHome';

export const Route = createFileRoute('/console')({
  loader: ({ context }) => context.queryClient.ensureQueryData(browserGamesQuery),
  head: () => ({ meta: [
    { title: 'Landscape & Portrait console — Moony' }, { name: 'description', content: 'Browse and play Moony in Landscape or Portrait console style with controller navigation.' },
    { property: 'og:title', content: 'Landscape & Portrait console — Moony' }, { property: 'og:description', content: 'Your Moony game library in a persistent controller-friendly console view.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: ConsolePage,
});
function ConsolePage() {
  const { theme, setTheme } = useTheme();
  useEffect(() => { if (!isConsoleStyle(theme)) setTheme('landscape'); }, []);
  return <ArcadeShell><ConsoleHome /></ArcadeShell>;
}
