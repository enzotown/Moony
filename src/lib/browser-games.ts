import { queryOptions } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import velocity from '@/assets/velocity.png.asset.json';
import cryzen from '@/assets/cryzen-cover.jpg.asset.json';
import hexgl from '@/assets/hexgl-cover.jpg.asset.json';
import kirka from '@/assets/kirka-cover.jpg.asset.json';
import smashkarts from '@/assets/smashkarts-cover.jpg.asset.json';
import territorial from '@/assets/territorial-cover.jpg.asset.json';
import veck from '@/assets/veck-cover.jpg.asset.json';
import original2048 from '@/assets/original-2048.png.asset.json';
import { extraGames } from './extra-games';

export interface BrowserGame { id: string; title: string; genre: string; cover: string; embedUrl: string; description: string; developer: string; isNew?: boolean; externalOnly?: boolean; mini?: boolean; controller?: boolean; websiteLabel?: string }

export const gameCategories = ['Racing', 'Action', 'Puzzle', 'Arcade', 'Adventure', 'Sports', 'Multiplayer', 'Mini', 'Classic', 'Typing'] as const;

export const featuredGames: BrowserGame[] = [
  { id: 'velocity', title: 'Velocity', genre: 'Racing', cover: velocity.url, embedUrl: 'https://velocars.lovable.app/', developer: 'Enzo', description: 'Race, explore the city, build tracks in the studio and collect cars in this low-poly motor playground.' },
  { id: 'cryzen', title: 'Cryzen.io', genre: 'Action', cover: cryzen.url, embedUrl: 'https://cryzen.io/play', developer: 'Cryzen', description: 'Fast multiplayer first-person shooter with weapons, maps and daily rewards.' },
  { id: 'veck', title: 'Veck.io', genre: 'Multiplayer', cover: veck.url, embedUrl: 'https://veck.io/', developer: 'Legion Games', description: 'Blocky multiplayer shooter — join live team deathmatch and free-for-all rooms.' },
  { id: 'krunker', title: 'Krunker', genre: 'Action', cover: 'https://assets.krunker.io/promo/og_1200x630.jpg', embedUrl: 'https://krunker.io/', developer: 'Yendis', description: 'Fast-paced pixel first-person shooter with parkour movement and quick matches.' },
  { id: 'shellshockers', title: 'Shell Shockers', genre: 'Action', cover: 'https://www.shellshock.io/img/previewImage_shellShockers.webp', embedUrl: 'https://shellshock.io/', developer: 'Blue Wizard Digital', description: 'Egg-themed multiplayer shooter. Crack the competition!' },
  { id: 'bloxd', title: 'Bloxd.io', genre: 'Adventure', cover: 'https://bloxd.io/textures/miscImages/bloxd_io_free_online_games.jpg', embedUrl: 'https://bloxd.io/', developer: 'Bloxd', description: 'Block-building sandbox with parkour, survival and bed-wars modes.' },
  { id: 'skribbl', title: 'skribbl.io', genre: 'Multiplayer', cover: 'https://skribbl.io/img/thumbnail.png', embedUrl: 'https://skribbl.io/', developer: 'skribbl.io', description: 'Draw and guess words with friends in this multiplayer drawing game.' },
  { id: 'smashkarts', title: 'Smash Karts', genre: 'Racing', cover: smashkarts.url, embedUrl: 'https://smashkarts.io/', developer: 'Tall Team', description: 'Multiplayer kart battle arena — drive, grab weapons and blast rivals.' },
  { id: 'diep', title: 'Diep.io', genre: 'Arcade', cover: '', embedUrl: 'https://diep.io/', developer: 'Zeach', description: 'Upgrade your tank and battle other players in a shape-filled arena.' },
  { id: 'territorial', title: 'Territorial.io', genre: 'Puzzle', cover: territorial.url, embedUrl: 'https://territorial.io/', developer: 'David Tschacher', description: 'Strategy game of conquering land against other players.' },
  { id: 'zombsroyale', title: 'ZombsRoyale.io', genre: 'Action', cover: '', embedUrl: 'https://zombsroyale.io/', developer: 'End Game', description: '2D battle royale — loot, build and be the last one standing.' },
  { id: 'polytrack', title: 'PolyTrack', genre: 'Racing', cover: 'https://www.kodub.com/apps/polytrack/image', embedUrl: 'https://www.kodub.com/apps/polytrack', developer: 'Kodub', externalOnly: true, description: 'Low-poly time-trial racer with loops, jumps and a full track editor.' },
  { id: 'slowroads', title: 'Slow Roads', genre: 'Racing', cover: 'https://slowroads.io/meta-autumn-02c.jpg', embedUrl: 'https://slowroads.io/', developer: 'anslo', description: 'Relaxing endless drive through procedurally generated scenery.' },
  { id: 'hexgl', title: 'HexGL', genre: 'Racing', cover: hexgl.url, embedUrl: 'https://hexgl.bkcore.com/play/', developer: 'BKcore', description: 'Futuristic anti-gravity racing at breakneck speed.' },
  { id: 'kirka', title: 'Kirka.io', genre: 'Action', cover: kirka.url, embedUrl: 'https://kirka.io/', developer: 'Kirka', description: 'Voxel multiplayer shooter with ranked modes and custom skins.' },
  { id: 'evio', title: 'EV.IO', genre: 'Action', cover: 'https://ev.io/themes/ev/images/ev-io-og-image.png', embedUrl: 'https://ev.io/', developer: 'Addicting Games', description: 'Sci-fi arena shooter with jetpack-fast movement.' },
  { id: 'venge', title: 'Venge.io', genre: 'Action', cover: 'https://venge.io/thumbnail.jpg', embedUrl: 'https://venge.io/', developer: 'Venge', description: 'Team shooter with abilities, cards and capture-point modes.' },
  { id: 'deadshot', title: 'Deadshot.io', genre: 'Action', cover: 'https://deadshot.io/promo/thumbnail.png', embedUrl: 'https://deadshot.io/', developer: 'Deadshot', description: 'Quick-scope sniper and rifle FPS in your browser.' },
  { id: 'narrowone', title: 'Narrow One', genre: 'Multiplayer', cover: 'https://narrow.one/static/img/thumb.png', embedUrl: 'https://narrow.one/', developer: 'Pelican Party', description: 'Medieval capture-the-flag archery battles.' },
  { id: 'buildroyale', title: 'BuildRoyale.io', genre: 'Action', cover: 'https://buildroyale.io/buildart/thumbnail.png', embedUrl: 'https://buildroyale.io/', developer: 'BuildRoyale', description: 'Top-down battle royale where you build walls to survive.' },
  { id: 'littlebigsnake', title: 'Little Big Snake', genre: 'Arcade', cover: 'https://littlebigsnake.com/img/sharing_img.png', embedUrl: 'https://littlebigsnake.com/', developer: 'Little Big Snake', description: 'Grow the biggest snake — or fly as a bug — in this arena game.' },
  { id: 'mope', title: 'Mope.io', genre: 'Arcade', cover: 'https://mope.io/assets/promo.webp', embedUrl: 'https://mope.io/', developer: 'Mope', description: 'Evolve from a mouse to the top of the food chain.' },
  { id: 'yohoho', title: 'YoHoHo.io', genre: 'Adventure', cover: 'https://yohoho.io/img/banner1200x630.jpg', embedUrl: 'https://yohoho.io/', developer: 'Yohoho', description: 'Pirate battle royale — grab gold and be the last one sailing.' },
  { id: 'taming', title: 'Taming.io', genre: 'Adventure', cover: 'https://taming.io/img/banner.png', embedUrl: 'https://taming.io/', developer: 'Taming', description: 'Survive, build a base and tame pets to fight beside you.' },
  { id: 'tribals', title: 'Tribals.io', genre: 'Adventure', cover: 'https://tribals.io/Thumbnail.jpg', embedUrl: 'https://tribals.io/', developer: 'Tribals', description: 'Craft, build and battle in a 3D survival sandbox.' },
  { id: 'slither', title: 'Slither.io', genre: 'Arcade', cover: '', embedUrl: 'https://slither.io/', developer: 'Lowtech Studios', isNew: true, description: 'Eat glowing orbs and grow the longest snake on the server.' },
  { id: 'paperio', title: 'Paper.io', genre: 'Arcade', cover: '', embedUrl: 'https://paper-io.com/', developer: 'Voodoo', isNew: true, description: 'Claim territory by drawing loops — don\'t get cut off!' },
  { id: 'holeio', title: 'Hole.io', genre: 'Arcade', cover: '', embedUrl: 'https://hole-io.com/', developer: 'Voodoo', isNew: true, description: 'Swallow the city as a growing black hole.' },
  { id: 'lordz', title: 'Lordz.io', genre: 'Multiplayer', cover: '', embedUrl: 'https://lordz.io/', developer: 'Lordz', isNew: true, description: 'Build an army and conquer the kingdom.' },
  { id: 'wings', title: 'Wings.io', genre: 'Action', cover: '', embedUrl: 'https://wings.io/', developer: 'Wings', isNew: true, description: 'Plane dogfights in a big online arena.' },
  { id: 'defly', title: 'Defly.io', genre: 'Multiplayer', cover: '', embedUrl: 'https://defly.io/', developer: 'Defly', isNew: true, description: 'Fly a copter, build walls and capture zones with your team.' },
  { id: 'powerline', title: 'Powerline.io', genre: 'Arcade', cover: '', embedUrl: 'https://powerline.io/', developer: 'Powerline', isNew: true, description: 'Neon snake racing — boost close to others for speed.' },
  { id: 'gats', title: 'Gats.io', genre: 'Action', cover: '', embedUrl: 'https://gats.io/', developer: 'Gats', isNew: true, description: 'Top-down tactical shooter with loadouts and perks.' },
  { id: 'repuls', title: 'Repuls.io', genre: 'Action', cover: '', embedUrl: 'https://repuls.io/', developer: 'Docski', isNew: true, description: 'Futuristic FPS with vehicles, jetpacks and big maps.' },
  { id: 'stabfish', title: 'Stabfish.io', genre: 'Arcade', cover: '', embedUrl: 'https://stabfish.io/', developer: 'Stabfish', isNew: true, description: 'Be a sword fish and stab your way to the top.' },
  { id: 'wormate', title: 'Wormate.io', genre: 'Arcade', cover: '', embedUrl: 'https://wormate.io/', developer: 'Wormate', isNew: true, description: 'Sweet worm battles full of candy.' },
  { id: 'lolbeans', title: 'LOLBeans', genre: 'Multiplayer', cover: '', embedUrl: 'https://lolbeans.io/', developer: 'LOLBeans', isNew: true, description: 'Obstacle-course party races against other beans.' },
  { id: 'g2048', title: '2048', genre: 'Classic', cover: original2048.url, embedUrl: 'https://gabrielecirulli.github.io/2048/', developer: 'Gabriele Cirulli', isNew: true, description: 'The original open-source classic. Slide tiles and merge numbers to reach 2048.' },
  { id: 'minecraft', title: 'Minecraft (Eaglercraft)', genre: 'Adventure', cover: '', embedUrl: 'https://eaglercraft.com/play', developer: 'Eaglercraft', externalOnly: true, isNew: true, description: 'Classic block-building survival running in the browser through Eaglercraft.' },
  { id: 'agario', title: 'Agar.io', genre: 'Arcade', cover: '', embedUrl: 'https://agar.io/', developer: 'Miniclip', isNew: true, description: 'Eat cells, grow huge and dodge bigger players.' },
  { id: 'sploop', title: 'Sploop.io', genre: 'Adventure', cover: '', embedUrl: 'https://sploop.io/', developer: 'Sploop', isNew: true, description: 'Gather, build and raid in a fast survival arena.' },
  { id: 'zombsio', title: 'Zombs.io', genre: 'Adventure', cover: '', embedUrl: 'https://zombs.io/', developer: 'End Game', isNew: true, description: 'Build a base with friends and survive zombie nights.' },
  { id: '1v1lol', title: '1v1.LOL', genre: 'Action', cover: '', embedUrl: 'https://1v1.lol/', developer: 'Lior Alterman', isNew: true, description: 'Build-and-shoot battles in quick 1v1 and battle royale modes.' },
  { id: 'shapez', title: 'shapez', genre: 'Puzzle', cover: '', embedUrl: 'https://shapez.io/', developer: 'tobspr', isNew: true, description: 'Build factories that cut, paint and combine shapes.' },
  { id: 'florr', title: 'Florr.io', genre: 'Arcade', cover: '', embedUrl: 'https://florr.io/', developer: 'M28', externalOnly: true, isNew: true, description: 'Grow a flower and collect petals in a cute arena.' },
  { id: 'starve', title: 'Starve.io', genre: 'Adventure', cover: '', embedUrl: 'https://starve.io/', developer: 'Starve', externalOnly: true, isNew: true, description: 'Survive winter nights by crafting, eating and keeping warm.' },
  { id: 'moomoo', title: 'MooMoo.io', genre: 'Adventure', cover: '', embedUrl: 'https://moomoo.io/', developer: 'MooMoo', externalOnly: true, isNew: true, description: 'Farm resources, build defenses and battle other tribes.' },
  ...extraGames,
];

