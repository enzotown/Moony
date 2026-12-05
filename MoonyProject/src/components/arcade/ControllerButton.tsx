import { Gamepad2 } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { useGamepads } from '@/lib/gamepad';

export function ControllerButton() {
  const pads = useGamepads();
  const count = useRef(0);
  useEffect(() => { if (pads.length > count.current) toast.success(`Controller connected: ${pads[pads.length - 1]?.split('(')[0]}`); count.current = pads.length; }, [pads]);
  return <Button variant={pads.length ? 'default' : 'secondary'} size="icon" className="shrink-0 rounded-xl" aria-label="Connect controller" title={pads.length ? pads.join(', ') : 'Connect controller'}
    onClick={() => toast(pads.length ? `Connected: ${pads.join(', ')}` : 'Connect a controller', { description: pads.length ? 'Use the D-pad or stick to move and A to select.' : 'Plug in or pair your controller (Xbox, PlayStation, Razer Kishi…), then press any button.' })}>
    <Gamepad2 />
  </Button>;
}
