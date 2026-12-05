import roblox from '@/assets/roblox-cover.jpg.asset.json';
import robloxIcon from '@/assets/roblox.png.asset.json';
import adoptme from '@/assets/adoptme.png.asset.json';
import rivals from '@/assets/rivals.png.asset.json';
import doors from '@/assets/doors.png.asset.json';
import cs2 from '@/assets/cs2.jpg.asset.json';
import dota2 from '@/assets/dota2.jpg.asset.json';
import stardew from '@/assets/stardew.jpg.asset.json';
import terraria from '@/assets/terraria.jpg.asset.json';
import apex from '@/assets/apex.jpg.asset.json';
import portal2 from '@/assets/portal2.jpg.asset.json';
import velocity from '@/assets/velocity.png.asset.json';
import cs2Hero from '@/assets/cs2-hero.jpg.asset.json';

export type GameStatus = 'installed' | 'cloud' | 'available';
export interface Game {
  id: string; title: string; genre: string; cover: string; hero?: string; icon?: string;
  status: GameStatus; platform: string; sizeGB: number; hoursPlayed: number;
  lastPlayed?: string; cloudReady: boolean; steamAppId?: number; officialUrl: string; embedUrl?: string;
}
const robloxGame = (id: string, title: string, genre: string, cover: string, placeId?: number): Game => ({
  id, title, genre, cover, status: 'cloud', platform: 'Roblox', sizeGB: 0, hoursPlayed: 0, cloudReady: true,
  officialUrl: placeId ? `https://www.roblox.com/games/${placeId}` : 'https://www.roblox.com/',
});
const steamGame = (id: string, title: string, genre: string, cover: string, steamAppId: number): Game => ({
  id, title, genre, cover, steamAppId, status: 'available', platform: 'Steam', sizeGB: 0, hoursPlayed: 0,
  cloudReady: false, officialUrl: `https://store.steampowered.com/app/${steamAppId}/`,
});
// Official artwork; cloudReady identifies demonstration previews, not licensed streaming availability.
export const games: Game[] = [
  { id: 'velocity', title: 'Velocity', genre: 'Racing', cover: velocity.url, hero: velocity.url, status: 'cloud', platform: 'Browser', sizeGB: 0, hoursPlayed: 0, cloudReady: false, officialUrl: 'https://velocars.lovable.app/', embedUrl: 'https://velocars.lovable.app/' },
  { ...robloxGame('roblox', 'Roblox', 'Social Adventure', roblox.url), hero: roblox.url, icon: robloxIcon.url },
  robloxGame('rivals', 'RIVALS', 'Action Shooter', rivals.url, 17625359962),
  robloxGame('doors', 'DOORS', 'Horror Adventure', doors.url, 6516141723),
  robloxGame('adopt-me', 'Adopt Me!', 'Social Adventure', adoptme.url, 920587237),
  { ...steamGame('counter-strike-2', 'Counter-Strike 2', 'Tactical Shooter', cs2.url, 730), hero: cs2Hero.url },
  steamGame('dota-2', 'Dota 2', 'Strategy', dota2.url, 570),
  steamGame('stardew-valley', 'Stardew Valley', 'Simulation', stardew.url, 413150),
  steamGame('terraria', 'Terraria', 'Survival Adventure', terraria.url, 105600),
  steamGame('apex-legends', 'Apex Legends', 'Battle Royale', apex.url, 1172470),
  steamGame('portal-2', 'Portal 2', 'Puzzle', portal2.url, 620),
];
export const getGame = (id: string) => games.find(g => g.id === id);
export const recommendedGames = games.filter(game => game.platform !== 'Roblox' || game.id === 'roblox');
export const browserGames = games.filter(game => game.embedUrl);
export const statusLabel: Record<GameStatus, string> = { installed: 'Installed', cloud: 'Cloud preview', available: 'Steam' };
