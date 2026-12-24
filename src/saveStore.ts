import type { SaveBody, SaveFile, SaveInfo, SaveSlot } from './game/save/saveFile';

/**
 * Saves in the browser's IndexedDB (a battle is about half a megabyte, too much for several in
 * localStorage). The list and the contents are kept apart, so that listing does not read every battle.
 */
const DB = 'task-force-rts';
const INFO = 'info';
const BODY = 'body';

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => {
      req.result.createObjectStore(INFO);
      req.result.createObjectStore(BODY);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

/** Runs `work` in one transaction, all of it or nothing, and gives its request's result once committed. */
async function transact<T>(mode: IDBTransactionMode, work: (tx: IDBTransaction) => IDBRequest<T> | void): Promise<T | undefined> {
  const db = await open();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction([INFO, BODY], mode);
      const req = work(tx);
      tx.oncomplete = () => resolve(req?.result);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

export async function listSaves(): Promise<SaveInfo[]> {
  const all = await transact<SaveInfo[]>('readonly', (tx) => tx.objectStore(INFO).getAll() as IDBRequest<SaveInfo[]>);
  return (all ?? []).sort((a, b) => b.savedAt - a.savedAt);
}

export async function writeSave(save: SaveFile): Promise<void> {
  // As text: smaller than a structured clone, and what is read back is exactly what was written
  const body = JSON.stringify(save.body);
  await transact('readwrite', (tx) => {
    tx.objectStore(INFO).put(save.info, save.info.slot);
    tx.objectStore(BODY).put(body, save.info.slot);
  });
}

export async function readSave(slot: SaveSlot): Promise<SaveBody | null> {
  const text = await transact<string | undefined>('readonly', (tx) => tx.objectStore(BODY).get(slot) as IDBRequest<string | undefined>);
  return text ? (JSON.parse(text) as SaveBody) : null;
}

export async function deleteSave(slot: SaveSlot): Promise<void> {
  await transact('readwrite', (tx) => {
    tx.objectStore(INFO).delete(slot);
    tx.objectStore(BODY).delete(slot);
  });
}