export const miniGameList: BrowserGame[] = [
  { id: 'moon-marks', title: 'Moon Marks', genre: 'Mini', cover: '', embedUrl: '', developer: 'Moony', mini: true, controller: true, description: 'Three in a row against Moony. Moons vs stars.' },
  { id: 'stack-drop', title: 'Stack Drop', genre: 'Mini', cover: '', embedUrl: '', developer: 'Moony', mini: true, controller: true, description: 'Rotate falling blocks and clear full lines.' },
  { id: 'chomp-run', title: 'Chomp Run', genre: 'Mini', cover: '', embedUrl: '', developer: 'Moony', mini: true, controller: true, description: 'Munch every dot in the maze before the ghosts catch you.' },
  { id: 'neon-noodle', title: 'Neon Noodle', genre: 'Mini', cover: '', embedUrl: '', developer: 'Moony', mini: true, controller: true, description: 'Eat stars, grow longer and never bite your tail.' },
  { id: 'paddle-duel', title: 'Paddle Duel', genre: 'Mini', cover: '', embedUrl: '', developer: 'Moony', mini: true, controller: true, description: 'Classic paddle tennis against the Moony bot.' },
];

export const allBuiltInGames = () => [...featuredGames, ...miniGameList];

export const browserGamesQuery = queryOptions({
  queryKey: ['browser-games'],
  queryFn: async (): Promise<BrowserGame[]> => {
    const [{ data }, { data: hidden }] = await Promise.all([supabase.from('published_games').select('id,title,genre,description,embed_url,cover_url,created_at,studio_name').eq('status', 'approved').order('created_at', { ascending: false }).limit(200), supabase.from('hidden_games').select('game_id')]);
    const off = new Set((hidden ?? []).map(h => h.game_id));
    const community = (data ?? []).map(g => ({ id: g.id, title: g.title, genre: g.genre, description: g.description, embedUrl: g.embed_url, cover: g.cover_url || velocity.url, developer: g.studio_name || 'Moony developer', isNew: true }));
    return [...featuredGames, ...miniGameList, ...community].filter(g => !off.has(g.id));
  },
});
