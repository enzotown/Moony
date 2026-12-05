import { Link } from '@tanstack/react-router';
import { Home, Gamepad2, Cloud, Monitor, Smartphone, LogOut } from 'lucide-react';
import { Logo } from '@/components/launcher/Logo';
import { Button } from '@/components/ui/button';
import { ControllerButton } from './ControllerButton';
import { SoundButton } from './SoundButton';
import { useTheme } from '@/lib/theme';

export function ConsoleToolbar() {
  const { theme, setTheme } = useTheme();
  return <header className="console-toolbar border-b border-border bg-background text-foreground">
    <Link to="/" search={{}} className="flex items-center gap-2" aria-label="Moony home"><Logo className="h-8 w-10" /><span className="font-display text-xl">moony<span className="text-primary">.</span></span></Link>
    <nav className="flex items-center gap-1" aria-label="Console navigation">
      <Button asChild variant="ghost" size="icon" title="Home"><Link to="/" search={{}} aria-label="Home"><Home /></Link></Button>
      <Button asChild variant="ghost" size="icon" title="Controller games"><Link to="/controllers" aria-label="Controller games"><Gamepad2 /></Link></Button>
      <Button asChild variant="ghost" size="icon" title="Cloud gaming"><Link to="/cloud-gaming" aria-label="Cloud gaming"><Cloud /></Link></Button>
    </nav>
    <div className="ml-auto flex items-center gap-1">
      <div className="flex rounded-md border border-border p-0.5" aria-label="Console style">
        <Button size="icon" variant={theme === 'landscape' ? 'default' : 'ghost'} onClick={() => setTheme('landscape')} aria-label="Landscape style" title="Landscape style" aria-pressed={theme === 'landscape'}><Monitor /></Button>
        <Button size="icon" variant={theme === 'portrait' ? 'default' : 'ghost'} onClick={() => setTheme('portrait')} aria-label="Portrait style" title="Portrait style" aria-pressed={theme === 'portrait'}><Smartphone /></Button>
      </div>
      <SoundButton /><ControllerButton />
      <Button variant="ghost" size="icon" onClick={() => setTheme('moony')} aria-label="Exit console style" title="Exit console style"><LogOut /></Button>
    </div>
  </header>;
}