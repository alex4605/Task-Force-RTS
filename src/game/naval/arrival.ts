import type { Ship, Vector2D } from '../../types/game';

/** Sea lane left (world units) within which a ship that gets no closer counts as arrived. */
const CLOSE_ENOUGH = 450;
/** A ship on her last stretch may swing out this far on a turn without the count starting again. */
const TURNED_AWAY = 900;
/** Seconds without gain on the last stretch before she stops where she is. */
const NO_GAIN_S = 16;

/** Length of the lane still ahead of the ship; stops adding up once past `limit`. */
function laneLeft(ship: Ship, dest: Vector2D, limit: number): number {
  const wps = ship.order.waypoints;
  if (!wps || wps.length === 0) return Math.hypot(dest.x - ship.pos.x, dest.y - ship.pos.y);
  let from = ship.pos;
  let left = 0;
  for (let i = ship.order.activeWaypointIndex ?? 0; i < wps.length && left <= limit; i++) {
    left += Math.hypot(wps[i].x - from.x, wps[i].y - from.y);
    from = wps[i];
  }
  return left;
}

/**
 * True when a ship on a move order is as near her destination as she will get: circling it inside
 * her own turning circle, or off a beach or shoal she cannot close. Watches the lane left rather
 * than one waypoint, so replanning at the water's edge does not start the count again, and a ship
 * rounding a headland close to her destination (a long way still to sail) is left alone.
 */
export function endOfTheLane(ship: Ship, dt: number): boolean {
  const dest = ship.order.targetPos;
  if (!dest) return false;
  const w = ship.lastStretch;
  const watched = w !== undefined && w.x === dest.x && w.y === dest.y;
  const limit = watched ? TURNED_AWAY : CLOSE_ENOUGH;
  const left = laneLeft(ship, dest, limit);
  if (left > limit) {
    ship.lastStretch = undefined;
    return false;
  }
  if (!watched || left < w.best - 20) {
    ship.lastStretch = { x: dest.x, y: dest.y, best: left, t: 0 };
    return false;
  }
  w.t += dt;
  if (w.t < NO_GAIN_S) return false;
  ship.lastStretch = undefined;
  return true;
}
