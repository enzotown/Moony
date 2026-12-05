import { createContext } from "react";
import type { Game } from "./games";

export interface Download {
  id: string;
  gameId: string;
  progress: number;
  speedMBs: number;
  paused: boolean;
}

export interface LauncherContextValue {
  downloads: Download[];
  statusOf: (game: Game) => Game["status"];
  play: (game: Game) => void;
  install: (game: Game) => void;
  togglePause: (id: string) => void;
  cancel: (id: string) => void;
  startCloud: (game?: Game) => void;
}

// Separate context identity from the provider's hot-reloaded component module.
export const LauncherCtx = createContext<LauncherContextValue | null>(null);