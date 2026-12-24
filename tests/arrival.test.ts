import { describe, expect, it } from 'vitest';
import type { Era } from '../src/types/game';
import { newBattle, shipsStuckSailingTo } from './sim';

/** Battles in which a ship ordered inland used to mill about off the beach instead of stopping there. */
const CASES: [Era, number, string][] = [
  ['era3', 115, 'a battleship circling her last waypoint'],
  ['era5', 103, 'a submarine kept out of the shallows her destination lies in'],
  ['era4', 115, 'a river boat at the edge of a river mouth'],
  ['era5', 107, 'a landing ship replanning at the water\'s edge'],
];

describe('a fleet ordered inland stops off the coast', () => {
  it.each(CASES)('%s, seed %i: %s', (era, seed) => {
    const engine = newBattle(era, seed);
    expect(shipsStuckSailingTo(engine, { x: engine.worldSize * 0.85, y: engine.worldSize * 0.15 })).toEqual([]);
  });
});
