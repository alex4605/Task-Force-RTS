import type { Era, Ship, Vector2D } from '../../types/game';
import { addLandingGroup } from '../landingGroup';
import { codexFleetShips, createConvoyEscortShip } from '../procedural';
import { getRequisitionCatalog } from '../requisition';
import { AirWings, airWing } from './airWing';

export type FleetGroup = 'carrier' | 'capital' | 'escort' | 'submarine' | 'amphibious' | 'small';

export const FLEET_GROUPS: { id: FleetGroup; label: string }[] = [
  { id: 'carrier', label: '航空母艦' },
  { id: 'capital', label: '戰艦與巡洋艦' },
  { id: 'escort', label: '驅逐艦與護航艦' },
  { id: 'submarine', label: '潛艦' },
  { id: 'amphibious', label: '兩棲艦艇' },
  { id: 'small', label: '巡邏與內河艇' },
];

interface ShipClass {
  cls: string;
  group: FleetGroup;
  /** The class's reinforcement-menu tag (same price as in battle), or a price for classes not sold there. */
  price: string | number;
  /** Ships of the era's standard task force, by id. */
  standard?: string[];
  /** Sister ships that can be added, by name. */
  sisters?: string[];
  /** Classes outside the standard task force are built from this escort type. */
  build?: 'ss' | 'cl';
}

