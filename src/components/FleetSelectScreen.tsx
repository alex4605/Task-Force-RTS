import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Save, Star } from 'lucide-react';
import { FLEET_GROUPS, FleetOption, fleetRoster } from '../game/story/fleetRoster';
import { STORY_ERAS, StoryCampaign, fleetCost, suggestedFleet, toggleShip } from '../game/story/storyCampaign';
import { AirWingPanel } from './AirWingPanel';
import { ShipPreview } from './hud/ShipPreview';

interface FleetSelectScreenProps {
  story: StoryCampaign;
  onChange: (story: StoryCampaign) => void;
  onConfirm: () => void;
  onBack: () => void;
  onOpenSaves: () => void;
}

const ShipCard: React.FC<{ option: FleetOption; chosen: boolean; affordable: boolean; onToggle: () => void }> = ({ option, chosen, affordable, onToggle }) => (
  <button
    type="button"
    onClick={onToggle}
    aria-pressed={chosen}
    disabled={option.flagship || (!chosen && !affordable)}
    title={option.flagship ? '旗艦一定出戰；旗艦沉沒即告戰敗' : !chosen && !affordable ? '剩餘資源不足' : undefined}
    className={`text-left rounded-lg border p-2.5 flex flex-col gap-1.5 transition-colors ${
      chosen ? 'bg-[#0B2545] border-[#00E676]' : affordable ? 'bg-[#071322] border-[#1E3A5F] hover:border-[#80DEEA]' : 'bg-[#071322] border-[#1E3A5F] opacity-45'
    }`}
  >
    <ShipPreview ship={option.ship} cacheKey={`story-${option.ship.era}-${option.cls}`} width={196} height={50} />
    <span className="flex items-start justify-between gap-2">
      <span className="font-bold text-xs text-[#E0F7FA] leading-snug">{option.name}</span>
      {option.flagship ? <Star className="w-4 h-4 shrink-0 fill-amber-400 text-amber-400" /> : chosen && <Check className="w-4 h-4 shrink-0 text-[#00E676]" />}
    </span>
    <span className="text-[10.5px] text-slate-400">{option.cls}</span>
    <span className="mt-auto flex justify-between text-[10.5px] tabular-nums">
      <span className="text-slate-300">耐久 {option.ship.maxHealth}</span>
      <span className="font-bold text-[#FFD54F]">{option.flagship ? '旗艦 · 免費配屬' : `資源 ${option.price}`}</span>
    </span>
  </button>
);

const STEPS = ['選擇艦艇', '編排艦載機', '出航作戰'];
const TOOL = 'px-3 py-1.5 rounded border border-[#1E3A5F] bg-[#0B1E34] hover:bg-[#153252] text-[#90CAF9] font-bold';

/** Story campaign: which ships sail in this era, then with which aircraft. */
export const FleetSelectScreen: React.FC<FleetSelectScreenProps> = ({ story, onChange, onConfirm, onBack, onOpenSaves }) => {
  const [step, setStep] = useState<0 | 1>(0);
  const roster = fleetRoster(story.era);
  const cost = fleetCost(story.era, story.fleet);
  const left = story.budget - cost;
  const era = STORY_ERAS.find((e) => e.era === story.era)!;
  const noLanding = !roster.some((o) => o.group === 'amphibious' && story.fleet.includes(o.id));

  return (
    <main className="w-screen h-dvh flex flex-col bg-[#050d18] text-slate-100 font-mono text-xs select-none">
      <header className="shrink-0 border-b border-[#1E3A5F] bg-[#071322] px-5 py-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[11px] text-[#FFD54F] font-bold">{`劇情戰役 · ${era.title}（${era.years}）`}</div>
          <h1 className="text-xl font-bold text-[#E0F7FA]">編組你的艦隊</h1>
        </div>
        <ol className="flex items-center gap-2" aria-label="步驟">
          {STEPS.map((name, i) => (
            <li
              key={name}
              aria-current={i === step ? 'step' : undefined}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded border font-bold ${
                i === step ? 'border-[#FFD54F] text-[#FFD54F]' : i < step ? 'border-emerald-500/60 text-emerald-300' : 'border-[#1E3A5F] text-[#90CAF9]/80'
              }`}
            >
              {`${i + 1}. ${name}`}
            </li>
          ))}
        </ol>
        <div className="flex items-center gap-2">
          {step === 0 ? (
            <>
              <button type="button" onClick={() => onChange({ ...story, fleet: suggestedFleet(story.era, story.budget) })} className={TOOL}>
                建議編制
              </button>
              <button type="button" onClick={() => onChange({ ...story, fleet: roster.filter((o) => o.flagship).map((o) => o.id) })} className={TOOL}>
                全部移除
              </button>
            </>
          ) : (
            <button type="button" onClick={() => onChange({ ...story, wings: undefined })} className={TOOL}>
              還原標準編制
            </button>
          )}
          <button
            type="button"
            onClick={onOpenSaves}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-emerald-500/60 bg-[#0B1E34] hover:bg-[#153252] text-emerald-300 font-bold"
          >
            <Save className="w-3.5 h-3.5" />
            存檔
          </button>
        </div>
      </header>

      <div key={step} className="flex-1 min-h-0 overflow-y-auto px-5 py-4 space-y-5">
        {step === 0 ? (
          <>
            <p className="text-slate-300 leading-relaxed max-w-3xl">
              點選艦艇編入或移出艦隊。只有這裡選的艦艇會在結算時依剩餘耐久折算成下一時代的資源；戰鬥中叫來的增援不計入。沒用完的資源會保留。
            </p>
            {FLEET_GROUPS.map((g) => {
              const options = roster.filter((o) => o.group === g.id);
              if (options.length === 0) return null;
              return (
                <section key={g.id}>
                  <h2 className="text-[13px] font-bold text-[#80DEEA] mb-2">{g.label}</h2>
                  <div className="grid gap-2.5 grid-cols-[repeat(auto-fill,minmax(218px,1fr))]">
                    {options.map((o) => (
                      <ShipCard key={o.id} option={o} chosen={story.fleet.includes(o.id)} affordable={o.price <= left} onToggle={() => onChange(toggleShip(story, o.id))} />
                    ))}
                  </div>
                </section>
              );
            })}
          </>
        ) : (
          <AirWingPanel story={story} onChange={onChange} />
        )}
      </div>

      <footer className="shrink-0 border-t border-[#1E3A5F] bg-[#071322] px-5 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-5 text-sm tabular-nums">
          <span className="text-slate-300">
            艦艇 <b className="text-white">{story.fleet.length}</b> 艘
          </span>
          <span className="text-slate-300">
            已用 <b className="text-white">{cost}</b> / {story.budget}
          </span>
          <span className="text-slate-300">
            剩餘資源 <b className="text-[#FFD54F] text-lg">{left}</b>
          </span>
          {noLanding && <span className="text-xs text-amber-300">未編入兩棲艦艇，攻島需在戰鬥中叫增援</span>}
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={step === 0 ? onBack : () => setStep(0)}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded border border-[#1E3A5F] bg-[#0B233A] hover:bg-[#14375A] text-[#90CAF9] font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            {step === 0 ? '主選單' : '上一步'}
          </button>
          <button
            type="button"
            onClick={step === 0 ? () => setStep(1) : onConfirm}
            className="flex items-center gap-2 px-6 py-2.5 rounded bg-[#1976D2] hover:bg-[#2196F3] text-white font-bold text-sm"
          >
            {step === 0 ? '下一步：編排艦載機' : '艦隊出航'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </main>
  );
};
