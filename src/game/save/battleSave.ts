import type { Era } from '../../types/game';
import type { GameEngine } from '../engine';
import type { TerrainMap } from '../terrain/terrainMap';
import { Encoded, decodeGraph, encodeGraph } from './graphCodec';

/** Rebuilt from the map seed on loading, or worthless a moment later. */
const NOT_SAVED: ReadonlySet<string> = new Set([
  'terrainCache',
  'navGrid',
  'shipBaseStats',
  // Rounds of a salvo still to be fired: at most a few seconds' worth, held as functions
  'scheduledActions',
]);

/** Engine members with methods of their own: their data goes back into the engine's own instance. */
const INSTANCES: Record<string, ReadonlySet<string>> = {
  economy: new Set(),
  forceLedger: new Set(),
  alliedOps: new Set(['host']),
};

export interface BattleSave {
  sector: number;
  era: Era;
  mapSeed: number;
  /** Fingerprint of the terrain the battle was fought on. */
  terrain: number;
  state: Encoded;
}

type Fields = Record<string, unknown>;

const withoutKeys = (o: object, skip: ReadonlySet<string>): Fields => Object.fromEntries(Object.entries(o).filter(([k]) => !skip.has(k)));

function terrainFingerprint(map: TerrainMap): number {
  let h = 2166136261;
  for (let i = 0; i < map.type.length; i++) {
    h = Math.imul(h ^ map.type[i], 16777619);
    h = Math.imul(h ^ Math.round(map.depth[i] * 100), 16777619);
  }
  return h >>> 0;
}

/** True while rounds of a salvo are still to be fired; a save made now would lose them. */
export const isMidSalvo = (engine: GameEngine): boolean =>
  ((engine as unknown as Fields).scheduledActions as unknown[]).length > 0;

export function captureBattle(engine: GameEngine): BattleSave {
  const state = withoutKeys(engine, NOT_SAVED);
  for (const [key, skip] of Object.entries(INSTANCES)) state[key] = withoutKeys(state[key] as object, skip);
  return {
    sector: engine.sectorNumber,
    era: engine.era,
    mapSeed: engine.mapSeed,
    terrain: terrainFingerprint(engine.terrain),
    state: encodeGraph(state),
  };
}

/**
 * Puts the engine back into a saved battle, paused. False when this version of the game draws the
 * save's map differently: the battle cannot go on, and the engine is left on a fresh one.
 */
export function restoreBattle(engine: GameEngine, save: BattleSave): boolean {
  engine.loadSector(save.sector, save.era, save.mapSeed);
  if (terrainFingerprint(engine.terrain) !== save.terrain) return false;
  const live = engine as unknown as Fields;
  // The terrain and the navigation grid were built for this very array
  const islands = engine.islands;
  const versions = [engine.islandsVersion, engine.combatLogsVersion];
  for (const [key, value] of Object.entries(decodeGraph(save.state) as Fields)) {
    if (key in INSTANCES) Object.assign(live[key] as object, value);
    else live[key] = value;
  }
  islands.splice(0, islands.length, ...engine.islands);
  engine.islands = islands;
  // The screen compares these with what it last drew
  engine.islandsVersion = Math.max(versions[0], engine.islandsVersion) + 1;
  engine.combatLogsVersion = Math.max(versions[1], engine.combatLogsVersion) + 1;
  // Normally switched off by a scheduled action
  for (const u of engine.groundUnits) u.isCounterBatteryFiring = false;
  engine.isPaused = true;
  return true;
}
