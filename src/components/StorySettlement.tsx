import React from 'react';
import { Coins } from 'lucide-react';
import { STORY_ERAS, Settlement } from '../game/story/storyCampaign';

/** Story campaign: surviving ships turned into resources for the next era. */
export const StorySettlement: React.FC<{ settlement: Settlement }> = ({ settlement }) => {
  const { lines, salvage, unspent, grant, nextEra, nextBudget } = settlement;
  const next = STORY_ERAS.find((e) => e.era === nextEra);
  const survivors = lines.filter((l) => l.health > 0).length;
  return (
    <div className="bg-[#040C16] border border-[#FFD54F]/50 rounded-lg p-4 space-y-2 font-mono">
      <div className="flex items-center justify-between text-[#FFD54F] font-semibold text-[11px] border-b border-[#1E3A5F] pb-1.5">
        <span className="flex items-center gap-1.5">
          <Coins className="w-4 h-4" />
          倖存艦艇折算資源
        </span>
        <span>{`${survivors} / ${lines.length} 艘倖存`}</span>
      </div>
      <ul className="max-h-40 overflow-y-auto pr-1 space-y-1">
        {lines.map((l) => (
          <li key={l.id} className={`flex justify-between gap-3 ${l.health > 0 ? 'text-slate-300' : 'text-[#E57373]'}`}>
            <span className={`truncate ${l.health > 0 ? '' : 'line-through'}`}>{l.name}</span>
            <span className="shrink-0 tabular-nums">{l.health > 0 ? `耐久 ${Math.max(1, Math.round(l.health * 100))}% · +${l.value}` : '沉沒'}</span>
          </li>
        ))}
      </ul>
      <div className="pt-2 border-t border-[#1E3A5F] space-y-1 text-slate-300 tabular-nums">
        <div className="flex justify-between"><span>艦艇折算</span><span>+{salvage}</span></div>
        <div className="flex justify-between"><span>編組時未用完</span><span>+{unspent}</span></div>
        {next && <div className="flex justify-between"><span>司令部撥款</span><span>+{grant}</span></div>}
        <div className="flex justify-between text-sm font-bold text-[#FFD54F]">
          <span>{next ? `${next.title}可用資源` : '戰役最終結餘'}</span>
          <span>{nextBudget}</span>
        </div>
      </div>
    </div>
  );
};
