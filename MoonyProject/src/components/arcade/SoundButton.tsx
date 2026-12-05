import { Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useHubSound } from '@/lib/hub-audio';
export function SoundButton() {
  const { sound, toggleSound } = useHubSound();
  return <Button variant="ghost" size="icon" onClick={toggleSound} aria-label={sound ? 'Mute launch sounds' : 'Enable launch sounds'} title={sound ? 'Mute launch sounds' : 'Enable launch sounds'} aria-pressed={sound}>{sound ? <Volume2 /> : <VolumeX />}</Button>;
}