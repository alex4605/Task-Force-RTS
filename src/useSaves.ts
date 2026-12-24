import { useCallback, useEffect, useRef, useState } from 'react';
import { SaveBody, SaveFile, SaveInfo, SaveSlot } from './game/save/saveFile';
import { deleteSave, listSaves, readSave, writeSave } from './saveStore';

/** Seconds of fighting between automatic saves. */
const AUTOSAVE_EVERY = 60;

interface SaveSession {
  /** The game as it stands, or null when there is nothing to save. */
  capture: (slot: SaveSlot) => SaveFile | null;
  /** Puts a save back; returns what went wrong, if anything. */
  restore: (body: SaveBody) => string | null;
  autoSlot: SaveSlot;
  /** A battle is being fought at this moment. */
  isFighting: () => boolean;
  /** Not a good moment: the automatic save waits a little. */
  shouldWait: () => boolean;
}

export function useSaves(session: SaveSession) {
  const [saves, setSaves] = useState<SaveInfo[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ text: string; error: boolean } | null>(null);
  const latest = useRef(session);
  useEffect(() => {
    latest.current = session;
  });

  const run = useCallback(async (failure: string, work: () => Promise<string | null>) => {
    setBusy(true);
    try {
      const done = await work();
      setMessage(done ? { text: done, error: false } : null);
      setSaves(await listSaves());
    } catch (e) {
      console.error(failure, e);
      setMessage({ text: `${failure}：${e instanceof Error ? e.message : String(e)}`, error: true });
    } finally {
      setBusy(false);
    }
  }, []);

  /** Quiet, but a failure is shown the next time the save window opens. */
  const store = useCallback(
    (file: SaveFile | null) => {
      if (file) void run('自動存檔失敗', () => writeSave(file).then(() => null));
    },
    [run]
  );
  const autosave = useCallback(() => store(latest.current.capture(latest.current.autoSlot)), [store]);

  useEffect(() => {
    void run('無法使用瀏覽器儲存空間', () => Promise.resolve(null));
  }, [run]);

  useEffect(() => {
    let fought = 0;
    const timer = setInterval(() => {
      if (!latest.current.isFighting()) return;
      fought++;
      if (fought < AUTOSAVE_EVERY || (latest.current.shouldWait() && fought < AUTOSAVE_EVERY + 20)) return;
      fought = 0;
      autosave();
    }, 1000);
    const onHide = () => {
      if (document.visibilityState === 'hidden' && latest.current.isFighting()) autosave();
    };
    document.addEventListener('visibilitychange', onHide);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onHide);
    };
  }, [autosave]);

  return {
    saves,
    isOpen,
    busy,
    message,
    store,
    autosave,
    open: () => {
      setMessage((m) => (m?.error ? m : null));
      setIsOpen(true);
    },
    close: () => {
      setIsOpen(false);
      setMessage(null);
    },
    save: (slot: SaveSlot) =>
      void run('存檔失敗', async () => {
        const file = latest.current.capture(slot);
        if (!file) throw new Error('目前沒有可存的進度');
        await writeSave(file);
        return '已存檔';
      }),
    load: (slot: SaveSlot) =>
      void run('讀檔失敗', async () => {
        const body = await readSave(slot);
        if (!body) throw new Error('找不到這個存檔');
        const problem = latest.current.restore(body);
        if (problem) {
          setIsOpen(true);
          throw new Error(problem);
        }
        setIsOpen(false);
        return null;
      }),
    remove: (slot: SaveSlot) => void run('刪除失敗', () => deleteSave(slot).then(() => '已刪除')),
  };
}