/** What each era's command can assign: the standard task force and sister ships in commission at the time. */
const CLASSES: Record<Era, ShipClass[]> = {
  era1: [
    { cls: '約克鎮級航空母艦', group: 'carrier', price: 1200, standard: ['player-cv'], sisters: ['USS Hornet (CV-8)'] },
    { cls: '北卡羅來納級戰艦', group: 'capital', price: 'bb', standard: ['player-bb1'], sisters: ['USS North Carolina (BB-55)'] },
    { cls: '紐奧良級重巡洋艦', group: 'capital', price: 'ca', standard: ['player-ca1'], sisters: ['USS Minneapolis (CA-36)'] },
    { cls: '波特蘭級重巡洋艦', group: 'capital', price: 'ca', standard: ['player-ca2'], sisters: ['USS Indianapolis (CA-35)'] },
    { cls: '亞特蘭大級防空巡洋艦', group: 'capital', price: 'cl', standard: ['player-cl1'], sisters: ['USS San Juan (CL-54)'] },
    { cls: '弗萊徹級驅逐艦', group: 'escort', price: 'dd', standard: ['player-dd1', 'player-dd2', 'player-dd3'], sisters: ['USS Nicholas (DD-449)', 'USS De Haven (DD-469)'] },
    { cls: '貓鯊級潛艦', group: 'submarine', price: 'ss', build: 'ss', sisters: ['USS Gato (SS-212)', 'USS Greenling (SS-213)'] },
    { cls: '希金斯登陸艇', group: 'amphibious', price: 'lcvp', standard: ['player-lcvp-1', 'player-lcvp-2'] },
    { cls: '戰車登陸艦', group: 'amphibious', price: 'lst', standard: ['player-lst-1'] },
    { cls: 'PT 魚雷艇', group: 'small', price: 80, standard: ['player-pt-109', 'player-pt-59'] },
  ],
  era2: [
    { cls: '艾塞克斯級航空母艦', group: 'carrier', price: 1300, standard: ['player-cv'], sisters: ['USS Yorktown (CV-10)'] },
    { cls: '卡薩布蘭卡級護航航艦', group: 'carrier', price: 480, standard: ['player-cve1'], sisters: ['USS White Plains (CVE-66)'] },
    { cls: '愛荷華級戰艦', group: 'capital', price: 'bb', standard: ['player-bb1'], sisters: ['USS New Jersey (BB-62)'] },
    { cls: '巴爾的摩級重巡洋艦', group: 'capital', price: 'ca', standard: ['player-ca1'], sisters: ['USS Boston (CA-69)'] },
    { cls: '克里夫蘭級輕巡洋艦', group: 'capital', price: 'cl', standard: ['player-cl1'], sisters: ['USS Santa Fe (CL-60)', 'USS Biloxi (CL-80)'] },
    { cls: '弗萊徹級驅逐艦', group: 'escort', price: 'dd', standard: ['player-dd1', 'player-dd2'], sisters: ['USS Heermann (DD-532)', 'USS Kidd (DD-661)'] },
    { cls: '約翰·巴特勒級護航驅逐艦', group: 'escort', price: 200, standard: ['player-de1'], sisters: ['USS Raymond (DE-341)'] },
    { cls: '白魚級潛艦', group: 'submarine', price: 'ss', build: 'ss', sisters: ['USS Balao (SS-285)', 'USS Sea Dog (SS-401)'] },
    { cls: '希金斯登陸艇', group: 'amphibious', price: 'lcvp', standard: ['player-lcvp-1', 'player-lcvp-2'] },
    { cls: '戰車登陸艦', group: 'amphibious', price: 'lst', standard: ['player-lst-1'] },
    { cls: '火箭登陸支援艦', group: 'amphibious', price: 240, standard: ['player-lsmr-1'] },
    { cls: 'PT 魚雷艇', group: 'small', price: 80, standard: ['player-pt-137', 'player-pt-493'] },
  ],
  era3: [
    { cls: '艾塞克斯級航空母艦（SCB-27A）', group: 'carrier', price: 1300, standard: ['player-cv'], sisters: ['USS Essex (CV-9 SCB-27A)'] },
    { cls: '愛荷華級戰艦', group: 'capital', price: 'bb_missouri', standard: ['player-bb1'], sisters: ['USS Wisconsin (BB-64)'] },
    { cls: '得梅因級重巡洋艦', group: 'capital', price: 'ca_desmoines', standard: ['player-ca1'], sisters: ['USS Salem (CA-139)'] },
    { cls: '伍斯特級防空巡洋艦', group: 'capital', price: 'cl', build: 'cl', sisters: ['USS Worcester (CL-144)'] },
    { cls: '基靈級驅逐艦', group: 'escort', price: 'dd_gearing', standard: ['player-dd1', 'player-dd2'], sisters: ['USS Rowan (DD-782)', 'USS Henderson (DD-785)'] },
    { cls: '刺尾鯛級潛艦', group: 'submarine', price: 'ss', build: 'ss', sisters: ['USS Tang (SS-563)', 'USS Trigger (SS-564)'] },
    { cls: '希金斯登陸艇', group: 'amphibious', price: 'lcvp', standard: ['player-lcvp-1', 'player-lcvp-2'] },
    { cls: '戰車登陸艦', group: 'amphibious', price: 'lst', standard: ['player-lst-1'] },
    { cls: '可敬級掃雷艦', group: 'small', price: 130, standard: ['player-am-275'] },
  ],
  era4: [
    { cls: '小鷹級航空母艦', group: 'carrier', price: 'cv63', standard: ['player-cv'], sisters: ['USS Constellation (CV-64)'] },
    { cls: '愛荷華級戰艦', group: 'capital', price: 1050, standard: ['player-bb1'] },
    { cls: '貝爾納普級飛彈巡洋艦', group: 'capital', price: 'cg', standard: ['player-cg1'], sisters: ['USS Sterett (CG-31)', 'USS Jouett (CG-29)'] },
    { cls: '亞當斯級飛彈驅逐艦', group: 'escort', price: 'ddg', standard: ['player-ddg1'], sisters: ['USS Cochrane (DDG-21)', 'USS Waddell (DDG-24)'] },
    { cls: '雪曼級驅逐艦', group: 'escort', price: 'dd', standard: ['player-dd1'], sisters: ['USS Turner Joy (DD-951)', 'USS Edson (DD-946)'] },
    { cls: '諾克斯級巡防艦', group: 'escort', price: 'ffg', standard: ['player-ffg1'], sisters: ['USS Kirk (FF-1087)'] },
    { cls: '鱘魚級攻擊核潛艦', group: 'submarine', price: 'ss', build: 'ss', sisters: ['USS Sturgeon (SSN-637)', 'USS Queenfish (SSN-651)'] },
    { cls: '硫磺島級兩棲突擊艦', group: 'amphibious', price: 'lph', standard: ['player-lph1'], sisters: ['USS Okinawa (LPH-3)'] },
    { cls: 'LCM-8 機械化登陸艇', group: 'amphibious', price: 'lcm8', standard: ['player-lcm-1', 'player-lcm-2'] },
    { cls: '紐波特級戰車登陸艦', group: 'amphibious', price: 260, standard: ['player-lst-1'] },
    { cls: 'PBR 內河巡邏艇', group: 'small', price: 60, standard: ['player-pbr1', 'player-pbr2'] },
    { cls: '艾許維爾級巡邏砲艇', group: 'small', price: 130, standard: ['player-pg-84'] },
    { cls: '快艇 PCF', group: 'small', price: 50, standard: ['player-pcf-94'] },
  ],
  era5: [
    { cls: '尼米茲級核動力航空母艦', group: 'carrier', price: 'cvn', standard: ['player-cv'], sisters: ['USS Dwight D. Eisenhower (CVN-69)'] },
    { cls: '愛荷華級戰艦（近代化）', group: 'capital', price: 'bb_iowa_mod', standard: ['player-bb1'], sisters: ['USS New Jersey (BB-62 Modernized)'] },
    { cls: '提康德羅加級神盾巡洋艦', group: 'capital', price: 'cg_tico', standard: ['player-cg1'], sisters: ['USS Yorktown (CG-48)', 'USS Vincennes (CG-49)'] },
    { cls: '維吉尼亞級核動力巡洋艦', group: 'capital', price: 'cg_virginia', standard: ['player-cgn1'], sisters: ['USS Mississippi (CGN-40)'] },
    { cls: '紀德級飛彈驅逐艦', group: 'escort', price: 'ddg_kidd', standard: ['player-ddg1'], sisters: ['USS Scott (DDG-995)'] },
    { cls: '史普魯恩斯級驅逐艦', group: 'escort', price: 'dd_spruance', standard: ['player-dd1'], sisters: ['USS Hewitt (DD-966)', 'USS Elliot (DD-967)'] },
    { cls: '派里級巡防艦', group: 'escort', price: 'ffg_ohp', standard: ['player-ffg1'], sisters: ['USS Stark (FFG-31)', 'USS Jack Williams (FFG-24)'] },
    { cls: '洛杉磯級攻擊核潛艦', group: 'submarine', price: 'ssn_la', standard: ['player-ssn1'], sisters: ['USS Philadelphia (SSN-690)', 'USS Dallas (SSN-700)'] },
    { cls: '塔拉瓦級兩棲突擊艦', group: 'amphibious', price: 'lph', standard: ['player-lha1'], sisters: ['USS Saipan (LHA-2)'] },
    { cls: '奧斯汀級船塢運輸艦', group: 'amphibious', price: 'lpd', standard: ['player-lpd1'], sisters: ['USS Trenton (LPD-14)'] },
    { cls: 'LCAC 氣墊登陸艇', group: 'amphibious', price: 'lcac', standard: ['player-lcac-1', 'player-lcac-2', 'player-lcac1'] },
    { cls: '紐波特級戰車登陸艦', group: 'amphibious', price: 260, standard: ['player-lst-1'] },
    { cls: 'PBR 內河巡邏艇', group: 'small', price: 60, standard: ['player-pbr1', 'player-pbr2'] },
    { cls: '飛馬級水翼飛彈艇', group: 'small', price: 180, standard: ['player-phm-1'] },
  ],
};

