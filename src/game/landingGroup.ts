import type { Era, Ship } from '../types/game';
import { createLCAC, createLCM8, createLCVP, createLSMR, createLST, createNewportLST } from './procedural';

/** The landing craft every battle starts with, moored off the rear base. */
export function addLandingGroup(era: Era, playerShips: Ship[]): void {
  if (era === 'era5') {
    playerShips.push(
      createLCAC('player-lcac-1', 'LCAC-01 氣墊登陸艇', { x: 2360, y: 12150 }),
      createLCAC('player-lcac-2', 'LCAC-02 氣墊登陸艇', { x: 2420, y: 12220 }),
      createNewportLST('player-lst-1', 'LST-1179 紐波特級戰車登陸艦 (現代化改型)', { x: 2500, y: 12320 }, era)
    );
  } else if (era === 'era4') {
    playerShips.push(
      createLCM8('player-lcm-1', 'LCM-8 重型機械化登陸艇 (Mike-1)', { x: 2360, y: 12150 }),
      createLCM8('player-lcm-2', 'LCM-8 重型機械化登陸艇 (Mike-2)', { x: 2420, y: 12220 }),
      createNewportLST('player-lst-1', 'LST-1179 紐波特級高速戰車登陸艦', { x: 2500, y: 12320 }, era)
    );
  } else {
    playerShips.push(
      createLCVP('player-lcvp-1', 'LCVP 希金斯登陸艇 (PA-1)', { x: 2360, y: 12150 }, era),
      createLCVP('player-lcvp-2', 'LCVP 希金斯登陸艇 (PA-2)', { x: 2420, y: 12220 }, era),
      createLST('player-lst-1', 'LST-391 戰車登陸艦', { x: 2500, y: 12320 }, era)
    );
  }

  if (era === 'era2') {
    playerShips.push(
      createLSMR('player-lsmr-1', 'LSM(R)-196 火箭登陸艦', { x: 2580, y: 12400 }, era)
    );
  }
}
