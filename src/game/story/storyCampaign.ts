import type { Era, Ship } from '../../types/game';
import type { AirWings } from './airWing';
import { fleetRoster } from './fleetRoster';

export const STORY_ERAS: { era: Era; title: string; years: string }[] = [
  { era: 'era1', title: '時代一', years: '1942' },
  { era: 'era2', title: '時代二', years: '1944–45' },
  { era: 'era3', title: '時代三', years: '1950–53' },
  { era: 'era4', title: '時代四', years: '1965–73' },
  { era: 'era5', title: '時代五', years: '1983–91' },
];

/**
 * Fleet resources command hands out for each era. The first buys era one's standard task force; the later
 * ones top up what a normal victory salvages (the flagship and about 70 % of the fleet) to that era's standard task force.
 */
export const COMMAND_GRANT: Record<Era, number> = { era1: 3810, era2: 1600, era3: 400, era4: 2500, era5: 4450 };

/** Share of a surviving, undamaged ship's price that is turned back into resources. */
export const SALVAGE_RATE = 0.6;

/** Progress through the story campaign. The budget is only charged when the era is won, so a defeat can be retried. */
export interface StoryCampaign {
  era: Era;
  /** Resources available for this era's fleet. */
  budget: number;
  /** Ships chosen for this era (ids of the fleet roster). */
  fleet: string[];
  /** Air wings the player changed. */
  wings?: AirWings;
}

export const newStoryCampaign = (): StoryCampaign => startEra('era1', COMMAND_GRANT.era1);

function startEra(era: Era, budget: number): StoryCampaign {
  return { era, budget, fleet: suggestedFleet(era, budget) };
}

/** The flagship is assigned by command free of charge; every other ship costs its price. */
export function fleetCost(era: Era, ids: readonly string[]): number {
  return fleetRoster(era).reduce((sum, o) => (ids.includes(o.id) && !o.flagship ? sum + o.price : sum), 0);
}

/** As much of the era's standard task force as the budget allows, flagship first. */
export function suggestedFleet(era: Era, budget: number): string[] {
  let left = budget;
  const ids: string[] = [];
  for (const o of fleetRoster(era)) {
    if (o.flagship) ids.push(o.id);
    else if (o.standard && o.price <= left) {
      ids.push(o.id);
      left -= o.price;
    }
  }
  return ids;
}

/** Adds or removes a ship; the flagship stays, and a ship the budget cannot cover is not added. */
export function toggleShip(c: StoryCampaign, id: string): StoryCampaign {
  const option = fleetRoster(c.era).find((o) => o.id === id);
  if (!option || option.flagship) return c;
  if (c.fleet.includes(id)) return { ...c, fleet: c.fleet.filter((f) => f !== id) };
  if (fleetCost(c.era, c.fleet) + option.price > c.budget) return c;
  return { ...c, fleet: [...c.fleet, id] };
}

export interface SettlementLine {
  id: string;
  name: string;
  /** Remaining health, 0 to 1; 0 = lost. */
  health: number;
  value: number;
}

export interface Settlement {
  lines: SettlementLine[];
  /** Resources from the surviving ships. */
  salvage: number;
  /** Resources left over from choosing this era's fleet. */
  unspent: number;
  /** Command's grant for the next era. */
  grant: number;
  /** Null after the last era: the campaign is won. */
  nextEra: Era | null;
  nextBudget: number;
}

/**
 * Turns the ships still afloat into resources for the next era. Only the fleet chosen before the battle
 * counts; reinforcements called in during it belong to the theatre command and stay behind.
 */
export function settleEra(c: StoryCampaign, playerShips: readonly Ship[]): Settlement {
  const afloat = new Map(playerShips.filter((s) => !s.isSunk).map((s) => [s.id, s]));
  const lines = fleetRoster(c.era)
    .filter((o) => c.fleet.includes(o.id))
    .map((o): SettlementLine => {
      const ship = afloat.get(o.id);
      const health = ship ? Math.max(0, Math.min(1, ship.health / ship.maxHealth)) : 0;
      return { id: o.id, name: o.name, health, value: Math.round(o.price * SALVAGE_RATE * health) };
    });
  const salvage = lines.reduce((sum, l) => sum + l.value, 0);
  const unspent = c.budget - fleetCost(c.era, c.fleet);
  const next = STORY_ERAS[STORY_ERAS.findIndex((e) => e.era === c.era) + 1];
  const grant = next ? COMMAND_GRANT[next.era] : 0;
  return { lines, salvage, unspent, grant, nextEra: next?.era ?? null, nextBudget: salvage + unspent + grant };
}

/** The next era, with the settled resources to spend; null once the last era is won. */
export function advance(s: Settlement): StoryCampaign | null {
  return s.nextEra ? startEra(s.nextEra, s.nextBudget) : null;
}