/** One ship the player may take into an era of the story campaign. */
export interface FleetOption {
  id: string;
  name: string;
  cls: string;
  group: FleetGroup;
  price: number;
  /** Part of the era's standard task force. */
  standard: boolean;
  /** Always sails: losing her loses the battle. */
  flagship: boolean;
  /** The ship itself, at the origin (for previews and as the pattern for the real one). */
  ship: Ship;
}

/** A sister ship: same class and fit, her own id and name. */
function sisterOf(pattern: Ship, id: string, name: string): Ship {
  const ship = structuredClone(pattern);
  return { ...ship, id, name, codeName: name, isFlagship: false };
}

const rosters = new Map<Era, FleetOption[]>();

/** Every ship available in the era, in display order. */
export function fleetRoster(era: Era): FleetOption[] {
  const known = rosters.get(era);
  if (known) return known;
  const standardFleet = codexFleetShips(era).player;
  addLandingGroup(era, standardFleet);
  const prices = new Map(getRequisitionCatalog(era).map((i) => [i.typeTag, i.cost]));
  const roster: FleetOption[] = [];
  for (const c of CLASSES[era]) {
    const price = typeof c.price === 'number' ? c.price : prices.get(c.price);
    if (price === undefined) throw new Error(`${era}: no price for ${c.cls}`);
    const add = (ship: Ship, standard: boolean) =>
      roster.push({ id: ship.id, name: ship.name, cls: c.cls, group: c.group, price, standard, flagship: !!ship.isFlagship, ship });
    const own = (c.standard ?? []).map((id) => {
      const ship = standardFleet.find((s) => s.id === id);
      if (!ship) throw new Error(`${era}: ${id} is not in the standard fleet`);
      return ship;
    });
    own.forEach((s) => add(s, true));
    const pattern = c.build ? createConvoyEscortShip('story-pattern', c.build, { x: 0, y: 0 }, era) : own[0];
    (c.sisters ?? []).forEach((name) => add(sisterOf(pattern, `story-${name.replace(/[^A-Za-z0-9]+/g, '-')}`, name), false));
  }
  rosters.set(era, roster);
  return roster;
}

