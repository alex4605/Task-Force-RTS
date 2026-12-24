import { useEffect } from 'react';
import type { GameEngine } from './game/engine';
import type { Vector2D } from './types/game';

/** Dev builds only: hooks for the automated playtest and profiling scripts. */
export function useDevHooks(engine: GameEngine, moveCamera: (p: Vector2D) => void) {
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const w = window as unknown as { __engine?: unknown; __camera?: (p: Vector2D) => void };
    w.__engine = engine;
    w.__camera = (p: Vector2D) => moveCamera({ ...p });
  }, [engine, moveCamera]);
}
