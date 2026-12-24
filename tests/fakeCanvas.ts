import type { GameEngine } from '../src/game/engine';
import type { VectorRenderer } from '../src/game/renderer';

/** Canvas calls handed NaN or Infinity since the last `drawEverything` (the browser drops those silently). */
const badCalls = new Set<string>();

/** A 2D context that draws nothing, but records bad calls. */
function fakeContext(): CanvasRenderingContext2D {
  const store: Record<string, unknown> = { canvas: { width: 1600, height: 900 } };
  const result: Record<string, (...a: number[]) => unknown> = {
    measureText: () => ({ width: 40, actualBoundingBoxAscent: 8, actualBoundingBoxDescent: 2 }),
    getImageData: (_x, _y, w, h) => ({ width: w, height: h, data: new Uint8ClampedArray(w * h * 4) }),
    createImageData: (w, h) => ({ width: w, height: h, data: new Uint8ClampedArray(w * h * 4) }),
    getTransform: () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }),
    getLineDash: () => [],
    createLinearGradient: () => ({ addColorStop() {} }),
    createRadialGradient: () => ({ addColorStop() {} }),
    createPattern: () => ({ setTransform() {} }),
    isPointInPath: () => false,
  };
  return new Proxy(store, {
    get(t, k: string) {
      if (k in t) return t[k];
      return (...args: number[]) => {
        if (args.some((a) => typeof a === 'number' && !Number.isFinite(a))) badCalls.add(`${k}(${args.join(', ')})`);
        return result[k]?.(...args);
      };
    },
    set(t, k: string, v) {
      t[k] = v;
      return true;
    },
  }) as unknown as CanvasRenderingContext2D;
}

/** Installs the few browser globals the drawing code needs (some modules take a canvas on import: see setup.ts). */
export function installFakeDom(): void {
  const g = globalThis as Record<string, unknown>;
  g.document = {
    createElement: () => ({ width: 0, height: 0, style: {}, getContext: () => fakeContext() }),
  };
  g.ImageData ??= class {
    data: Uint8ClampedArray;
    constructor(
      public width: number,
      public height: number
    ) {
      this.data = new Uint8ClampedArray(width * height * 4);
    }
  };
  g.Path2D ??= class {
    constructor() {
      return new Proxy(this, { get: () => () => undefined });
    }
  };
}

/** Draws one whole frame, unit by unit from close up, the way GameCanvas does; returns the bad canvas calls. */
export function drawEverything(engine: GameEngine, Renderer: typeof VectorRenderer): string[] {
  badCalls.clear();
  const r = new Renderer(fakeContext());
  r.setSize(1600, 900);
  r.setEra(engine.era);
  r.updateTime(1 / 60);
  const ships = [...engine.playerShips, ...engine.enemyShips, ...engine.alliedShips];
  const all = [...ships, ...engine.groundUnits, ...engine.aircraft].map((u) => u.id);
  const sites = engine.islands.flatMap((i) => i.installations.map((x) => x.pos));
  const views = [
    { x: engine.worldSize / 2, y: engine.worldSize / 2, zoom: 0.08 },
    ...[...ships, ...engine.groundUnits, ...engine.aircraft].filter((_, i) => i % 6 === 0).map((u) => ({ ...u.pos, zoom: 1.4 })),
    ...sites.filter((_, i) => i % 8 === 0).map((p) => ({ ...p, zoom: 1.4 })),
  ];
  for (const cam of views) {
    r.drawOcean(cam, engine.worldSize, engine.getFlagship()?.pos);
    r.drawIslands(engine.islands, cam, engine.worldSize);
    r.drawStrongholds(engine.islands, cam);
    r.drawWhales(engine.whales, cam);
    r.drawImpactScars(engine.impacts, cam);
    r.drawFieldWorks(engine.fieldWorks, cam);
    r.drawSonobuoys(engine.sonobuoys, cam);
    r.drawEw(engine.esmContacts, engine.jamZones, cam);
    r.drawSeaDecoys(engine.decoys, cam, engine.wind);
    r.drawShips(ships, cam, all);
    r.drawConstructionSites(engine.constructionSites, cam);
    r.drawGroundWrecks(engine.groundWrecks, cam);
    r.drawGroundUnits(engine.groundUnits, cam, all);
    r.drawAircraft(engine.aircraft, cam, all);
    r.drawProjectiles(engine.projectiles, cam);
    r.drawAirDecoys(engine.decoys, cam);
    r.drawImpacts(engine.impacts, cam);
    r.drawParticles(engine.particles, cam);
    r.drawLifeRafts(engine.lifeRafts, cam);
    r.drawNuclearEffects(engine.nuclearFlash, engine.nuclearDetonations, cam);
    r.drawDippingSonar(engine.aircraft, all, cam);
    r.drawCapBoxes(engine.aircraft, all, cam);
    r.drawSarZones(engine.playerShips, all, cam);
  }
  r.drawRadarCoverage(engine.getRadarCoverage(), views[0]);
  return [...badCalls];
}
