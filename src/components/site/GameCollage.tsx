import { games } from '@/lib/games';

export function GameCollage() {
  return <div aria-hidden="true" className="game-collage absolute inset-0 overflow-hidden bg-media-shade">
    <div className="game-collage-grid">{[...games.slice(1), ...games.slice(1)].map((game, index) => <img key={`${game.id}-${index}`} src={game.cover} alt="" width={240} height={300} className="game-collage-tile" />)}</div>
    <div className="absolute inset-0 bg-media-shade/65" />
  </div>;
}
