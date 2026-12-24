import type { Era, GameScore } from '../../types/game';
import type { GameEngine } from '../engine';
import type { StoryCampaign } from '../story/storyCampaign';
import { BattleSave, captureBattle } from './battleSave';

/** Raise when older saves can no longer be read. */
export const SAVE_VERSION = 1;

export const MANUAL_SLOTS = ['slot1', 'slot2', 'slot3', 'slot4', 'slot5', 'slot6'] as const;
/** One automatic save per mode, so that a single battle never replaces a campaign's progress. */
export const AUTO_SLOTS = ['auto-story', 'auto-single'] as const;
export type SaveSlot = (typeof MANUAL_SLOTS)[number] | (typeof AUTO_SLOTS)[number];

/** What the list of saves shows. */
export interface SaveInfo {
  slot: SaveSlot;
  version: number;
  savedAt: number;
  story: boolean;
  era: Era;
  /** Seconds fought; null when the fleet for the next battle was still being chosen. */
  gameTime: number | null;
  /** Story campaign: resources for the era's fleet. */
  budget: number | null;
}

export type OpeningDialog = 'briefing' | 'airPrep' | null;

export interface SaveBody {
  /** Campaign progress. Also kept with a standalone battle, which may be fought in between. */
  story: StoryCampaign | null;
  /** Null: the player was choosing the story fleet. */
  battle: BattleSave | null;
  isStoryBattle: boolean;
  /** Carried from era to era in a campaign. */
  score: GameScore;
  dialog: OpeningDialog;
  camera: { x: number; y: number } | null;
}

export interface SaveFile {
  info: SaveInfo;
  body: SaveBody;
}

export function battleSaveFile(slot: SaveSlot, engine: GameEngine, rest: Omit<SaveBody, 'battle' | 'score'>, now: number): SaveFile {
  return {
    info: {
      slot,
      version: SAVE_VERSION,
      savedAt: now,
      story: rest.isStoryBattle,
      era: engine.era,
      gameTime: engine.gameTime,
      budget: rest.isStoryBattle ? rest.story?.budget ?? null : null,
    },
    body: { ...rest, score: { ...engine.score }, battle: captureBattle(engine) },
  };
}

export function fleetSaveFile(slot: SaveSlot, story: StoryCampaign, score: GameScore, now: number): SaveFile {
  return {
    info: { slot, version: SAVE_VERSION, savedAt: now, story: true, era: story.era, gameTime: null, budget: story.budget },
    body: { story, battle: null, isStoryBattle: false, score: { ...score }, dialog: null, camera: null },
  };
}

export const isReadable = (info: SaveInfo): boolean => info.version === SAVE_VERSION;
