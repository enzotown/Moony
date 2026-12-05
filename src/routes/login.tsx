import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';
import { ArcadeShell } from '@/components/arcade/ArcadeShell';
import { AuthCard } from '@/components/dev/AuthCard';
import { useSession } from '@/components/dev/useSession';

export const Route = createFileRoute('/login')({
  head: () => ({ meta: [{ title: 'Log in — Moony' }, { name: 'description', content: 'Log in to Moony to comment on games and save your favorites.' }, { property: 'og:title', content: 'Log in — Moony' }, { property: 'og:description', content: 'Log in to Moony to comment on games.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }] }),
  component: LoginPage,
});

function LoginPage() {
  const { session } = useSession();
  const navigate = useNavigate();
  useEffect(() => { if (session) navigate({ to: '/', search: {} }); }, [session]);
  return <ArcadeShell><div className="px-4 py-16"><AuthCard title="Log in to Moony" /><p className="mt-4 text-center text-sm"><Link to="/" search={{}} className="text-primary">Back to games</Link></p></div></ArcadeShell>;
}
