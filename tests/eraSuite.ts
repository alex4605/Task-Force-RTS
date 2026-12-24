import { describe, expect, it } from 'vitest';
import { VectorRenderer } from '../src/game/renderer';
import { getRequisitionCatalog } from '../src/game/requisition';
import type { Era } from '../src/types/game';
import { drawEverything } from './fakeCanvas';
import { findCorruption, newBattle, play, stateHash } from './sim';

/** The checks every era has to pass. One file per era runs this, so the eras run in parallel. */
export function eraSuite(era: Era): void {
  describe(era, () => {
    it('plays 90 seconds of battle without errors or corrupt state, and draws it', () => {
      const engine = newBattle(era);
      play(engine, 90, (f) => {
        if (f % 100 === 0) expect(findCorruption(engine)).toEqual([]);
      });
      expect(engine.gameTime).toBeGreaterThan(80);
      expect(drawEverything(engine, VectorRenderer)).toEqual([]);
    });

    it('repeats exactly from the same seed', () => {
      const run = () => {
        const e = newBattle(era, 42);
        play(e, 12);
        return stateHash(e);
      };
      expect(run()).toBe(run());
    });

    it('can build and draw every item on the requisition menu', () => {
      const engine = newBattle(era);
      const base = engine.friendlyBase!;
      getRequisitionCatalog(era).forEach((item, i) => {
        const a = i * 0.7;
        const pos = { x: base.center.x + Math.cos(a) * base.radius * 0.5, y: base.center.y + Math.sin(a) * base.radius * 0.5 };
        let bought = false;
        try {
          bought = engine.purchaseRequisition(item, base.id, pos, true);
        } catch (e) {
          throw new Error(`requisition ${item.id} (${item.name}) threw: ${(e as Error).message}`);
        }
        expect(bought, `${item.id} (${item.name}) was refused`).toBe(true);
      });
      play(engine, 8);
      expect(findCorruption(engine)).toEqual([]);
      expect(drawEverything(engine, VectorRenderer)).toEqual([]);
    });

    it('sails the whole fleet across the map without a ship getting stuck', () => {
      const engine = newBattle(era, 7);
      const fleet = engine.playerShips;
      // Ships alone, unopposed: only navigation is under test
      const sail = engine as unknown as { updateShips(dt: number): void };
      engine.selectedUnitIds = fleet.map((s) => s.id);
      engine.issueOrderToSelected({ type: 'move', targetPos: { x: engine.worldSize * 0.85, y: engine.worldSize * 0.15 } });
      const was = new Map<string, { x: number; y: number }>();
      const stuck: Record<string, number> = {};
      for (let f = 1; f <= 20 * 600; f++) {
        engine.enemyShips = [];
        engine.aircraft = [];
        engine.projectiles = [];
        engine.gameTime += 0.05;
        sail.updateShips(0.05);
        if (f % 400 !== 0) continue;
        for (const s of fleet) {
          const p = was.get(s.id);
          if (s.order.type === 'move' && p && Math.hypot(p.x - s.pos.x, p.y - s.pos.y) < 25) stuck[s.name] = (stuck[s.name] ?? 0) + 20;
          was.set(s.id, { ...s.pos });
        }
        if (fleet.every((s) => s.order.type === 'idle')) break;
      }
      // Half a minute of jostling is fine; a ship that sits still for longer has run into a deadlock
      expect(Object.entries(stuck).filter(([, seconds]) => seconds > 40)).toEqual([]);
    });
  });
}
