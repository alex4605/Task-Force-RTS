import type { GameEngine } from './game/engine';
import { airfieldIntegrity, airfieldStatusLine } from './game/airfieldOps';
import type { Aircraft, GameScore, GroundUnit, Ship } from './types/game';

export const newScore = (): GameScore => ({
  enemyShipsSunk: 0,
  enemyPlanesDowned: 0,
  installationsDestroyed: 0,
  sectorsCleared: 0,
  totalScore: 0,
  stars: 12,
});

export function selectedUnitsOf(
  engine: GameEngine,
  playerShips: Ship[],
  aircraft: Aircraft[],
  groundUnits: GroundUnit[],
  selectedUnitIds: string[]
): (Ship | Aircraft | GroundUnit)[] {
  return [
    ...playerShips.filter((s) => selectedUnitIds.includes(s.id)),
    ...aircraft.filter((a) => selectedUnitIds.includes(a.id)),
    ...groundUnits
      .filter((u) => selectedUnitIds.includes(u.id) && u.side === 'player' && !u.isDestroyed)
      .map((u) => {
        // Keep the terrain readout current even while the game is paused
        if (!u.embarkedInShipId) engine.refreshGroundTerrainInfo(u);
        return u;
      }),
  ];
}

/** The friendly airfields as the airfield deck lists them. */
export function airfieldCards(engine: GameEngine) {
  return engine.getFriendlyAirfields().map((a) => ({
    id: a.id,
    name: a.name,
    isHQ: a.id === engine.hqAirfieldId,
    rotaryOnly: !!a.rotaryOnly,
    planes: engine.getAirfieldPool(a.id),
    repair: a.cratered?.progress,
    integrity: airfieldIntegrity(a),
    status: airfieldStatusLine(a),
  }));
}

const SPEEDS = [0.5, 1, 2, 3];

/** The next faster or slower game speed. */
export function nextSpeed(speed: number, delta: 1 | -1): number {
  const i = SPEEDS.indexOf(speed);
  return SPEEDS[Math.max(0, Math.min(SPEEDS.length - 1, (i === -1 ? 1 : i) + delta))];
}
