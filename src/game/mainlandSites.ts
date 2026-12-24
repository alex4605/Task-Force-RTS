import { GroundUnit, Installation, Island, Vector2D } from '../types/game';
import { dist, isPointOnIslandLand } from './procedural';
import { rng } from './terrain/noise';

/**
 * Mainland maps (eras 3-5): the southern quarter of the front is ours and the allies', the rest
 * the enemy's, and each side's works are spread evenly over its own ground rather than heaped in
 * one corner. The strongholds are staggered from the far north down to the line, each moving with
 * its garrison; other enemy works and the civil sites are laid on a jittered grid; coastal sites
 * (piers, wharves, ferries, radar pickets, airfields) stay on their stretch of coast.
 * The map seed decides the order and the places, so no two battles meet the same defences.
 */
export function spreadMainlandSites(islands: Island[], mapSeed: number): void {
  const main = islands.find((i) => i.isMainland);
  if (!main) return;
  const rand = rng(mapSeed * 101 + 17);
  const SOUTH = 10500; // the southern quarter of the 14 km front
  const X0 = 5700;
  const X1 = 13500;
  const onLand = (p: Vector2D) => p.x > X0 - 200 && p.x < X1 + 100 && p.y > 300 && p.y < 13700 && isPointOnIslandLand(p, main);
  const fixedType = (i: Installation) => /pier|wharf|coastal|radar|ferry/.test(`${i.type} ${i.id}`) || i.type === 'airfield';

  // 1. Our lodgement: the whole HQ group into the southern quarter
  const ours = main.installations.filter((i) => i.id.startsWith('player-'));
  if (ours.length) {
    const minY = Math.min(...ours.map((i) => i.pos.y));
    const maxY = Math.max(...ours.map((i) => i.pos.y));
    const dy = Math.max(0, SOUTH + 250 - minY);
    const span = maxY - minY;
    const top = Math.min(13450 - span, minY + dy);
    for (const i of ours) i.pos = { x: i.pos.x, y: top + (i.pos.y - minY) };
  }

  // 2. Strongholds staggered evenly from north to the line, each with its garrison
  const sh = [...(main.strongholds ?? [])];
  for (let k = sh.length - 1; k > 0; k--) {
    const j = Math.floor(rand() * (k + 1));
    [sh[k], sh[j]] = [sh[j], sh[k]];
  }
  const airfields = main.installations.filter((i) => i.type === 'airfield');
  const phase = rand();
  sh.forEach((h, k) => {
    const ty = 1600 + ((SOUTH - 1900 - 1600) * (k + 0.2 + rand() * 0.6)) / Math.max(1, sh.length);
    const tx = X0 + 900 + ((X1 - X0 - 1800) * ((k * 0.618 + phase) % 1));
    const free = (p: Vector2D) => onLand(p) && airfields.every((a) => dist(a.pos, p) > 900);
    let target = { x: tx, y: ty };
    for (let r = 100; r < 2000 && !free(target); r += 100) target = { x: tx + (tx < 9600 ? r : -r), y: ty };
    const d = { x: target.x - h.cpPos.x, y: target.y - h.cpPos.y };
    h.cpPos = target;
    for (const i of main.installations) if (i.strongholdId === h.id) i.pos = { x: i.pos.x + d.x, y: i.pos.y + d.y };
  });

  const fixed = () => main.installations.filter((i) => i.strongholdId || i.id.startsWith('player-') || fixedType(i));
  /** Lay `sites` on a jittered grid over a band of the front, clear of the fixed works. */
  const layOut = (sites: Installation[], y0: number, y1: number) => {
    if (sites.length === 0) return;
    const w = X1 - X0;
    const h = y1 - y0;
    const cols = Math.max(1, Math.round(Math.sqrt((sites.length * w) / h) * 1.15));
    const rows = Math.max(1, Math.ceil((sites.length * 1.3) / cols));
    const keepOff = fixed().map((i) => i.pos);
    const cells: Vector2D[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const jx = (rand() - 0.5) * 0.7;
        const jy = (rand() - 0.5) * 0.7;
        const p = { x: X0 + ((c + 0.5 + jx) * w) / cols, y: y0 + ((r + 0.5 + jy) * h) / rows };
        if (onLand(p) && keepOff.every((q) => dist(q, p) > 320)) cells.push(p);
      }
    }
    // Nearest free cell for each site, the ones with the farthest-off cells placed first
    const todo = [...sites];
    while (todo.length && cells.length) {
      let bi = 0;
      let bc = 0;
      let bd = Infinity;
      for (let i = 0; i < todo.length; i++) {
        for (let c = 0; c < cells.length; c++) {
          const dd = dist(todo[i].pos, cells[c]);
          if (dd < bd) {
            bd = dd;
            bi = i;
            bc = c;
          }
        }
      }
      todo[bi].pos = cells[bc];
      todo.splice(bi, 1);
      cells.splice(bc, 1);
    }
  };

  const loose = main.installations.filter((i) => !i.strongholdId && !i.id.startsWith('player-') && !fixedType(i));
  // 3. The enemy's works over the northern three quarters
  layOut(loose.filter((i) => i.side === 'enemy' && !i.isCivilian), 500, SOUTH - 400);
  // 4. Our and the allies' outlying works in the southern quarter
  layOut(loose.filter((i) => i.side !== 'enemy' && !i.isCivilian), SOUTH + 100, 13400);
  // 5. Civil sites over the whole front
  layOut(loose.filter((i) => i.isCivilian), 500, 13400);

  // 6. Coastal and fixed works on the wrong side of the line move up or down their coast
  main.installations
    .filter((i) => !i.strongholdId && !i.isCivilian && i.side !== 'neutral')
    .forEach((i, k) => {
      const enemy = i.side === 'enemy';
      if (enemy ? i.pos.y <= SOUTH - 300 : i.pos.y >= SOUTH + 100) return;
      const y = enemy ? SOUTH - 600 - ((k * 470) % 2200) : SOUTH + 350 + ((k * 390) % 1600);
      let p = { x: i.pos.x, y };
      for (let n = 0; n < 30 && !isPointOnIslandLand(p, main); n++) p = { x: p.x + 80, y };
      i.pos = p;
    });
}

