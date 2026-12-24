import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { airWing, deckSpace, hasAirWing, setPlanes } from '../game/story/airWing';
import { fleetRoster } from '../game/story/fleetRoster';
import type { StoryCampaign } from '../game/story/storyCampaign';
import { UnitPreviewCanvas } from './hud/UnitPreviewCanvas';

const STEP = 'p-1.5 rounded border border-[#1E3A5F] bg-[#0B233A] hover:bg-[#14375A] text-[#80DEEA] transition-colors disabled:opacity-30 disabled:pointer-events-none';

/** Story campaign: how many aircraft of each type every carrier of the fleet takes along. */
export const AirWingPanel: React.FC<{ story: StoryCampaign; onChange: (story: StoryCampaign) => void }> = ({ story, onChange }) => {
  const carriers = fleetRoster(story.era).filter((o) => story.fleet.includes(o.id) && hasAirWing(o.ship));
  return (
    <>
      <p className="text-slate-300 leading-relaxed max-w-3xl">
        調整每艘航艦開戰時甲板上各機型的數量，不花資源。總數受甲板容量限制：甲板滿了，要先減少一種才能增加另一種。
      </p>
      {carriers.map(({ ship }) => {
        const slots = airWing(ship, story.era, story.wings);
        const space = deckSpace(ship);
        const used = slots.reduce((sum, s) => sum + s.count, 0);
        const set = (model: string, count: number) => onChange({ ...story, wings: setPlanes(story.wings, ship, story.era, model, count) });
        return (
          <section key={ship.id} aria-label={ship.name} className="bg-[#071322] border border-[#1E3A5F] rounded-lg p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-[#E0F7FA]">{ship.name}</h2>
              <span className="text-slate-300 tabular-nums">
                甲板 <b className={used < space ? 'text-[#FFD54F]' : 'text-white'}>{used}</b> / {space} 架
                {used < space && <span className="text-[#FFD54F]">{` · 還可增加 ${space - used} 架`}</span>}
              </span>
            </div>
            <ul className="grid gap-2 grid-cols-[repeat(auto-fill,minmax(290px,1fr))]">
              {slots.map((s) => (
                <li key={s.model} className="flex items-center gap-2.5 bg-[#040C16] border border-[#1E3A5F] rounded px-2.5 py-2">
                  <UnitPreviewCanvas kind="aircraft" unitKey={s.model} width={64} height={32} />
                  <span className="flex-1 min-w-0">
                    <span className="block font-bold text-[#E0F7FA] truncate" title={s.label}>
                      {s.label}
                    </span>
                    <span className="text-[10.5px] text-slate-400">最多 {s.max} 架</span>
                  </span>
                  <button type="button" aria-label={`減少 ${s.label}`} disabled={s.count === 0} onClick={() => set(s.model, s.count - 1)} className={STEP}>
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <b className="w-6 text-center text-sm text-white tabular-nums">{s.count}</b>
                  <button type="button" aria-label={`增加 ${s.label}`} disabled={s.count >= s.max || used >= space} onClick={() => set(s.model, s.count + 1)} className={STEP}>
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
};
