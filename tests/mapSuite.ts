import { describe, expect, it } from 'vitest';
import { GameEngine } from '../src/game/engine';
import { requiredDepth } from '../src/game/naval/draft';
import { dist } from '../src/game/procedural';
import type { NavalNavigationGrid } from '../src/game/navigation';
import type { Era, Vector2D } from '../src/types/game';
import { allShips, newBattle, seedWorld } from './sim';

const layoutOf = (e: GameEngine) => JSON.stringify(e.islands.map((i) => [i.points, i.installations.map((x) => [x.id, x.pos])]));

/** Which navigation cells a deep-draught ship can reach from `from`; the answer tells whether one lies near a point. */
function reachableFrom(e: GameEngine, from: Vector2D, need: number): (p: Vector2D, within: number) => boolean {
  const nav = (e as unknown as { navGrid: NavalNavigationGrid }).navGrid;
  const cells: { gx: number; gy: number }[] = [];
  const seen = new Set<number>();
  const visit = (gx: number, gy: number) => {
    if (seen.has(gy * nav.cols + gx) || !nav.isWalkableCell(gx, gy)) return;
    const p = nav.cellToWorld(gx, gy);
    if (e.terrain.depthAt(p.x, p.y) < need) return;
    seen.add(gy * nav.cols + gx);
    cells.push({ gx, gy });
  };
  const start = nav.worldToCell(from);
  for (const dx of [-1, 0, 1]) for (const dy of [-1, 0, 1]) visit(start.gx + dx, start.gy + dy);
  for (let i = 0; i < cells.length; i++) {
    const { gx, gy } = cells[i];
    visit(gx + 1, gy);
    visit(gx - 1, gy);
    visit(gx, gy + 1);
    visit(gx, gy - 1);
  }
  const water = cells.map((c) => nav.cellToWorld(c.gx, c.gy));
  return (p, within) => water.some((w) => dist(w, p) < within);
}

/** Maps are drawn afresh for every battle, so what holds for one has to hold for all of them. */
export function mapSuite(era: Era): void {
  describe(`${era} maps`, () => {
    it('differ from battle to battle, and repeat for the same map seed', () => {
      seedWorld(5);
      const e = new GameEngine(1, era);
      const first = layoutOf(e);
      const seed = e.mapSeed;
      e.loadSector(1, era);
      expect(layoutOf(e)).not.toBe(first);
      e.loadSector(1, era, seed);
      expect(layoutOf(e)).toBe(first);
    });

    it('are playable whatever the seed', () => {
      for (let seed = 1; seed <= 12; seed++) {
        const e = newBattle(era, seed);
        const at = `map ${e.mapSeed}`;
        e.islands.forEach((a, i) => {
          for (const b of e.islands.slice(0, i)) {
            const gap = Math.min(...a.points.map((p) => Math.min(...b.points.map((q) => dist(p, q)))));
            expect(gap, `${at}: channel between ${a.id} and ${b.id}`).toBeGreaterThan(300);
          }
          for (const x of a.installations) {
            expect(x.pos.x > 0 && x.pos.y > 0 && x.pos.x < e.worldSize && x.pos.y < e.worldSize, `${at}: ${x.id} is off the map`).toBe(true);
          }
        });
        const flagship = e.getFlagship()!;
        const reach = reachableFrom(e, flagship.pos, requiredDepth(flagship));
        for (const isl of e.islands) {
          const open = isl.points.filter((p) => reach(p, 900)).length / isl.points.length;
          // The mainland runs along the map's edges; only its sea coast can be approached
          if (!isl.isMainland) expect(open, `${at}: coast of ${isl.id} the fleet can approach`).toBeGreaterThan(0.5);
        }
        for (const s of e.enemyShips) {
          expect(Math.min(...e.playerShips.map((p) => dist(p.pos, s.pos))), `${at}: ${s.id} starts on top of our fleet`).toBeGreaterThan(3000);
          if (requiredDepth(s) >= 5) expect(reach(s.pos, 400), `${at}: ${s.id} is walled in`).toBe(true);
        }
        for (const s of allShips(e)) if (requiredDepth(s) >= 5) expect(e.terrain.depthAt(s.pos.x, s.pos.y), `${at}: ${s.id} is aground`).toBeGreaterThanOrEqual(requiredDepth(s));
      }
    });
  });
}