/** Clear water kept round a ship added to the anchorage. */
const BERTH = 190;

/** The nearest free berth to the flagship, searched ring by ring. */
function freeBerth(centre: Vector2D, taken: Vector2D[]): Vector2D {
  for (let r = BERTH; ; r += BERTH / 2) {
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const p = { x: centre.x + Math.cos(a) * r, y: centre.y + Math.sin(a) * r };
      if (taken.every((t) => Math.hypot(t.x - p.x, t.y - p.y) >= BERTH)) return p;
    }
  }
}

/** What the player sends to sea in a story battle. */
export interface FleetOrder {
  /** Ids of the fleet roster. */
  ships: readonly string[];
  wings?: AirWings;
}

/** Swaps a battle's standard task force for the ships the player chose; the flagship always sails. */
export function chosenFleet(era: Era, standardFleet: Ship[], order: FleetOrder): Ship[] {
  const wanted = new Set(order.ships);
  const fleet = standardFleet.filter((s) => s.isFlagship || wanted.has(s.id));
  const flagship = standardFleet.find((s) => s.isFlagship);
  if (!flagship) return standardFleet;
  for (const o of fleetRoster(era)) {
    if (o.standard || !wanted.has(o.id)) continue;
    const ship = structuredClone(o.ship);
    fleet.push({ ...ship, pos: freeBerth(flagship.pos, fleet.map((s) => s.pos)), heading: flagship.heading, targetHeading: flagship.heading });
  }
  for (const ship of fleet) {
    if (!ship.carrierPlanes || !order.wings?.[ship.id]) continue;
    ship.carrierPlanes.ready = Object.fromEntries(airWing(ship, era, order.wings).map((s) => [s.model, s.count]));
  }
  return fleet;
}
