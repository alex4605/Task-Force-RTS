import type { GroundUnit, GroundUnitType, Vector2D } from '../types/game';
import { createGroundUnit } from './procedural';

const WAVES: Record<1 | 2, { type: GroundUnitType; name: string }[]> = {
  1: [
    { type: 'opfor_infantry_ambush', name: '玉碎突擊隊 (萬歲衝鋒)' },
    { type: 'opfor_infantry_45', name: '殘存守備步兵 (萬歲衝鋒)' },
    { type: 'opfor_infantry_45', name: '殘存守備步兵 (萬歲衝鋒)' },
    { type: 'opfor_ija_banzai_45', name: '挺身斬込隊 (刺突爆雷)' },
    { type: 'opfor_ija_banzai_45', name: '挺身斬込隊 (刺突爆雷)' },
    { type: 'opfor_infantry_ambush', name: '傷兵與後勤人員 (竹槍 · 手榴彈)' },
  ],
  2: [
    { type: 'opfor_infantry_45', name: '第二波 萬歲衝鋒 步兵' },
    { type: 'opfor_infantry_45', name: '第二波 萬歲衝鋒 步兵' },
    { type: 'opfor_ija_banzai_45', name: '第二波 挺身斬込隊' },
    { type: 'opfor_giyutai_45', name: '國民義勇隊 (竹槍)' },
  ],
};

/** One wave of a stronghold's last mass charge, in a ring round its command post and running at `aim`. */
export function banzaiWave(cp: Vector2D, wave: 1 | 2, aim: Vector2D, stamp: number): GroundUnit[] {
  const men = WAVES[wave];
  return men.map((w, k) => {
    const a = (k / men.length) * Math.PI * 2;
    const u = createGroundUnit(`banzai-w${wave}-${stamp}-${k}`, w.type, w.name, 'enemy', 'era2', { x: cp.x + Math.cos(a) * 70, y: cp.y + Math.sin(a) * 70 });
    u.isBanzaiCharging = true;
    u.order = { type: 'move', targetPos: { ...aim } };
    return u;
  });
}
