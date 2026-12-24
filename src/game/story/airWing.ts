import type { AircraftModel, Era, Ship } from '../../types/game';
import { getAfbModelsForEra, getCarrierModelsForEra } from '../airWingCatalog';

/** Aircraft on deck by type, per ship id; ships without an entry sail with their standard air wing. */
export type AirWings = Record<string, Record<string, number>>;

export interface WingSlot {
  model: AircraftModel;
  label: string;
  count: number;
  /** The most of this type the ship operates. */
  max: number;
}

const ALL_ERAS: Era[] = ['era1', 'era2', 'era3', 'era4', 'era5'];

function labelOf(model: string, era: Era): string {
  for (const e of [era, ...ALL_ERAS]) {
    const def = getCarrierModelsForEra(e).find((d) => d.model === model) ?? getAfbModelsForEra(e).find((d) => d.id === model);
    if (def) return def.label;
  }
  return model.toUpperCase();
}

/** A ship whose air wing can be chosen (cruisers' floatplanes and helicopters come with the ship). */
export const hasAirWing = (ship: Ship): boolean => !!ship.carrierPlanes;

/** Aircraft the deck holds: as many as the standard air wing. */
export const deckSpace = (ship: Ship): number => Object.values(ship.carrierPlanes?.ready ?? {}).reduce((a, b) => a + b, 0);

/** The ship's air wing as chosen, kept to the types and numbers she can operate. */
export function airWing(ship: Ship, era: Era, wings: AirWings | undefined): WingSlot[] {
  const planes = ship.carrierPlanes;
  if (!planes) return [];
  const chosen = wings?.[ship.id];
  let left = deckSpace(ship);
  return [...new Set([...Object.keys(planes.ready), ...Object.keys(planes.maxPerType)])].map((model) => {
    const standard = planes.ready[model] ?? 0;
    const max = Math.max(standard, planes.maxPerType[model] ?? 0);
    const count = Math.max(0, Math.min(left, max, Math.floor(chosen ? chosen[model] ?? 0 : standard)));
    left -= count;
    return { model: model as AircraftModel, label: labelOf(model, era), count, max };
  });
}

/** `wings` with `count` aircraft of one type on `ship`, or as many as there is room for. */
export function setPlanes(wings: AirWings | undefined, ship: Ship, era: Era, model: string, count: number): AirWings {
  const slots = airWing(ship, era, wings);
  const others = slots.reduce((sum, s) => (s.model === model ? sum : sum + s.count), 0);
  const entry = slots.map((s) => [s.model, s.model === model ? Math.max(0, Math.min(count, s.max, deckSpace(ship) - others)) : s.count]);
  return { ...wings, [ship.id]: Object.fromEntries(entry) as Record<string, number> };
}
