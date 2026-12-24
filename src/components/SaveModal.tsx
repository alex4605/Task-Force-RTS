import React, { useEffect, useState } from 'react';
import { FolderOpen, Save, Trash2, X } from 'lucide-react';
import { AUTO_SLOTS, MANUAL_SLOTS, SaveInfo, SaveSlot, isReadable } from '../game/save/saveFile';
import { STORY_ERAS } from '../game/story/storyCampaign';

interface SaveModalProps {
  saves: SaveInfo[];
  canSave: boolean;
  /** Something is under way that loading would replace. */
  replacesGame: boolean;
  /** Result of the last action, in words. */
  message: { text: string; error: boolean } | null;
  busy: boolean;
  onSave: (slot: SaveSlot) => void;
  onLoad: (slot: SaveSlot) => void;
  onDelete: (slot: SaveSlot) => void;
  onClose: () => void;
}

const slotName = (slot: SaveSlot): string =>
  slot === 'auto-story' ? '自動存檔 · 劇情' : slot === 'auto-single' ? '自動存檔 · 獨立' : `存檔 ${MANUAL_SLOTS.indexOf(slot as (typeof MANUAL_SLOTS)[number]) + 1}`;

/** "劇情戰役 · 時代三（1950–53）· 已交戰 12:05" */
export function describeSave(info: SaveInfo): string {
  const era = STORY_ERAS.find((e) => e.era === info.era)!;
  const t = info.gameTime === null ? null : Math.floor(info.gameTime);
  const stage = t === null ? '編組艦隊中' : `已交戰 ${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  return `${info.story ? '劇情戰役' : '獨立戰役'} · ${era.title}（${era.years}）· ${stage}`;
}

const BUTTON = 'flex items-center gap-1.5 px-3 py-1.5 rounded border font-bold transition-colors disabled:opacity-40 disabled:pointer-events-none';

export const SaveModal: React.FC<SaveModalProps> = ({ saves, canSave, replacesGame, message, busy, onSave, onLoad, onDelete, onClose }) => {
  // The action waiting for a second click: overwriting, deleting, or leaving the battle under way
  const [confirming, setConfirming] = useState<string | null>(null);

  useEffect(() => {
    // Keys belong to this window while it is open, not to the battle behind it
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      e.stopImmediatePropagation();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);

  const act = (key: string, needsConfirm: boolean, run: () => void) => {
    if (needsConfirm && confirming !== key) {
      setConfirming(key);
      return;
    }
    setConfirming(null);
    run();
  };

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div role="dialog" aria-label="存檔與讀檔" className="bg-[#071322] border border-[#1E3A5F] rounded-xl max-w-2xl w-full max-h-full overflow-y-auto p-6 shadow-2xl flex flex-col gap-3 font-mono text-xs text-slate-100">
        <div className="flex items-center justify-between border-b border-[#1E3A5F] pb-3">
          <h2 className="flex items-center gap-2 text-base font-bold text-[#E0F7FA]">
            <Save className="w-5 h-5 text-[#80DEEA]" />
            {canSave ? '存檔與讀檔' : '讀取存檔'}
          </h2>
          <button onClick={onClose} title="關閉" className="p-1.5 rounded-lg text-[#90CAF9] hover:text-white hover:bg-[#1E3A5F]/50 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <ul className="space-y-2">
          {[...AUTO_SLOTS, ...MANUAL_SLOTS].map((slot) => {
            const info = saves.find((s) => s.slot === slot);
            const isAuto = (AUTO_SLOTS as readonly string[]).includes(slot);
            const readable = !!info && isReadable(info);
            return (
              <li key={slot} className="flex flex-wrap items-center justify-between gap-2 bg-[#040C16] border border-[#1E3A5F] rounded-lg px-3 py-2.5">
                <div className="min-w-0">
                  <div className={`font-bold ${isAuto ? 'text-[#FFD54F]' : 'text-[#80DEEA]'}`}>{slotName(slot)}</div>
                  {info ? (
                    <>
                      <div className="text-slate-200">{describeSave(info)}</div>
                      <div className="text-[10.5px] text-slate-400">
                        {new Date(info.savedAt).toLocaleString('zh-TW', { hour12: false })}
                        {info.budget !== null && ` · 本時代資源 ${info.budget}`}
                        {!readable && <span className="text-amber-300"> · 舊版存檔，無法讀取</span>}
                      </div>
                    </>
                  ) : (
                    <div className="text-slate-500">空白</div>
                  )}
                </div>
                <div className="flex items-center gap-1.5">
                  {canSave && !isAuto && (
                    <button disabled={busy} onClick={() => act(`save-${slot}`, !!info, () => onSave(slot))} className={`${BUTTON} bg-[#1976D2] hover:bg-[#2196F3] border-[#1976D2] text-white`}>
                      <Save className="w-3.5 h-3.5" />
                      {confirming === `save-${slot}` ? '確定覆蓋' : '存檔'}
                    </button>
                  )}
                  {info && (
                    <>
                      <button
                        disabled={busy || !readable}
                        onClick={() => act(`load-${slot}`, replacesGame, () => onLoad(slot))}
                        className={`${BUTTON} bg-[#0B233A] hover:bg-[#14375A] border-emerald-500/60 text-emerald-300`}
                      >
                        <FolderOpen className="w-3.5 h-3.5" />
                        {confirming === `load-${slot}` ? '確定放棄目前進度' : '讀取'}
                      </button>
                      <button
                        disabled={busy}
                        title="刪除存檔"
                        aria-label={`刪除${slotName(slot)}`}
                        onClick={() => act(`delete-${slot}`, true, () => onDelete(slot))}
                        className={`${BUTTON} bg-[#0B233A] hover:bg-[#3A1414] border-[#1E3A5F] text-[#E57373]`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        {confirming === `delete-${slot}` && '確定刪除'}
                      </button>
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        <p role="status" className={`min-h-4 ${message?.error ? 'text-[#E57373]' : 'text-emerald-300'}`}>
          {busy ? '處理中…' : message?.text}
        </p>
        <p className="text-[10.5px] text-slate-400 leading-relaxed">
          存檔只保存在這台裝置的這個瀏覽器裡，清除瀏覽器資料會一併刪除。交戰中每分鐘自動存檔一次。
        </p>
      </div>
    </div>
  );
};
