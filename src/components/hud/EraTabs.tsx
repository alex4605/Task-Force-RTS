import React from 'react';
import type { Era } from '../../types/game';

const PLAIN = 'bg-[#1976D2] text-white shadow-sm';
const TABS: { era: Era; label: string; years: string; title: string; active: string }[] = [
  { era: 'era1', label: '時代一', years: '1942', title: '時代一：二戰太平洋開戰 (珊瑚海／中途島／瓜達康納爾)', active: PLAIN },
  { era: 'era2', label: '時代二', years: '1944-45', title: '時代二：快速航母特遣艦隊 (馬里亞納／雷伊泰灣／沖繩決戰)', active: PLAIN },
  {
    era: 'era3',
    label: '時代三',
    years: '1950-53',
    title: '時代三：冷戰與噴射時代 (第七艦隊／米格走廊／興南撤退)',
    active: 'bg-gradient-to-r from-cyan-600 to-blue-700 text-white shadow-sm border border-cyan-400/60',
  },
  {
    era: 'era4',
    label: '時代四',
    years: '1965-73',
    title: '時代四：冷戰超音速與越戰風暴 (東京灣／小鷹號超級航母／空空反輻射飛彈／直升機垂直包圍)',
    active: 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-sm border border-emerald-400/60 ring-1 ring-emerald-400',
  },
  {
    era: 'era5',
    label: '時代五',
    years: '1973-91',
    title: '時代五：冷戰終局與大洋決戰 (尼米茲核航母／神盾巡洋艦／CIWS近迫防禦／魚叉與花崗岩超音速反艦／反飛彈攔截)',
    active: 'bg-gradient-to-r from-red-700 via-rose-700 to-amber-700 text-white shadow-sm border border-amber-300 ring-1 ring-amber-400',
  },
];

interface EraTabsProps {
  era: Era;
  onSetEra: (era: Era) => void;
  /** Story campaign: only show where the campaign stands. */
  locked: boolean;
}

export const EraTabs: React.FC<EraTabsProps> = ({ era, onSetEra, locked }) => (
  <div className="flex items-center bg-[#0B1E34] border border-[#1E3A5F] rounded p-0.5 text-xs font-mono">
    {locked && <span className="px-2 text-[#FFD54F] font-bold whitespace-nowrap">劇情戰役</span>}
    {TABS.map((t) => (
      <button
        key={t.era}
        onClick={() => onSetEra(t.era)}
        disabled={locked}
        className={`px-2.5 py-1 rounded transition-colors whitespace-nowrap font-bold ${
          era === t.era ? t.active : locked ? 'text-[#90CAF9]/35' : 'text-[#90CAF9] hover:text-white'
        }`}
        title={locked ? '劇情戰役依序推進各時代，不能自行切換' : t.title}
      >
        {t.label}
        <span className="hidden min-[1800px]:inline"> ({t.years})</span>
      </button>
    ))}
  </div>
);
