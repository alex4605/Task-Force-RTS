import { describe, expect, it } from 'vitest';
import { GameEngine } from '../src/game/engine';
import { createGroundUnit } from '../src/game/procedural';
import { captureBattle, isMidSalvo, restoreBattle } from '../src/game/save/battleSave';
import { decodeGraph, encodeGraph } from '../src/game/save/graphCodec';
import type { BattleSave } from '../src/game/save/battleSave';
import { fleetRoster } from '../src/game/story/fleetRoster';
import { ERAS, findCorruption, newBattle, play, seedWorld, stateHash } from './sim';

/** Through text, as the browser's storage keeps it. */
const stored = (e: GameEngine): BattleSave => JSON.parse(JSON.stringify(captureBattle(e))) as BattleSave;

function restored(save: BattleSave): GameEngine {
  const e = new GameEngine(1, 'era1');
  expect(restoreBattle(e, save)).toBe(true);
  return e;
}

function goOn(e: GameEngine, seconds: number): string {
  seedWorld(77);
  e.isPaused = false;
  play(e, seconds);
  return stateHash(e);
}

describe('graph codec', () => {
  it('keeps shared objects shared, cycles, maps, sets and odd numbers', () => {
    const p = { x: 1, y: 2 };
    const a: Record<string, unknown> = { p, q: [p, null, undefined], m: new Map([['k', p]]), s: new Set([3]), n: [Infinity, -Infinity] };
    a.self = a;
    const b = decodeGraph(JSON.parse(JSON.stringify(encodeGraph(a)))) as typeof a;
    expect(b).toEqual(a);
    expect((b.q as unknown[])[0]).toBe(b.p);
    expect((b.m as Map<string, unknown>).get('k')).toBe(b.p);
    expect(b.self).toBe(b);
  });

  it('refuses what cannot be read back', () => {
    expect(() => encodeGraph({ a: [() => 1] })).toThrow('.a[0]');
    expect(() => encodeGraph({ d: new Date(0) })).toThrow('Date');
  });
});

describe('battle saves', () => {
  it.each(ERAS)('%s goes on from a save exactly as it would have without one', (era) => {
    const e = newBattle(era, 3);
    play(e, 100);
    for (let i = 0; i < 400 && isMidSalvo(e); i++) play(e, 0.05);
    expect(isMidSalvo(e)).toBe(false);
    const save = stored(e);
    const hash = stateHash(e);
    const copy = restored(save);
    expect(copy.isPaused).toBe(true);
    expect(stateHash(copy)).toBe(hash);
    expect(copy.economy.stock).toEqual(e.economy.stock);
    expect(stored(copy).terrain).toBe(save.terrain);
    expect(goOn(copy, 30)).toBe(goOn(e, 30));
    expect(findCorruption(copy)).toEqual([]);
  });

  it('keeps a story fleet, and loads over a battle already under way', () => {
    seedWorld(1);
    const e = new GameEngine(1, 'era2');
    const ids = fleetRoster('era2').filter((o) => !o.standard).slice(0, 3).map((o) => o.id);
    e.loadSector(1, 'era2', 99, { ships: ids });
    const save = stored(e);
    const other = newBattle('era5');
    play(other, 20);
    expect(restoreBattle(other, save)).toBe(true);
    expect(other.playerShips.map((s) => s.id)).toEqual(e.playerShips.map((s) => s.id));
    expect(stateHash(other)).toBe(stateHash(e));
  });

  it('refuses a battle whose map this version would draw differently', () => {
    const save = stored(newBattle('era1'));
    expect(restoreBattle(new GameEngine(1, 'era1'), { ...save, terrain: save.terrain + 1 })).toBe(false);
  });

  it('brings the second banzai wave even when saved between the two', () => {
    const e = newBattle('era2', 4);
    const sh = e.islands.find((i) => !i.isFriendlyBase && i.strongholds?.length)!.strongholds![0];
    const marine = createGroundUnit('test-marine', 'usmc_rifle_45', '測試排', 'player', 'era2', { x: sh.cpPos.x + 100, y: sh.cpPos.y });
    marine.health = marine.maxHealth = 1e7;
    e.groundUnits.push(marine);
    sh.captureProgress = 45;
    const wave = (x: GameEngine, n: number) => x.groundUnits.filter((u) => u.id.startsWith(`banzai-w${n}-`)).length;
    play(e, 2);
    expect([wave(e, 1), wave(e, 2)]).toEqual([6, 0]);
    const copy = restored(stored(e));
    goOn(copy, 30);
    expect(wave(copy, 2)).toBeGreaterThan(0);
  });
});
