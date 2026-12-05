import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Gamepad2 } from 'lucide-react';
import { browserGamesQuery } from '@/lib/browser-games';
import { controllerGames, isConsoleStyle } from '@/lib/hub-state';
import { useTheme } from '@/lib/theme';
import { ArcadeShell } from '@/components/arcade/ArcadeShell';
import { ConsoleHome } from '@/components/arcade/ConsoleHome';
import { GameTile } from '@/components/arcade/GameTile';
import { ControllerButton } from '@/components/arcade/ControllerButton';
export const Route = createFileRoute('/controllers')({
  loader: ({ context }) => context.queryClient.ensureQueryData(browserGamesQuery),
  head: () => ({ meta: [{ title: 'Controller-supported games — Moony' }, { name: 'description', content: 'Play Moony mini games with a controller, including Standard Gamepad devices such as Razer Kishi.' }, { property: 'og:title', content: 'Controller-supported games — Moony' }, { property: 'og:description', content: 'A collection of Moony games with built-in controller input.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: ControllerPage,
});
function ControllerPage() {
  const { data } = useSuspenseQuery(browserGamesQuery);
  const { theme } = useTheme();
  return <ArcadeShell>{isConsoleStyle(theme) ? <ConsoleHome controllersOnly /> : <div className="px-5 py-8 sm:px-8"><div className="mb-8 flex items-center gap-3"><Gamepad2 className="h-8 w-8 text-primary" /><h1 className="font-display text-3xl">Controller games</h1><div className="ml-auto"><ControllerButton /></div></div><div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{controllerGames(data).map(game => <GameTile key={game.id} game={game} />)}</div></div>}</ArcadeShell>;
}