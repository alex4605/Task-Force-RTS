import { Era, Island, Ship, Vector2D } from '../types/game';
import { dist } from './procedural';
import { rng } from './terrain/noise';

/**
 * Where a battle's islands and fleets lie, drawn from the map seed: the same seed always gives the
 * same map. Our base stays in the south-west and the enemy fleet comes from the north, as the rest
 * of the game expects; everything between them is placed afresh for each battle.
 *
 * On the Cold War maps the mainland's cities, rivers and roads are real geography and stay put; the
 * coastline, the two offshore islands, the strongholds and the fleets change.
 */
export interface MapLayout {
  /** Island centres: the four Pacific island groups, or the two islands off the mainland. */
  islands: Vector2D[];
  enemyFleet: Vector2D;
  /** Open water ahead of the enemy fleet, where its submarine lies in wait. */
  submarineStation: Vector2D;
}

export const MAX_MAP_SEED = 99999;
export const randomMapSeed = (): number => 1 + Math.floor(Math.random() * MAX_MAP_SEED);

export const FRIENDLY_BASE: Vector2D = { x: 2000, y: 12400 };
export const PLAYER_FLEET: Vector2D = { x: 2600, y: 11400 };
/** Sizes of the Pacific island groups, in the order of their names. */
export const ATOLL_RADII = [1250, 1180, 1350, 1120];
export const OUTER_ISLAND_RADII = [520, 460];

/** Seed of each atoll's shape; its long axis follows from it. */
export const atollSeed = (mapSeed: number, index: number): number => mapSeed + index * 137;
export const atollAxis = (seed: number): number => ((seed * 1.618) % 1) * Math.PI * 2;

/** The atoll's outline as an ellipse a little larger than the real, ragged coast. */
function outline(center: Vector2D, radius: number, axis: number): Vector2D[] {
  return Array.from({ length: 24 }, (_, k) => {
    const a = (k / 24) * Math.PI * 2;
    const lx = Math.cos(a) * radius * 1.25 * 1.22;
    const ly = Math.sin(a) * radius * 0.78 * 1.22;
    return { x: center.x + lx * Math.cos(axis) - ly * Math.sin(axis), y: center.y + lx * Math.sin(axis) + ly * Math.cos(axis) };
  });
}

const gap = (a: Vector2D[], b: Vector2D[]): number => Math.min(...a.map((p) => Math.min(...b.map((q) => dist(p, q)))));

function pacificLayout(mapSeed: number, worldSize: number): MapLayout {
  const rand = rng(mapSeed * 7919);
  const between = (lo: number, hi: number) => lo + rand() * (hi - lo);
  for (let attempt = 0; attempt < 400; attempt++) {
    const enemyFleet = { x: between(10300, 12000), y: between(1800, 3400) };
    const islands: Vector2D[] = [];
    const outlines: Vector2D[][] = [];
    // The first island is the campaign's first objective, the one nearest our base
    let nearest = 0;
    for (let i = 0; i < ATOLL_RADII.length; i++) {
      const axis = atollAxis(atollSeed(mapSeed, i));
      for (let tries = 0; tries < 60 && islands.length === i; tries++) {
        const bearing = between(0, Math.PI / 2);
        const range = i === 0 ? between(4400, 5400) : 0;
        const c =
          i === 0
            ? { x: FRIENDLY_BASE.x + Math.cos(bearing) * range, y: FRIENDLY_BASE.y - Math.sin(bearing) * range }
            : { x: between(2000, worldSize - 2000), y: between(2000, worldSize - 2000) };
        if (i > 0 && dist(c, FRIENDLY_BASE) < nearest) continue;
        const o = outline(c, ATOLL_RADII[i], axis);
        if (o.some((p) => p.x < 600 || p.y < 600 || p.x > worldSize - 600 || p.y > worldSize - 600)) continue;
        if (o.some((p) => dist(p, FRIENDLY_BASE) < 2700 || dist(p, PLAYER_FLEET) < 2000 || dist(p, enemyFleet) < 1100)) continue;
        if (outlines.some((other) => gap(o, other) < 600)) continue;
        if (i === 0) nearest = dist(c, FRIENDLY_BASE);
        islands.push(c);
        outlines.push(o);
      }
      if (islands.length === i) break;
    }
    if (islands.length < ATOLL_RADII.length) continue;
    for (let tries = 0; tries < 200; tries++) {
      const p = { x: between(4500, 9500), y: between(4500, 9500) };
      if (islands.every((c, i) => dist(p, c) > ATOLL_RADII[i] * 1.7) && dist(p, PLAYER_FLEET) > 4200) {
        return { islands, enemyFleet, submarineStation: p };
      }
    }
  }
  throw new Error(`No Pacific layout for map seed ${mapSeed}`);
}

function mainlandLayout(mapSeed: number): MapLayout {
  const rand = rng(mapSeed * 7919);
  const between = (lo: number, hi: number) => lo + rand() * (hi - lo);
  // The gulf is about 4900 wide: ships can pass on both sides of either island
  const islands = [
    { x: between(1500, 3750), y: between(7300, 8700) },
    { x: between(1500, 3750), y: between(4400, 6000) },
  ];
  const enemyFleet = { x: between(2600, 3900), y: between(1400, 2100) };
  // Between the enemy fleet and the northern island
  const submarineStation = { x: between(1800, 3800), y: Math.max(enemyFleet.y + 1300, islands[1].y - between(1000, 1500)) };
  return { islands, enemyFleet, submarineStation };
}

export function planMap(era: Era, mapSeed: number, worldSize: number): MapLayout {
  return era === 'era1' || era === 'era2' ? pacificLayout(mapSeed, worldSize) : mainlandLayout(mapSeed);
}

/** The spine and forest of an offshore island, relative to its centre (running south-west to north-east). */
const OUTER_ISLAND_LAND = [
  {
    key: 'wonsan',
    spine: [[-200, 250], [0, 0], [200, -250]],
    ridge: { width: 140, height: 195 },
    forest: [[-150, 300], [50, 100], [250, -200], [150, -300], [-50, -50], [-250, 200]],
    density: 0.9,
    biome: 'rainforest',
  },
  {
    key: 'chodo',
    spine: [[-150, 200], [0, 0], [150, -200]],
    ridge: { width: 130, height: 180 },
    forest: [[-100, 250], [50, 50], [200, -150], [100, -250], [-50, -50], [-200, 150]],
    density: 0.88,
    biome: 'palms',
  },
] as const;

/** Lays the ridge and the forest belt over an offshore island; which way they run depends on the seed. */
export function addOuterIslandLand(isl: Island, index: 0 | 1, peak: string, mapSeed: number): void {
  const land = OUTER_ISLAND_LAND[index];
  const flip = rng(mapSeed * 31 + index)() < 0.5 ? 1 : -1;
  const at = ([dx, dy]: readonly [number, number]) => ({ x: isl.center.x + dx * flip, y: isl.center.y + dy });
  isl.mountainRidges = [
    { id: `${land.key}-ridge`, spine: land.spine.map(at), ...land.ridge, peaks: [{ pos: { ...isl.center }, elevation: land.ridge.height, label: peak }] },
  ];
  isl.forestBelts = [{ id: `${land.key}-forest`, density: land.density, biome: land.biome, points: land.forest.map(at) }];
}

const PICKET_SUBMARINES = new Set(['enemy-sub-1', 'enemy-foxtrot-1', 'enemy-oscar-1']);

export function stationEnemySubmarine(enemyShips: Ship[], station: Vector2D): void {
  for (const s of enemyShips) if (PICKET_SUBMARINES.has(s.id)) s.pos = { ...station };
}