/** Mainland start positions: ours in the southern quarter, the enemy's spread over its works. */
export function spreadMainlandUnits(islands: Island[], groundUnits: GroundUnit[]): void {
  const main = islands.find((i) => i.isMainland);
  if (!main) return;
  const posts = main.installations.filter((i) => i.side === 'enemy' && !i.isCivilian).sort((a, b) => a.pos.y - b.pos.y || a.pos.x - b.pos.x);
  // Ours and the allies' on the mainland start in the southern quarter, in their formation
  const friends = groundUnits.filter((u) => u.side !== 'enemy' && isPointOnIslandLand(u.pos, main));
  if (friends.length) {
    const minY = Math.min(...friends.map((u) => u.pos.y));
    const dy = Math.max(0, 10900 - minY);
    for (const u of friends) {
      const p = { x: u.pos.x, y: Math.min(13300, u.pos.y + dy) };
      u.pos = isPointOnIslandLand(p, main) ? p : { x: p.x + 250, y: p.y };
      if (u.order?.targetPos) u.order = { ...u.order, targetPos: { x: u.order.targetPos.x, y: Math.min(13300, u.order.targetPos.y + dy) } };
    }
  }
  const units = groundUnits.filter((u) => u.side === 'enemy' && isPointOnIslandLand(u.pos, main));
  if (posts.length === 0) return;
  units.forEach((u, k) => {
    const post = posts[Math.floor(((k + 0.5) * posts.length) / units.length) % posts.length];
    for (let t = 0; t < 8; t++) {
      const a = k * 2.39996 + t * 0.8;
      const p = { x: post.pos.x + Math.cos(a) * (110 + t * 20), y: post.pos.y + Math.sin(a) * (110 + t * 20) };
      if (isPointOnIslandLand(p, main) && p.y < 10200) {
        u.pos = p;
        break;
      }
    }
  });
}
