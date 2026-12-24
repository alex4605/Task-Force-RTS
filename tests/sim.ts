/// <reference types="node" />
import { createHash } from 'node:crypto';
import { GameEngine } from '../src/game/engine';
import type { Era, Ship } from '../src/types/game';

export const ERAS: Era[] = ['era1', 'era2', 'era3', 'era4', 'era5'];

let clock = 0;

/** Makes a run repeatable: seeded Math.random and a clock that only `step` advances. */
export function seedWorld(seed: number): void {
  let a = seed >>> 0;
  Math.random = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  clock = 1.7e12;
  Date.now = () => clock;
}

export function newBattle(era: Era, seed = 1): GameEngine {
  seedWorld(seed);
  const engine = new GameEngine(1, era);
  engine.isPaused = false;
  engine.gameSpeed = 3;
  return engine;
}

/** Plays `seconds` of game time at 3x speed (60 fps frames), calling `each` after every frame. */
export function play(engine: GameEngine, seconds: number, each?: (frame: number) => void): void {
  for (let f = 0; f < seconds * 20; f++) {
    clock += 1000 / 60;
    engine.update(1 / 60);
    each?.(f);
  }
}

export function allShips(e: GameEngine): Ship[] {
  return [...e.playerShips, ...e.enemyShips, ...e.alliedShips];
}

/** Digest of everything that matters in a battle; equal digests mean equal battles. */
export function stateHash(e: GameEngine): string {
  const h = createHash('sha1');
  for (const u of [...allShips(e), ...e.groundUnits, ...e.aircraft]) h.update(`${u.id}|${u.pos.x}|${u.pos.y}|${u.health};`);
  for (const p of e.projectiles) h.update(`${p.id}|${p.pos.x}|${p.pos.y};`);
  for (const isl of e.islands) for (const i of isl.installations) h.update(`${i.id}|${i.health}|${i.side};`);
  return h.digest('hex');
}

/** What is wrong with the battle's state, in words (empty when all is well). */
export function findCorruption(e: GameEngine): string[] {
  const bad: string[] = [];
  const units = [...allShips(e), ...e.groundUnits, ...e.aircraft];
  for (const u of units) {
    if (!Number.isFinite(u.pos.x) || !Number.isFinite(u.pos.y)) bad.push(`${u.id}: position ${u.pos.x},${u.pos.y}`);
    if (!Number.isFinite(u.heading)) bad.push(`${u.id}: heading ${u.heading}`);
    if (!Number.isFinite(u.health) || u.health > u.maxHealth + 0.01) bad.push(`${u.id}: health ${u.health}/${u.maxHealth}`);
  }
  for (const s of allShips(e)) {
    if (s.pos.x < -500 || s.pos.y < -500 || s.pos.x > e.worldSize + 500 || s.pos.y > e.worldSize + 500) bad.push(`${s.id}: off the map`);
  }
  for (const p of e.projectiles) if (!Number.isFinite(p.pos.x + p.pos.y)) bad.push(`projectile ${p.id}: position`);
  for (const [k, v] of Object.entries(e.getResourceState().stock)) if (!Number.isFinite(v)) bad.push(`resource ${k}: ${v}`);
  // Lists that only ever grow are leaks: the frame rate dies after ten minutes
  const caps = { projectiles: 2000, particles: 4000, aircraft: 400, groundUnits: 800, combatLogs: 500, impacts: 1000, lifeRafts: 400 } as const;
  for (const [k, max] of Object.entries(caps)) {
    const n = e[k as keyof typeof caps].length;
    if (n > max) bad.push(`${k}: ${n} entries (limit ${max})`);
  }
  return bad;
}
