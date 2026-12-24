import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { AirWingPanel } from '../src/components/AirWingPanel';
import { BriefingModal } from '../src/components/BriefingModal';
import { FleetSelectScreen } from '../src/components/FleetSelectScreen';
import { GameOverModal } from '../src/components/GameOverModal';
import { EraTabs } from '../src/components/hud/EraTabs';
import { GameEngine } from '../src/game/engine';
import { requiredDepth } from '../src/game/naval/draft';
import { AirWings, airWing, deckSpace, hasAirWing, setPlanes } from '../src/game/story/airWing';
import { fleetRoster } from '../src/game/story/fleetRoster';
import {
  COMMAND_GRANT,
  SALVAGE_RATE,
  STORY_ERAS,
  StoryCampaign,
  advance,
  fleetCost,
  newStoryCampaign,
  settleEra,
  toggleShip,
} from '../src/game/story/storyCampaign';
import type { Era } from '../src/types/game';
import { ERAS, findCorruption, newBattle, play, seedWorld } from './sim';

const nothing = () => undefined;

function storyBattle(era: Era, ships: readonly string[], seed = 1, wings?: AirWings): GameEngine {
  seedWorld(seed);
  const e = new GameEngine(1, era);
  e.loadSector(1, era, 4242, { ships, wings });
  return e;
}

describe('fleet roster', () => {
  it.each(ERAS)('covers the standard task force of %s exactly, with one flagship', (era) => {
    const roster = fleetRoster(era);
    const standard = newBattle(era).playerShips.map((s) => s.id);
    expect(roster.filter((o) => o.standard).map((o) => o.id).sort()).toEqual([...standard].sort());
    expect(new Set(roster.map((o) => o.id)).size).toBe(roster.length);
    expect(roster.filter((o) => o.flagship)).toHaveLength(1);
    expect(roster.every((o) => o.price > 0)).toBe(true);
  });

  it.each(ERAS)('puts exactly the chosen ships to sea in %s, in clear and deep enough water', (era) => {
    const all = fleetRoster(era).map((o) => o.id);
    const e = storyBattle(era, all);
    expect(e.playerShips.map((s) => s.id).sort()).toEqual([...all].sort());
    for (const s of e.playerShips) {
      expect(e.terrain.depthAt(s.pos.x, s.pos.y), s.name).toBeGreaterThanOrEqual(requiredDepth(s) - 0.001);
      for (const o of e.playerShips) if (o !== s) expect(Math.hypot(o.pos.x - s.pos.x, o.pos.y - s.pos.y), `${s.name} on ${o.name}`).toBeGreaterThan(25);
    }
    e.isPaused = false;
    e.gameSpeed = 3;
    play(e, 20);
    expect(findCorruption(e)).toEqual([]);
  });

  it('always sends the flagship, and a battle without a fleet gets the standard task force', () => {
    const e = storyBattle('era1', []);
    expect(e.playerShips.map((s) => s.id)).toEqual(['player-cv']);
    e.loadSector(1, 'era1', 4242);
    expect(e.playerShips).toHaveLength(13);
  });

  it('never hands the same ship object to two battles', () => {
    const extra = fleetRoster('era1').find((o) => !o.standard)!;
    const first = storyBattle('era1', [extra.id]).playerShips.find((s) => s.id === extra.id)!;
    first.health = 1;
    const second = storyBattle('era1', [extra.id]).playerShips.find((s) => s.id === extra.id)!;
    expect(second.health).toBe(second.maxHealth);
  });
});

describe('story campaign', () => {
  it('opens with resources for exactly the standard task force', () => {
    const c = newStoryCampaign();
    expect(c.fleet.sort()).toEqual(fleetRoster('era1').filter((o) => o.standard).map((o) => o.id).sort());
    expect(fleetCost('era1', c.fleet)).toBe(c.budget);
  });

  it('lets ships be swapped within the budget, never the flagship', () => {
    let c = newStoryCampaign();
    const extra = fleetRoster('era1').find((o) => o.cls.startsWith('北卡') && !o.standard)!;
    expect(toggleShip(c, extra.id)).toBe(c); // no resources left
    expect(toggleShip(c, 'player-cv')).toBe(c);
    c = toggleShip(toggleShip(c, 'player-bb1'), extra.id);
    expect(c.fleet).toContain(extra.id);
    expect(c.fleet).not.toContain('player-bb1');
    expect(fleetCost('era1', c.fleet)).toBe(c.budget);
  });

  it('turns survivors into resources by remaining health; lost ships and reinforcements give none', () => {
    const c: StoryCampaign = { era: 'era1', budget: 2000, fleet: ['player-cv', 'player-bb1', 'player-dd1', 'player-dd2'] };
    const e = storyBattle('era1', c.fleet);
    const ship = (id: string) => e.playerShips.find((s) => s.id === id)!;
    ship('player-bb1').health = ship('player-bb1').maxHealth / 2;
    ship('player-dd1').isSunk = true;
    e.playerShips.push({ ...ship('player-dd2'), id: 'player-req-1' });
    const s = settleEra(c, e.playerShips);
    const value = (id: string) => s.lines.find((l) => l.id === id)!.value;
    expect(s.lines).toHaveLength(4);
    expect(value('player-cv')).toBe(1200 * SALVAGE_RATE);
    expect(value('player-bb1')).toBe((950 * SALVAGE_RATE) / 2);
    expect(value('player-dd1')).toBe(0);
    expect(s.salvage).toBe(720 + 285 + 156);
    expect(s.unspent).toBe(2000 - 950 - 260 - 260);
    expect(s.nextBudget).toBe(s.salvage + s.unspent + COMMAND_GRANT.era2);
  });

  it('runs through the five eras in order and then ends', () => {
    let c: StoryCampaign | null = newStoryCampaign();
    const seen: Era[] = [];
    while (c) {
      seen.push(c.era);
      expect(fleetCost(c.era, c.fleet)).toBeLessThanOrEqual(c.budget);
      const s = settleEra(c, storyBattle(c.era, c.fleet).playerShips);
      expect(s.lines.every((l) => l.health === 1)).toBe(true);
      c = advance(s);
    }
    expect(seen).toEqual(STORY_ERAS.map((e) => e.era));
  });
});

