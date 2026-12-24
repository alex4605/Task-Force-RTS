import { describe, expect, it } from 'vitest';
import { getAfbModelsForEra, getCarrierModelsForEra } from '../src/game/airWingCatalog';
import { getAircraftBaseStats } from '../src/game/aircraftStats';
import { codexEntries } from '../src/game/codex';
import { GROUND_UNIT_STATS } from '../src/game/groundUnitStats';
import { getRequisitionCatalog } from '../src/game/requisition';
import { ERAS } from './sim';

const duplicates = (ids: string[]) => ids.filter((id, i) => ids.indexOf(id) !== i);

describe.each(ERAS)('%s data tables', (era) => {
  it('has a requisition menu with unique ids, names and sane costs', () => {
    const items = getRequisitionCatalog(era);
    expect(items.length).toBeGreaterThan(20);
    expect(duplicates(items.map((i) => i.id))).toEqual([]);
    for (const i of items) {
      expect(i.name.trim(), i.id).not.toBe('');
      expect(Number.isFinite(i.cost) && i.cost >= 0, `${i.id}: cost ${i.cost}`).toBe(true);
      if (i.unitType) expect(GROUND_UNIT_STATS[i.unitType], `${i.id}: no stats for ${i.unitType}`).toBeDefined();
    }
  });

  it('lists each aircraft once per menu, with flight stats', () => {
    for (const models of [getCarrierModelsForEra(era).map((m) => m.model), getAfbModelsForEra(era).map((m) => m.id)]) {
      expect(duplicates(models)).toEqual([]);
      for (const m of models) expect(getAircraftBaseStats(m), m).toBeDefined();
    }
  });

  it('is covered by the encyclopedia', () => {
    const entries = codexEntries().filter((c) => c.eras.includes(era));
    for (const kind of ['ground', 'aircraft', 'ship', 'site']) expect(entries.some((c) => c.kind === kind), kind).toBe(true);
  });
});
