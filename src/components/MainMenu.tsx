import React from 'react';
import { ArrowRight, BookOpen, Compass, FolderOpen, Map as MapIcon, Play, RotateCcw } from 'lucide-react';
import { STORY_ERAS, StoryCampaign } from '../game/story/storyCampaign';

interface MainMenuProps {
  /** A battle is waiting, paused. */
  canResume: boolean;
  /** That battle belongs to the story campaign: choosing a fleet again abandons it. */
  storyBattleWaiting: boolean;
  story: StoryCampaign | null;
  /** The latest save, in words; null when there is none. */
  latestSave: string | null;
  onLoadLatest: () => void;
  onOpenSaves: () => void;
  onResume: () => void;
  onStandalone: () => void;
  onNewStory: () => void;
  onContinueStory: () => void;
}

const CARD = 'flex flex-col gap-3 bg-[#071322]/95 border border-[#1E3A5F] rounded-xl p-6 shadow-2xl';
const PRIMARY =
  'flex items-center justify-center gap-2 px-5 py-2.5 bg-[#1976D2] hover:bg-[#2196F3] text-white rounded font-bold text-sm transition-colors active:scale-[0.98]';
const RESUME =
  'flex items-center justify-center gap-2 px-10 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded font-bold text-sm transition-colors active:scale-[0.98]';
const SECONDARY =
  'flex items-center justify-center gap-2 px-5 py-2 bg-[#0B233A] hover:bg-[#14375A] border border-[#1E3A5F] text-[#90CAF9] rounded font-bold text-xs transition-colors active:scale-[0.98]';

export const MainMenu: React.FC<MainMenuProps> = ({ canResume, storyBattleWaiting, story, latestSave, onLoadLatest, onOpenSaves, onResume, onStandalone, onNewStory, onContinueStory }) => {
  const reached = story ? STORY_ERAS.findIndex((e) => e.era === story.era) : -1;
  return (
    <main
      className="w-screen h-dvh overflow-y-auto text-slate-100 font-mono select-none"
      style={{
        backgroundColor: '#050d18',
        backgroundImage:
          'radial-gradient(circle at 50% 30%, rgba(25,118,210,0.22), transparent 60%), repeating-radial-gradient(circle at 50% 30%, transparent 0 118px, rgba(128,222,234,0.07) 118px 120px)',
      }}
    >
      <div className="min-h-full max-w-4xl mx-auto px-4 py-10 flex flex-col justify-center gap-8">
        <header className="text-center space-y-3">
          <Compass className="w-12 h-12 mx-auto text-[#80DEEA]" />
          <h1 className="text-4xl sm:text-5xl font-bold tracking-wider text-[#E0F7FA]">特遣艦隊 RTS</h1>
          <p className="text-sm text-[#90CAF9]">從 1942 年的所羅門群島到冷戰終局的北海</p>
        </header>

        {(canResume || latestSave) && (
          <div className="self-center flex flex-col items-stretch gap-2 text-center">
            {canResume ? (
              <button type="button" onClick={onResume} className={RESUME}>
                <Play className="w-4 h-4" />
                繼續目前作戰
              </button>
            ) : (
              <button type="button" onClick={onLoadLatest} className={RESUME}>
                <Play className="w-4 h-4" />
                繼續上次遊戲
              </button>
            )}
            {!canResume && <p className="text-[11px] text-slate-300">{latestSave}</p>}
            <button type="button" onClick={onOpenSaves} className={SECONDARY}>
              <FolderOpen className="w-3.5 h-3.5" />
              讀取存檔
            </button>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-5">
          <section className={CARD}>
            <h2 className="flex items-center gap-2 text-xl font-bold text-[#E0F7FA]">
              <MapIcon className="w-5 h-5 text-[#80DEEA]" />
              獨立戰役模式
            </h2>
            <p className="text-xs leading-relaxed text-slate-300 grow">
              使用標準編制直接開戰，可隨時切換五個時代。每場戰役各自獨立，地圖每局隨機生成。
            </p>
            <button type="button" onClick={onStandalone} className={PRIMARY}>
              開始獨立戰役
              <ArrowRight className="w-4 h-4" />
            </button>
          </section>

          <section className={`${CARD} border-[#FFD54F]/50`}>
            <h2 className="flex items-center gap-2 text-xl font-bold text-[#E0F7FA]">
              <BookOpen className="w-5 h-5 text-[#FFD54F]" />
              劇情戰役模式
            </h2>
            <p className="text-xs leading-relaxed text-slate-300 grow">
              自己挑選艦隊與艦載機，依序打完五個時代。每次結算時，倖存的艦艇會折算成資源，用來編組下一個時代的艦隊。
            </p>
            <ol className="flex gap-1.5" aria-label="戰役進度">
              {STORY_ERAS.map((e, i) => (
                <li
                  key={e.era}
                  className={`flex-1 rounded border px-1 py-1.5 text-center text-[10px] leading-tight ${
                    i === reached
                      ? 'border-[#FFD54F] text-[#FFD54F] bg-[#FFD54F]/10'
                      : i < reached
                      ? 'border-emerald-500/60 text-emerald-300'
                      : 'border-[#1E3A5F] text-[#90CAF9]/80'
                  }`}
                >
                  {e.title}
                  <br />
                  {e.years}
                </li>
              ))}
            </ol>
            {story ? (
              <>
                <button type="button" onClick={onContinueStory} className={PRIMARY}>
                  {storyBattleWaiting ? '放棄目前作戰，重新編組艦隊' : `編組${STORY_ERAS[reached].title}艦隊（資源 ${story.budget}）`}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button type="button" onClick={onNewStory} className={SECONDARY}>
                  <RotateCcw className="w-3.5 h-3.5" />
                  放棄進度，從時代一重新開始
                </button>
              </>
            ) : (
              <button type="button" onClick={onNewStory} className={PRIMARY}>
                開始劇情戰役
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </section>
        </div>
      </div>
    </main>
  );
};