describe('air wings', () => {
  it.each(ERAS)('are the standard ones in %s until changed, and never exceed the deck', (era) => {
    const carriers = fleetRoster(era).filter((o) => hasAirWing(o.ship));
    expect(carriers.length).toBeGreaterThan(0);
    for (const { ship } of carriers) {
      const standard = airWing(ship, era, undefined);
      expect(standard.reduce((n, s) => n + s.count, 0), ship.name).toBe(deckSpace(ship));
      let wings: AirWings = {};
      for (const s of standard) wings = setPlanes(wings, ship, era, s.model, 999);
      expect(airWing(ship, era, wings), ship.name).toEqual(standard); // full: nothing can be added
      wings = setPlanes(wings, ship, era, standard[0].model, 0);
      expect(airWing(ship, era, wings)[0].count).toBe(0);
      for (const s of standard.slice(1)) wings = setPlanes(wings, ship, era, s.model, 999);
      const full = airWing(ship, era, wings);
      expect(full.reduce((n, s) => n + s.count, 0)).toBeLessThanOrEqual(deckSpace(ship));
      expect(full.every((s) => s.count <= s.max)).toBe(true);
    }
  });

  it('go to sea as chosen, on every carrier', () => {
    const roster = fleetRoster('era1');
    const [flag, hornet] = ['player-cv', roster.find((o) => o.name.includes('Hornet'))!.id].map((id) => roster.find((o) => o.id === id)!.ship);
    let wings = setPlanes({}, flag, 'era1', 'sbd', 2);
    wings = setPlanes(wings, flag, 'era1', 'f4f', 14);
    wings = setPlanes(wings, hornet, 'era1', 'f4f', 0);
    const e = storyBattle('era1', [flag.id, hornet.id], 1, wings);
    const ready = (id: string) => e.playerShips.find((s) => s.id === id)!.carrierPlanes!.ready;
    expect(ready(flag.id)).toMatchObject({ sbd: 2, f4f: 12 }); // 14 on board, 2 of them already flying patrol
    expect(ready(hornet.id).f4f).toBe(0);
    expect(fleetRoster('era1').find((o) => o.id === flag.id)!.ship.carrierPlanes!.ready.sbd).toBe(8);
  });
});

describe('story screens', () => {
  it('say what comes next at every step', () => {
    const c = newStoryCampaign();
    const fleet = renderToString(<FleetSelectScreen story={c} onChange={nothing} onConfirm={nothing} onBack={nothing} onOpenSaves={nothing} />);
    expect(fleet).toContain('下一步：編排艦載機');
    const wings = renderToString(<AirWingPanel story={c} onChange={nothing} />);
    expect(wings).toContain('USS Enterprise (CV-6)');
    expect(wings).toContain('增加 SBD Dauntless');
    expect(wings).not.toContain('USS Hornet'); // not in this fleet
    const briefing = (story: boolean) =>
      renderToString(<BriefingModal isOpen storyMode={story} onClose={nothing} intel={storyBattle('era1', c.fleet).sectorIntel} onStart={nothing} />);
    expect(briefing(true)).toContain('接著編組下一個時代的艦隊');
    expect(briefing(false)).not.toContain('接著編組下一個時代的艦隊');
  });

  it('shows the fleet screen, the settlement and a locked era switch', () => {
    const c = newStoryCampaign();
    expect(renderToString(<FleetSelectScreen story={c} onChange={nothing} onConfirm={nothing} onBack={nothing} onOpenSaves={nothing} />)).toContain('USS Hornet (CV-8)');
    const e = storyBattle('era1', c.fleet);
    const over = (story: ReturnType<typeof settleEra> | 'defeat') =>
      renderToString(
        <GameOverModal isVictory={story !== 'defeat'} score={e.score} intel={e.sectorIntel} outcome={null} casualties={e.casualties} onNextSector={nothing} onRestart={nothing} story={story} />
      );
    expect(over(settleEra(c, e.playerShips))).toContain('編組時代二艦隊');
    expect(over('defeat')).toContain('重新編組艦隊再戰');
    expect(renderToString(<EraTabs era="era2" onSetEra={nothing} locked />)).toContain('disabled');
    expect(renderToString(<EraTabs era="era2" onSetEra={nothing} locked={false} />)).not.toContain('disabled');
  });
});
