import logo from '@/assets/moony-logo-clear.png.asset.json';

export function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return <img src={logo.url} width={913} height={572} className={`${className} object-contain`} alt="Moony" />;
}
