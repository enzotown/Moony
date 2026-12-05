import openfront from '@/assets/openfront-gsw.webp.asset.json';
import archers from '@/assets/ragdoll-archers.webp.asset.json';
import words from '@/assets/words-of-wonders.webp.asset.json';
import mahjong from '@/assets/mahjongg-solitaire.webp.asset.json';
import buildnow from '@/assets/buildnow-gg.webp.asset.json';
import traffic from '@/assets/traffic-rider-vvq.webp.asset.json';
import pool from '@/assets/8-ball-pool-billiards-multiplayer.webp.asset.json';
import bullet from '@/assets/bullet-force-multiplayer.webp.asset.json';
import merge from '@/assets/mergest-kingdom.webp.asset.json';
import hidden from '@/assets/hidden-objects.webp.asset.json';
import astray from '@/assets/astray.png.asset.json';
import bird from '@/assets/clumsy-bird.png.asset.json';
import monkeytype from '@/assets/monkeytype.png.asset.json';
import type { BrowserGame } from './browser-games';

// Publisher-hosted games remain outbound links: a listing is not permission to redistribute.
const publisherGames = [
  ['openfront-gsw', 'OpenFront', 'Multiplayer', openfront.url, 'Conquer territory in a multiplayer strategy world.'],
  ['ragdoll-archers', 'Ragdoll Archers', 'Action', archers.url, 'Physics-driven archery battles with lively ragdoll opponents.'],
  ['words-of-wonders', 'Words of Wonders', 'Puzzle', words.url, 'Connect letters and discover words across crossword puzzles.'],
  ['mahjongg-solitaire', 'Mahjongg Solitaire', 'Classic', mahjong.url, 'Match pairs and clear a classic mahjong board.'],
  ['buildnow-gg', 'BuildNow GG', 'Action', buildnow.url, 'Practice building and shooting in competitive arenas.'],
  ['traffic-rider-vvq', 'Traffic Rider', 'Racing', traffic.url, 'Ride through traffic in a motorcycle racing game.'],
  ['8-ball-pool-billiards-multiplayer', '8 Ball Pool Billiards', 'Sports', pool.url, 'Line up your next shot on the billiards table.'],
  ['bullet-force-multiplayer', 'Bullet Force', 'Action', bullet.url, 'Multiplayer first-person combat with customizable loadouts.'],
  ['mergest-kingdom', 'Mergest Kingdom', 'Puzzle', merge.url, 'Combine objects and grow a fantasy kingdom.'],
  ['hidden-objects', 'Hidden Objects', 'Puzzle', hidden.url, 'Find the little details hidden in illustrated scenes.'],
] as const;
export const extraGames: BrowserGame[] = [
  ...publisherGames.map(([id, title, genre, cover, description]) => ({ id, title, genre, cover, description, embedUrl: `https://www.crazygames.com/game/${id}`, developer: 'See publisher credits on CrazyGames', externalOnly: true, websiteLabel: 'Play on CrazyGames', isNew: true })),
  { id: 'astray', title: 'Astray', genre: 'Classic', cover: astray.url, embedUrl: 'https://wwwtyro.github.io/Astray/', developer: 'Rye Terrell', isNew: true, description: 'Roll through a 3D maze in this open-source browser classic.' },
  { id: 'clumsy-bird', title: 'Clumsy Bird', genre: 'Classic', cover: bird.url, embedUrl: 'https://ellisonleao.github.io/clumsy-bird/', developer: 'Ellison Leão', isNew: true, description: 'Flap through the gaps in this open-source pixel arcade game.' },
  { id: 'monkeytype', title: 'Monkeytype', genre: 'Typing', cover: monkeytype.url, embedUrl: 'https://monkeytype.com/', developer: 'Monkeytype', externalOnly: true, websiteLabel: 'Open Monkeytype', isNew: true, description: 'A focused typing test with customizable modes, speed and accuracy results.' },
  { id: 'freeciv', title: 'Freeciv-web', genre: 'Classic', cover: '', embedUrl: 'https://freecivweb.org/', developer: 'Freeciv-web contributors', externalOnly: true, websiteLabel: 'Play on Freeciv-web', isNew: true, description: 'Build a civilization in this free, open-source turn-based strategy game.' },
  { id: 'little-alchemy-2', title: 'Little Alchemy 2', genre: 'Puzzle', cover: '', embedUrl: 'https://littlealchemy2.com/', developer: 'Recloak', externalOnly: true, websiteLabel: 'Play on Little Alchemy 2', isNew: true, description: 'Combine elements and discover hundreds of surprising creations.' },
  { id: 'gta-vice-city-official', title: 'GTA: Vice City — Official edition', genre: 'Adventure', cover: '', embedUrl: 'https://www.rockstargames.com/GTATrilogy', developer: 'Rockstar Games', externalOnly: true, websiteLabel: 'View official edition', isNew: true, description: 'Vice City is part of Rockstar’s paid Definitive Edition trilogy. This is an official product link, not a browser game or a Moony stream.' },
];
