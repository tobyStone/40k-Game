import { WORLD_W, WORLD_H, VEHICLE_W, VEHICLE_H, WALL_PAD, SHIP_W, SHIP_H } from './renderer.js';

const HIGH_SCORE_KEY = '40k_scout_perimeter_best';
const SAVE_PROFILE_KEY = '40k_scout_gloria_profile_v1';

// 4 symmetrical 32x22 armored Munitorum crates on the 384x216 (16x9 x 24px tile) deck
const OBSTACLES = [
  { x: 76, y: 50, w: 32, h: 22 },
  { x: 276, y: 50, w: 32, h: 22 },
  { x: 76, y: 144, w: 32, h: 22 },
  { x: 276, y: 144, w: 32, h: 22 },
];

// 8 well-spaced armored cover bunkers on the wider 768x384 Razorback Vehicle battlefield
const VEHICLE_OBSTACLES = [
  { x: 140, y: 84, w: 32, h: 22 },
  { x: 368, y: 84, w: 32, h: 22 },
  { x: 596, y: 84, w: 32, h: 22 },
  { x: 248, y: 181, w: 32, h: 22 },
  { x: 488, y: 181, w: 32, h: 22 },
  { x: 140, y: 278, w: 32, h: 22 },
  { x: 368, y: 278, w: 32, h: 22 },
  { x: 596, y: 278, w: 32, h: 22 },
];

// Wide Gloria-X Cruiser Hub obstacles (dividers, Armoury counter, Employment desk, supply crates)
const SHIP_OBSTACLES = [
  { x: 252, y: 24, w: 12, h: 42 },
  { x: 252, y: 150, w: 12, h: 42 },
  { x: 504, y: 24, w: 12, h: 42 },
  { x: 504, y: 150, w: 12, h: 42 },
  { x: 116, y: 66, w: 32, h: 18, visual: 'armoury' },
  { x: 620, y: 66, w: 32, h: 18, visual: 'employment' },
  { x: 116, y: 162, w: 32, h: 22, visual: 'crate' },
  { x: 620, y: 162, w: 32, h: 22, visual: 'crate' },
];

// Interactive zones aboard Gloria-X
const SHIP_ZONES = [
  { id: 'armoury', x: 132, y: 98, rx: 24, ry: 13, color: '#ff475c', prompt: 'OPEN ARMOURY' },
  { id: 'deploy', x: 384, y: 88, rx: 24, ry: 17, color: '#3df57d', prompt: 'MISSION LIST' },
  { id: 'employment', x: 636, y: 98, rx: 24, ry: 13, color: '#6284f0', prompt: 'EMPLOYMENT OFFICE' },
];

export const UPGRADE_DEFS = [
  {
    id: 'carapace',
    category: 'armour',
    name: 'REINFORCED CARAPACE',
    desc: '+25 MAX HP PER RANK',
    maxRank: 4,
    creditCosts: [80, 160, 260, 400],
    skullCosts: [0, 2, 4, 8],
  },
  {
    id: 'firepower',
    category: 'weapons',
    name: 'BOLT OVERCHARGE',
    desc: '+15% WEAPON DAMAGE',
    maxRank: 4,
    creditCosts: [100, 200, 320, 480],
    skullCosts: [1, 3, 6, 10],
  },
  {
    id: 'munitions',
    category: 'armour',
    name: 'MUNITIONS RIG',
    desc: '+50% SPECIAL AMMO & +1 MAX FRAG',
    maxRank: 3,
    creditCosts: [120, 240, 380],
    skullCosts: [2, 5, 9],
  },
  {
    id: 'servo',
    category: 'armour',
    name: 'SERVO-BOOSTERS',
    desc: '+10% SPEED & FASTER DASH',
    maxRank: 3,
    creditCosts: [100, 220, 360],
    skullCosts: [1, 4, 8],
  },
];

export const ARMOURY_ARMOURS = [
  {
    id: 'reiver',
    name: 'REIVER ARMOUR',
    desc: '25% LESS ENEMY DMG & UNLOCKS COMBAT KNIFE',
    creditCost: 3000,
    skullCost: 35,
    replacedBy: 'tacticus',
  },
  {
    id: 'tacticus',
    name: 'TACTICUS ARMOUR',
    desc: '-30% ENEMY DMG, +5% DMG, +2% SPD, 55% SKULLS, +5% MED',
    creditCost: 7500,
    skullCost: 75,
    requiresArmour: 'reiver',
  },
];

export const FINAL_TYRANID_WAVE = 5;
export const GRENADE_CORE_COST = 2;
export const VEHICLE_UNLOCK_CLEARS = 5;
export const VEHICLE_CLEAR_TROPHY_BONUS = 100;
export const VON_RYAN_UNLOCK_CLEARS = 5;
export const DEATHLEAPER_UNLOCK_CLEARS = 5;
export const SKORPEKH_UNLOCK_CLEARS = 5;
export const BOSS_TORRENT_DAMAGE_SCALE = 0.15;      // Wave Bosses resist continuous flame/torrent streams (85% fire resistance!)
export const BOSS_MAX_SUSTAINED_DPS_PCT = 0.085;    // Universal anti-melt cap: non-anti-armor sustained DPS capped at 8.5% Boss MaxHP/sec
export const BOSS_BURST_BUFFER_SEC = 0.25;          // Short burst allowance before rolling sustained DPS armor engages

export const MISSION_DEFS = [
  {
    id: 'tyranid_outbreach',
    code: 'MISSION 01',
    name: 'TYRANID OUTBREACH',
    subtitle: 'HIVE FLEET LEVIATHAN // DECK 09',
    desc: 'Purge 5 waves of Hormagaunts, Termagants, Genestealers, Synapse Warriors & Barbgaunts.',
    waves: 5,
    preview: 'barbgaunt',
    accent: 'tyranid',
    theme: 'tyranid',
    isVehicle: false,
    vehicleMissionId: 'tyranid_vehicle',
    victoryKicker: 'DECK 09 SECURED // HIVE FLEET PURGED',
    victoryTitle: 'TYRANIDS VANQUISHED!',
    clearPopup: 'TYRANIDS PURGED!',
  },
  {
    id: 'necron_incursion',
    code: 'MISSION 02',
    name: 'NECRON INCURSION',
    subtitle: 'AWAKENED TOMB VAULT // SECTOR 04',
    desc: 'Crush 5 waves of Canoptek Scarabs, Gauss Warriors, Flayed Ones, Immortals & Necron Crypteks.',
    waves: 5,
    preview: 'cryptek',
    accent: 'necron',
    theme: 'necron',
    isVehicle: false,
    vehicleMissionId: 'necron_vehicle',
    victoryKicker: 'TOMB VAULT SILENCED // DYNASTY SHATTERED',
    victoryTitle: 'NECRONS PURGED!',
    clearPopup: 'TOMB SILENCED!',
  },
  {
    id: 'chaos_incursion',
    code: 'MISSION 03',
    name: 'CHAOS INCURSION',
    subtitle: 'CHAOS MARINES & DAEMONS OF KHORNE // WARP RIFT 08',
    desc: 'Fewer, far tougher elites: Chaos Space Marines, Bloodletters, Flesh Hounds, Khorne Berzerkers & Bloodmasters.',
    waves: 5,
    preview: 'bloodthirster',
    accent: 'chaos',
    theme: 'chaos',
    isVehicle: false,
    vehicleMissionId: 'chaos_vehicle',
    victoryKicker: 'WARP RIFT SEALED // KHORNE HOST BANISHED',
    victoryTitle: 'CHAOS BANISHED!',
    clearPopup: 'WARP RIFT SEALED!',
  },
  {
    id: 'tyranid_vehicle',
    code: 'VEHICLE 01',
    name: 'RAZORBACK: TYRANID SWARM',
    subtitle: 'ARMORED ASSAULT // WIDE SECTOR 09',
    desc: '8 waves of massive Genestealer, Barbgaunt & Warrior swarms + Wave 8 Carnifex Boss! Pilot a 1000 HP Razorback.',
    waves: 8,
    preview: 'razorback',
    accent: 'tyranid',
    theme: 'tyranid',
    isVehicle: true,
    baseMissionId: 'tyranid_outbreach',
    victoryKicker: 'ARMORED SPEARHEAD VICTORIOUS // CARNIFEX SLAIN',
    victoryTitle: 'CARNIFEX SLAIN!',
    clearPopup: 'CARNIFEX SLAIN!',
  },
  {
    id: 'necron_vehicle',
    code: 'VEHICLE 02',
    name: 'RAZORBACK: NECRON PHALANX',
    subtitle: 'ARMORED ASSAULT // WIDE TOMB SECTOR 04',
    desc: '8 waves of huge Flayed One, Immortal & Cryptek phalanxes + Wave 8 Canoptek Doomstalker Boss! Pilot a 1000 HP Razorback.',
    waves: 8,
    preview: 'razorback',
    accent: 'necron',
    theme: 'necron',
    isVehicle: true,
    baseMissionId: 'necron_incursion',
    victoryKicker: 'ARMORED SPEARHEAD VICTORIOUS // DOOMSTALKER SHATTERED',
    victoryTitle: 'DOOMSTALKER SHATTERED!',
    clearPopup: 'DOOMSTALKER SLAIN!',
  },
  {
    id: 'chaos_vehicle',
    code: 'VEHICLE 03',
    name: 'RAZORBACK: CHAOS BREACH',
    subtitle: 'ARMORED ASSAULT // WIDE WARP RIFT 08',
    desc: '8 waves of massive Chaos Marine, Berzerker & Bloodmaster hosts + Wave 8 Daemon Prince Boss! Pilot a 1000 HP Razorback (-10% DMG, classes disabled).',
    waves: 8,
    preview: 'razorback',
    accent: 'chaos',
    theme: 'chaos',
    isVehicle: true,
    baseMissionId: 'chaos_incursion',
    victoryKicker: 'ARMORED SPEARHEAD VICTORIOUS // DAEMON PRINCE BANISHED',
    victoryTitle: 'DAEMON PRINCE BANISHED!',
    clearPopup: 'DAEMON PRINCE SLAIN!',
  },
];

export const CAPTAIN_QUEST = {
  id: 'pathOfCaptain',
  name: 'PATH OF THE CAPTAIN',
  requiredSkulls: 200,
  requiresArmour: 'tacticus',
  rewardRank: 'lieutenant',
};

export const CAPTAIN_RANK = {
  id: 'captain',
  name: 'SPACE MARINE CAPTAIN',
  requiredSkulls: 500,
  requiredCores: 500,
  requiresRank: 'lieutenant',
};

export const CHAPLAIN_QUEST = {
  id: 'pathOfChaplain',
  name: 'PATH OF THE CHAPLAIN',
  requiredHorns: 100,
  requiresArmour: 'tacticus',
  rewardRank: 'judiciar',
};

export const CHAPLAIN_RANK = {
  id: 'chaplain',
  name: 'PRIMARIS CHAPLAIN',
  requiredHorns: 310,
  requiresRank: 'judiciar',
  requiresArmour: 'tacticus',
  abilityDuration: 15,
  abilityCooldown: 45,
};

export const ARMOURY_WEAPONS = [
  {
    id: 'flamer',
    name: 'HAND FLAMER',
    desc: 'SHORT 90-DEG FIRE TORRENT - 1 DMG PER FRAME',
    creditCost: 500,
    skullCost: 20,
    requiresArmour: null,
  },
  {
    id: 'knife',
    name: 'COMBAT KNIFE',
    desc: 'FAST WIDE MELEE CLEAVE - SLICES ACID & SWARMS',
    creditCost: 1200,
    skullCost: 15,
    requiresArmour: 'reiver',
    replacedBy: 'dualKnife',
  },
  {
    id: 'dualKnife',
    name: 'DUAL COMBAT KNIFE',
    desc: 'MORE RANGE - 2X SLASH PER TAP - +2 EXTRA DMG',
    creditCost: 2400,
    skullCost: 25,
    requiresArmour: 'reiver',
    requiresWeapon: 'knife',
  },
];

// Tactical explosive Promethium barrel spawn slots
const BARREL_SLOTS = [
  { x: 128, y: 74 },
  { x: 256, y: 74 },
  { x: 128, y: 142 },
  { x: 256, y: 142 },
];

const VEHICLE_BARREL_SLOTS = [
  { x: 210, y: 120 },
  { x: 558, y: 120 },
  { x: 210, y: 264 },
  { x: 558, y: 264 },
  { x: 384, y: 132 },
  { x: 384, y: 252 },
  { x: 108, y: 192 },
  { x: 660, y: 192 },
];

// 4 cardinal 24x24 bio-breach pits flush against inner perimeter
function createSpawnVents() {
  return [
    { x: 192, y: 36, pulse: 0 },
    { x: 192, y: 180, pulse: 0 },
    { x: 36, y: 108, pulse: 0 },
    { x: 348, y: 108, pulse: 0 },
  ];
}

// 8 perimeter breach portals on the wide 768x384 vehicle battlefield
function createVehicleSpawnVents() {
  return [
    { x: 240, y: 36, pulse: 0 },
    { x: 528, y: 36, pulse: 0 },
    { x: 240, y: 348, pulse: 0 },
    { x: 528, y: 348, pulse: 0 },
    { x: 36, y: 120, pulse: 0 },
    { x: 36, y: 264, pulse: 0 },
    { x: 732, y: 120, pulse: 0 },
    { x: 732, y: 264, pulse: 0 },
  ];
}

export const WEAPON_DEFS = {
  bolter: {
    id: 'bolter',
    label: 'BOLTER',
    magSize: 24,
    startReserve: Infinity,
    fireRate: 0.13,
    reloadDuration: 0.95,
    speed: 290,
    damage: 24,
    pellets: 1,
    spread: 0.05,
    knockback: 65,
    pierce: 1,
    shake: 1.3,
    casingColor: '#d9a132',
    bulletKind: 'bolt',
  },
  absolvor: {
    id: 'absolvor',
    label: 'ABSOLVOR',
    magSize: 16,
    startReserve: Infinity,
    fireRate: 0.18,
    reloadDuration: 0.85,
    speed: 335,
    damage: 42,           // Heavy higher-damage Chaplain Absolvor Bolt Pistol
    pellets: 1,
    spread: 0.03,
    knockback: 90,
    pierce: 1,
    shake: 1.8,
    casingColor: '#f5c747',
    bulletKind: 'absolvor',
  },
  shotgun: {
    id: 'shotgun',
    label: 'SHOTGUN',
    magSize: 8,
    startReserve: 24,
    fireRate: 0.44,
    reloadDuration: 1.1,
    speed: 265,
    damage: 17,
    pellets: 5,
    spread: 0.34,
    knockback: 115,
    pierce: 1,
    shake: 2.8,
    casingColor: '#c92039',
    bulletKind: 'pellet',
  },
  sniper: {
    id: 'sniper',
    label: 'SNIPER',
    magSize: 6,
    startReserve: 18,
    fireRate: 0.56,
    reloadDuration: 1.2,
    speed: 470,
    damage: 74,
    pellets: 1,
    spread: 0.008,
    knockback: 95,
    pierce: 4,
    shake: 2.4,
    casingColor: '#8fa6c9',
    bulletKind: 'sniper',
  },
  flamer: {
    id: 'flamer',
    label: 'FLAMER',
    magSize: 100,
    startReserve: 250,
    isTorrent: true,
    range: 50,            // 50 logical px (~164 screen px on desktop — very short range!)
    spreadPerPx: 1.0,     // +1px outward on each side per 1px forward (exact 90° torrent fan)
    damagePerFrame: 1,    // Exact 1 damage per frame to enemies inside the torrent
    fuelPerSec: 26,
    reloadDuration: 1.05,
    knockback: 18,
    shake: 0.45,
    casingColor: null,
    bulletKind: 'flame',
  },
  knife: {
    id: 'knife',
    label: 'KNIFE',
    magSize: Infinity,
    startReserve: Infinity,
    isMelee: true,
    fireRate: 0.24,
    reloadDuration: 0,
    range: 34,
    arcHalfAngle: 1.15,   // ~132° wide frontal cleave
    damage: 52,
    knockback: 145,
    shake: 1.8,
    casingColor: null,
    bulletKind: 'melee',
  },
  dualKnife: {
    id: 'dualKnife',
    label: 'DUAL KNIFE',
    magSize: Infinity,
    startReserve: Infinity,
    isMelee: true,
    isDual: true,
    fireRate: 0.28,
    followupDelay: 0.09,
    reloadDuration: 0,
    range: 44,            // +10px more range than single Combat Knife
    arcHalfAngle: 1.22,
    damage: 54,           // +2 extra damage per slash over Combat Knife (52 -> 54)
    knockback: 155,
    shake: 2.0,
    casingColor: null,
    bulletKind: 'melee',
  },
  relicBlade: {
    id: 'relicBlade',
    label: 'RELIC BLADE',
    magSize: Infinity,
    startReserve: Infinity,
    isMelee: true,
    isRelicBlade: true,
    fireRate: 0.54,       // Slow, deliberate two-handed Executioner Relic Blade swing
    reloadDuration: 0,
    range: 56,            // Long reach greatsword cleave
    arcHalfAngle: 1.68,   // ~192° ultra-wide sweep (wider than Dual Combat Knife's 1.22)
    damage: 135,          // Devastating high-damage melee strike
    knockback: 210,
    shake: 3.2,
    casingColor: null,
    bulletKind: 'melee',
  },
  crozius: {
    id: 'crozius',
    label: 'CROZIUS',
    magSize: Infinity,
    startReserve: Infinity,
    isMelee: true,
    isCrozius: true,
    fireRate: 0.34,       // Quicker than Executioner Relic Blade (0.54s)
    reloadDuration: 0,
    range: 44,            // Exact same range as Dual Combat Knife (44)
    arcHalfAngle: 1.28,   // Crisp power-maul cleave
    damage: 129,          // Exact 6 less damage than Judiciar's Relic Blade (135 - 6 = 129)
    knockback: 185,
    shake: 2.6,
    casingColor: null,
    bulletKind: 'melee',
  },
  stormBolter: {
    id: 'stormBolter',
    label: 'STORM BOLTER',
    magSize: 60,
    startReserve: Infinity,
    fireRate: 0.065,      // Blistering rapid-fire twin-linked Razorback Storm Bolter!
    reloadDuration: 1.0,
    speed: 330,
    damage: 18,           // Twin-linked (2 bolts per shot = 36 DMG rapid-fire burst)
    pellets: 2,
    spread: 0.08,
    knockback: 55,
    pierce: 1,
    shake: 1.1,
    casingColor: '#d9a132',
    bulletKind: 'storm_bolt',
  },
  lascannon: {
    id: 'lascannon',
    label: 'LASCANNON',
    magSize: Infinity,
    startReserve: Infinity,
    isLascannon: true,
    rechargeDuration: 10, // Exact 10-second recharge!
    reloadDuration: 0,
    damage: 260,          // Massive straight-line anti-armor laser beam
    knockback: 180,
    shake: 5.5,
    casingColor: null,
    bulletKind: 'lascannon',
  },
  flamestorm: {
    id: 'flamestorm',
    label: 'FLAMESTORM',
    magSize: 150,
    startReserve: Infinity,
    isTorrent: true,
    isFlamestorm: true,
    ignoreObstacles: true, // Hits with NO cover protection!
    range: 135,            // Wide long-range Razorback Flamestorm inferno
    spreadPerPx: 1.15,     // Ultra-wide >98° roaring wall of Promethium fire
    damagePerFrame: 10,    // Exact 10 damage per frame in the fire!
    fuelPerSec: 32,
    reloadDuration: 1.1,
    knockback: 24,
    shake: 0.9,
    casingColor: null,
    bulletKind: 'flame',
  },
};

export const WEAPON_ORDER = [
  'bolter', 'absolvor', 'shotgun', 'sniper', 'flamer', 'knife', 'dualKnife', 'relicBlade', 'crozius',
  'stormBolter', 'lascannon', 'flamestorm',
];

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function circleIntersectsRect(cx, cy, r, rect) {
  const nearestX = clamp(cx, rect.x, rect.x + rect.w);
  const nearestY = clamp(cy, rect.y, rect.y + rect.h);
  const dx = cx - nearestX;
  const dy = cy - nearestY;
  return dx * dx + dy * dy < r * r;
}

function resolveCircleRect(entity, rect) {
  const nearestX = clamp(entity.x, rect.x, rect.x + rect.w);
  const nearestY = clamp(entity.y, rect.y, rect.y + rect.h);
  const dx = entity.x - nearestX;
  const dy = entity.y - nearestY;
  const distSq = dx * dx + dy * dy;

  if (distSq >= entity.radius * entity.radius) return;

  if (distSq > 0.0001) {
    const dist = Math.sqrt(distSq);
    const push = entity.radius - dist;
    entity.x += (dx / dist) * push;
    entity.y += (dy / dist) * push;
  } else {
    const left = Math.abs(entity.x - rect.x);
    const right = Math.abs(rect.x + rect.w - entity.x);
    const top = Math.abs(entity.y - rect.y);
    const bottom = Math.abs(rect.y + rect.h - entity.y);
    const minSide = Math.min(left, right, top, bottom);
    if (minSide === left) entity.x = rect.x - entity.radius;
    else if (minSide === right) entity.x = rect.x + rect.w + entity.radius;
    else if (minSide === top) entity.y = rect.y - entity.radius;
    else entity.y = rect.y + rect.h + entity.radius;
  }
}

function loadHighScore() {
  try {
    return Number(localStorage.getItem(HIGH_SCORE_KEY)) || 0;
  } catch {
    return 0;
  }
}

function saveHighScore(score) {
  try {
    localStorage.setItem(HIGH_SCORE_KEY, String(score));
  } catch {
    // Ignore storage errors
  }
}

function loadProfile() {
  const defaults = {
    credits: 0,
    skulls: 0,
    gaussCores: 0,
    demonHorns: 0,
    grenades: 3,
    employmentPath: null, // null | 'captain' | 'chaplain'
    rank: 'scout',
    captainQuestSkulls: 0,
    captainRankSkulls: 0,
    captainRankCores: 0,
    chaplainQuestHorns: 0,
    chaplainRankHorns: 0,
    unlockedRanks: { lieutenant: false, captain: false, judiciar: false, chaplain: false },
    upgrades: { carapace: 0, firepower: 0, munitions: 0, servo: 0 },
    unlockedWeapons: { flamer: false, knife: false, dualKnife: false },
    equippedWeapons: { flamer: false, knife: false, dualKnife: false },
    unlockedArmour: { reiver: false, tacticus: false },
    equippedArmour: { reiver: false, tacticus: false },
    completedMissions: {
      tyranid_outbreach: false,
      necron_incursion: false,
      chaos_incursion: false,
      tyranid_vehicle: false,
      necron_vehicle: false,
      chaos_vehicle: false,
    },
    missionClears: {
      tyranid_outbreach: 0,
      necron_incursion: 0,
      chaos_incursion: 0,
      tyranid_vehicle: 0,
      necron_vehicle: 0,
      chaos_vehicle: 0,
    },
  };
  try {
    const raw = localStorage.getItem(SAVE_PROFILE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    const flamerUnlocked = Boolean(parsed.unlockedWeapons?.flamer);
    const knifeUnlocked = Boolean(parsed.unlockedWeapons?.knife);
    const dualKnifeUnlocked = knifeUnlocked && Boolean(parsed.unlockedWeapons?.dualKnife);
    const reiverUnlocked = Boolean(parsed.unlockedArmour?.reiver);
    const tacticusUnlocked = reiverUnlocked && Boolean(parsed.unlockedArmour?.tacticus);
    const dualEquipped = dualKnifeUnlocked && Boolean(parsed.equippedWeapons?.dualKnife);
    const tacticusEquipped = tacticusUnlocked && Boolean(parsed.equippedArmour?.tacticus);

    let questSkulls = Math.max(0, Math.min(CAPTAIN_QUEST.requiredSkulls, Number(parsed.captainQuestSkulls) || 0));
    let ltUnlocked = Boolean(
      parsed.unlockedRanks?.lieutenant ||
      parsed.rank === 'lieutenant' ||
      parsed.rank === 'captain' ||
      questSkulls >= CAPTAIN_QUEST.requiredSkulls
    );
    let capSkulls = Math.max(0, Math.min(CAPTAIN_RANK.requiredSkulls, Number(parsed.captainRankSkulls) || 0));
    let capCores = Math.max(0, Math.min(CAPTAIN_RANK.requiredCores, Number(parsed.captainRankCores) || 0));
    let capUnlocked = ltUnlocked && Boolean(
      parsed.unlockedRanks?.captain ||
      parsed.rank === 'captain' ||
      (capSkulls >= CAPTAIN_RANK.requiredSkulls && capCores >= CAPTAIN_RANK.requiredCores)
    );

    let chaplainHorns = Math.max(0, Math.min(CHAPLAIN_QUEST.requiredHorns, Number(parsed.chaplainQuestHorns) || 0));
    let judiciarUnlocked = Boolean(
      parsed.unlockedRanks?.judiciar ||
      parsed.rank === 'judiciar' ||
      parsed.rank === 'chaplain' ||
      chaplainHorns >= CHAPLAIN_QUEST.requiredHorns
    );
    let chaplainRankHorns = Math.max(0, Math.min(CHAPLAIN_RANK.requiredHorns, Number(parsed.chaplainRankHorns) || 0));
    let chaplainUnlocked = judiciarUnlocked && Boolean(
      parsed.unlockedRanks?.chaplain ||
      parsed.rank === 'chaplain' ||
      chaplainRankHorns >= CHAPLAIN_RANK.requiredHorns
    );

    let employmentPath = null;
    if (parsed.employmentPath === 'captain' || parsed.employmentPath === 'chaplain') {
      employmentPath = parsed.employmentPath;
    } else if (parsed.employmentPath === undefined) {
      if (ltUnlocked || capUnlocked || questSkulls > 0 || capSkulls > 0 || capCores > 0) {
        employmentPath = 'captain';
      } else if (judiciarUnlocked || chaplainUnlocked || chaplainHorns > 0 || chaplainRankHorns > 0) {
        employmentPath = 'chaplain';
      }
    }

    // Enforce strict mutual exclusivity between Path of the Captain and Path of the Chaplain
    if (employmentPath === 'chaplain') {
      questSkulls = 0;
      capSkulls = 0;
      capCores = 0;
      ltUnlocked = false;
      capUnlocked = false;
    } else if (employmentPath === 'captain') {
      chaplainHorns = 0;
      chaplainRankHorns = 0;
      judiciarUnlocked = false;
      chaplainUnlocked = false;
    } else {
      questSkulls = 0;
      capSkulls = 0;
      capCores = 0;
      chaplainHorns = 0;
      chaplainRankHorns = 0;
      ltUnlocked = false;
      capUnlocked = false;
      judiciarUnlocked = false;
      chaplainUnlocked = false;
    }

    let rank = 'scout';
    if (employmentPath === 'chaplain') {
      if (parsed.rank === 'chaplain' && chaplainUnlocked && tacticusEquipped) {
        rank = 'chaplain';
      } else if (parsed.rank === 'judiciar' && judiciarUnlocked) {
        rank = 'judiciar';
      } else if (parsed.rank !== 'scout') {
        if (chaplainUnlocked && tacticusEquipped) rank = 'chaplain';
        else if (judiciarUnlocked) rank = 'judiciar';
      }
    } else if (employmentPath === 'captain') {
      if (parsed.rank === 'captain' && capUnlocked) {
        rank = 'captain';
      } else if (parsed.rank === 'lieutenant' && ltUnlocked) {
        rank = 'lieutenant';
      } else if (parsed.rank !== 'scout') {
        if (capUnlocked) rank = 'captain';
        else if (ltUnlocked) rank = 'lieutenant';
      }
    }

    const munitionsRank = Math.max(0, Math.min(3, Number(parsed.upgrades?.munitions) || 0));
    const maxGrenades = 5 + munitionsRank;
    const savedGrenades = parsed.grenades === undefined || parsed.grenades === null
      ? 3
      : Math.max(0, Math.min(maxGrenades, Math.floor(Number(parsed.grenades) || 0)));
    return {
      credits: Math.max(0, Number(parsed.credits) || 0),
      skulls: Math.max(0, Number(parsed.skulls) || 0),
      gaussCores: Math.max(0, Number(parsed.gaussCores) || 0),
      demonHorns: Math.max(0, Number(parsed.demonHorns) || 0),
      grenades: savedGrenades,
      employmentPath,
      rank,
      captainQuestSkulls: ltUnlocked ? CAPTAIN_QUEST.requiredSkulls : questSkulls,
      captainRankSkulls: capUnlocked ? CAPTAIN_RANK.requiredSkulls : capSkulls,
      captainRankCores: capUnlocked ? CAPTAIN_RANK.requiredCores : capCores,
      chaplainQuestHorns: judiciarUnlocked ? CHAPLAIN_QUEST.requiredHorns : chaplainHorns,
      chaplainRankHorns: chaplainUnlocked ? CHAPLAIN_RANK.requiredHorns : chaplainRankHorns,
      unlockedRanks: {
        lieutenant: ltUnlocked,
        captain: capUnlocked,
        judiciar: judiciarUnlocked,
        chaplain: chaplainUnlocked,
      },
      upgrades: {
        carapace: Math.max(0, Math.min(4, Number(parsed.upgrades?.carapace) || 0)),
        firepower: Math.max(0, Math.min(4, Number(parsed.upgrades?.firepower) || 0)),
        munitions: munitionsRank,
        servo: Math.max(0, Math.min(3, Number(parsed.upgrades?.servo) || 0)),
      },
      unlockedWeapons: { flamer: flamerUnlocked, knife: knifeUnlocked, dualKnife: dualKnifeUnlocked },
      equippedWeapons: {
        flamer: flamerUnlocked && Boolean(parsed.equippedWeapons?.flamer),
        knife: !dualEquipped && knifeUnlocked && Boolean(parsed.equippedWeapons?.knife),
        dualKnife: dualEquipped,
      },
      unlockedArmour: { reiver: reiverUnlocked, tacticus: tacticusUnlocked },
      equippedArmour: {
        reiver: !tacticusEquipped && reiverUnlocked && Boolean(parsed.equippedArmour?.reiver),
        tacticus: tacticusEquipped,
      },
      completedMissions: {
        tyranid_outbreach: Boolean(parsed.completedMissions?.tyranid_outbreach),
        necron_incursion: Boolean(parsed.completedMissions?.necron_incursion),
        chaos_incursion: Boolean(parsed.completedMissions?.chaos_incursion),
        tyranid_vehicle: Boolean(parsed.completedMissions?.tyranid_vehicle),
        necron_vehicle: Boolean(parsed.completedMissions?.necron_vehicle),
        chaos_vehicle: Boolean(parsed.completedMissions?.chaos_vehicle),
      },
      missionClears: {
        tyranid_outbreach: Math.max(
          Math.floor(Number(parsed.missionClears?.tyranid_outbreach) || 0),
          parsed.completedMissions?.tyranid_outbreach ? 1 : 0
        ),
        necron_incursion: Math.max(
          Math.floor(Number(parsed.missionClears?.necron_incursion) || 0),
          parsed.completedMissions?.necron_incursion ? 1 : 0
        ),
        chaos_incursion: Math.max(
          Math.floor(Number(parsed.missionClears?.chaos_incursion) || 0),
          parsed.completedMissions?.chaos_incursion ? 1 : 0
        ),
        tyranid_vehicle: Math.max(
          Math.floor(Number(parsed.missionClears?.tyranid_vehicle) || 0),
          parsed.completedMissions?.tyranid_vehicle ? 1 : 0
        ),
        necron_vehicle: Math.max(
          Math.floor(Number(parsed.missionClears?.necron_vehicle) || 0),
          parsed.completedMissions?.necron_vehicle ? 1 : 0
        ),
        chaos_vehicle: Math.max(
          Math.floor(Number(parsed.missionClears?.chaos_vehicle) || 0),
          parsed.completedMissions?.chaos_vehicle ? 1 : 0
        ),
      },
    };
  } catch {
    return defaults;
  }
}

function saveProfile(profile) {
  try {
    localStorage.setItem(SAVE_PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage errors
  }
}

export class GameEngine {
  constructor({ audio, renderer, hooks }) {
    this.audio = audio;
    this.renderer = renderer;
    this.hooks = hooks;

    this.obstacles = OBSTACLES;
    this.shipObstacles = SHIP_OBSTACLES;
    this.profile = loadProfile();
    this.state = this._createInitialState();
    this.renderer.bakeArena(this.obstacles, this.state.missionId);
    if (this.renderer.bakeGloriaShip) {
      this.renderer.bakeGloriaShip(this.shipObstacles);
    }
  }

  getMissionDef(missionId = this.state?.missionId) {
    return MISSION_DEFS.find((m) => m.id === missionId) || MISSION_DEFS[0];
  }

  isVehicleMissionUnlocked(missionId) {
    const def = this.getMissionDef(missionId);
    if (!def.isVehicle) return true;
    return (this.profile.missionClears?.[def.baseMissionId] || 0) >= VEHICLE_UNLOCK_CLEARS;
  }

  getMissionDifficulty(missionId = this.state?.missionId) {
    const clears = this.profile.missionClears?.[missionId] || 0;
    return {
      clears,
      level: clears + 1,
      hpScale: 1 + Math.min(clears, 20) * 0.08,       // +8% enemy HP per clear of that mission
      damageScale: 1 + Math.min(clears, 20) * 0.06,   // +6% enemy damage per clear of that mission
      speedScale: 1 + Math.min(clears, 12) * 0.025,   // +2.5% enemy movement speed per clear
      scoreScale: 1 + Math.min(clears, 20) * 0.10,    // +10% score bonus per clear
      extraCount: Math.min(6, Math.floor(clears / 2)), // +1 extra enemy every 2 wins on non-boss waves
      useVonRyanLeapers: missionId === 'tyranid_outbreach' && clears >= VON_RYAN_UNLOCK_CLEARS,
      useDeathleaperBoss: missionId === 'tyranid_vehicle' && clears >= DEATHLEAPER_UNLOCK_CLEARS,
      useSkorpekhDestroyers: missionId === 'necron_incursion' && clears >= SKORPEKH_UNLOCK_CLEARS,
    };
  }

  _createInitialState(missionId = 'tyranid_outbreach') {
    const validMission = MISSION_DEFS.some((m) => m.id === missionId) ? missionId : 'tyranid_outbreach';
    const missionDef = this.getMissionDef(validMission);
    const isVehicleMission = Boolean(missionDef.isVehicle);
    const worldW = isVehicleMission ? VEHICLE_W : WORLD_W;
    const worldH = isVehicleMission ? VEHICLE_H : WORLD_H;
    this.obstacles = isVehicleMission ? VEHICLE_OBSTACLES : OBSTACLES;

    return {
      mode: 'title', // 'title' | 'ship' | 'playing' | 'paused' | 'gameover' | 'victory'
      shipModal: null, // null | 'armoury' | 'employment' | 'missions'
      missionId: validMission,
      isVehicleMission,
      worldW,
      worldH,
      pendingVehicleMissionId: null,
      victoryBonusText: null,
      completedMissions: { ...this.profile.completedMissions },
      missionClears: { ...this.profile.missionClears },
      cameraX: isVehicleMission ? (worldW - WORLD_W) / 2 : 0,
      cameraY: isVehicleMission ? (worldH - WORLD_H) / 2 : 0,
      shipZones: SHIP_ZONES,
      activeShipZone: null,
      time: 0,
      shake: 0,
      wave: 1,
      score: 0,
      bestScore: loadHighScore(),
      kills: 0,
      credits: this.profile.credits,
      skulls: this.profile.skulls,
      gaussCores: this.profile.gaussCores,
      demonHorns: this.profile.demonHorns,
      employmentPath: this.profile.employmentPath,
      rank: this.profile.rank,
      captainQuestSkulls: this.profile.captainQuestSkulls,
      captainRankSkulls: this.profile.captainRankSkulls,
      captainRankCores: this.profile.captainRankCores,
      chaplainQuestHorns: this.profile.chaplainQuestHorns,
      chaplainRankHorns: this.profile.chaplainRankHorns,
      unlockedRanks: { ...this.profile.unlockedRanks },
      upgrades: { ...this.profile.upgrades },
      unlockedWeapons: { ...this.profile.unlockedWeapons },
      equippedWeapons: { ...this.profile.equippedWeapons },
      unlockedArmour: { ...this.profile.unlockedArmour },
      equippedArmour: { ...this.profile.equippedArmour },
      combo: 1,
      comboTimer: 0,
      comboMaxTime: 3.4,
      obstacles: this.obstacles,
      spawnQueue: [],
      spawnTimer: 0,
      waveClearTimer: 0,
      spawnVents: isVehicleMission ? createVehicleSpawnVents() : createSpawnVents(),
      mouse: { x: WORLD_W / 2 + 32, y: WORLD_H / 2, down: false },
      keys: new Set(),
      player: this._createPlayer(isVehicleMission),
      allies: [],
      enemies: [],
      barrels: this._createBarrels(isVehicleMission),
      grenades: [],
      enemyBombs: [],
      bullets: [],
      slashes: [],
      lasBeams: [],
      flamerTorrent: { active: false, x: 0, y: 0, angle: 0, range: 50 },
      particles: [],
      explosions: [],
      popups: [],
      pickups: [],
      dashGhosts: [],
    };
  }

  _createBarrels(isVehicleMission = false) {
    const slots = isVehicleMission ? VEHICLE_BARREL_SLOTS : BARREL_SLOTS;
    return slots.map((slot) => ({
      x: slot.x,
      y: slot.y,
      radius: 7,
      hp: 30,
      maxHp: 30,
      hitFlash: 0,
    }));
  }

  _createPlayer(isVehicleMission = false) {
    const up = this.profile.upgrades;
    const munitionsMult = 1 + up.munitions * 0.5;
    const arsenal = {};
    for (const id of WEAPON_ORDER) {
      const def = WEAPON_DEFS[id];
      arsenal[id] = {
        mag: def.magSize,
        maxMag: def.magSize,
        reserve: def.startReserve === Infinity ? Infinity : Math.round(def.startReserve * munitionsMult),
      };
    }

    // Razorback Vehicle Mode: exact 1000 HP, 10% less damage taken, classes & armour/upgrades do NOTHING!
    if (isVehicleMission) {
      return {
        x: VEHICLE_W / 2,
        y: VEHICLE_H / 2,
        radius: 12,
        speed: 108,
        damageMult: 1,
        meleeDamageMult: 1,
        flatDamageBonus: 0,
        rank: 'vehicle',
        hp: 1000,
        maxHp: 1000,
        armour: 'razorback',
        isVehicle: true,
        damageTakenScale: 0.90,
        weapon: 'stormBolter',
        arsenal,
        grenades: 0,
        maxGrenades: 0,
        grenadeCooldown: 0,
        summonCooldown: 0,
        summonCooldownMax: 16,
        litanyTimer: 0,
        litanyDuration: 15,
        litanyCooldown: 0,
        litanyCooldownMax: 45,
        lascannonCooldown: 0,
        lascannonCooldownMax: WEAPON_DEFS.lascannon.rechargeDuration,
        ramHitIds: new Set(),
        ramDamage: 95,
        venomTicksRemaining: 0,
        venomTickTimer: 0,
        venomTickDamage: 10,
        fireCooldown: 0,
        knifeSwingDir: 1,
        dualKnifeFollowupTimer: 0,
        flamerFuelAccum: 0,
        flamerFrameCount: 0,
        reloadTimer: 0,
        reloadDuration: WEAPON_DEFS.stormBolter.reloadDuration,
        muzzleTimer: 0,
        hitFlash: 0,
        invulnTimer: 0,
        dashTimer: 0,
        dashCharges: 1,
        maxDashCharges: 1,
        dashRecharge: 0,
        dashCooldown: 0,
        dashCooldownMax: 1.45,
        dashVx: 0,
        dashVy: 0,
        dashGhostTimer: 0,
        aimAngle: 0,
        hullAngle: 0,
        hullAxis: 'h',
        hullFlip: false,
        moving: false,
        lastFacing: 'side',
        lastFlip: false,
      };
    }

    const isCaptain = this.profile.rank === 'captain';
    const isLieutenant = this.profile.rank === 'lieutenant';
    const isJudiciar = this.profile.rank === 'judiciar';
    const isChaplain = this.profile.rank === 'chaplain';
    const maxHp = 250 + up.carapace * 25 + (isCaptain ? 50 : 0);
    const armour = this.profile.equippedArmour.tacticus
      ? 'tacticus'
      : this.profile.equippedArmour.reiver
        ? 'reiver'
        : 'scout';
    const isTacticus = armour === 'tacticus';

    const maxDashCharges = isCaptain ? 2 : 1;
    const defaultWeapon = isChaplain
      ? 'crozius'
      : isJudiciar
        ? 'relicBlade'
        : this.profile.equippedWeapons.dualKnife
          ? 'dualKnife'
          : this.profile.equippedWeapons.knife
            ? 'knife'
            : this.profile.equippedWeapons.flamer
              ? 'flamer'
              : 'bolter';

    return {
      x: WORLD_W / 2,
      y: WORLD_H / 2,
      radius: 6.5,
      speed: 96 * (1 + up.servo * 0.1) * (isTacticus ? 1.02 : 1) * (isCaptain ? 1.10 : 1),
      damageMult: (1 + up.firepower * 0.15) * (isTacticus ? 1.05 : 1),
      meleeDamageMult: isLieutenant ? 1.25 : 1,
      flatDamageBonus: isCaptain ? 5 : 0,
      rank: this.profile.rank,
      hp: maxHp,
      maxHp,
      armour,
      isVehicle: false,
      damageTakenScale: isTacticus ? 0.70 : armour === 'reiver' ? 0.75 : 1,
      weapon: defaultWeapon,
      arsenal,
      grenades: Math.max(0, Math.min(5 + up.munitions, this.profile.grenades)),
      maxGrenades: 5 + up.munitions,
      grenadeCooldown: 0,
      summonCooldown: 0,
      summonCooldownMax: 16,
      litanyTimer: 0,
      litanyDuration: CHAPLAIN_RANK.abilityDuration,
      litanyCooldown: 0,
      litanyCooldownMax: CHAPLAIN_RANK.abilityCooldown,
      lascannonCooldown: 0,
      lascannonCooldownMax: WEAPON_DEFS.lascannon.rechargeDuration,
      ramHitIds: new Set(),
      ramDamage: 0,
      venomTicksRemaining: 0,
      venomTickTimer: 0,
      venomTickDamage: 10,
      fireCooldown: 0,
      knifeSwingDir: 1,
      dualKnifeFollowupTimer: 0,
      flamerFuelAccum: 0,
      flamerFrameCount: 0,
      reloadTimer: 0,
      reloadDuration: WEAPON_DEFS.bolter.reloadDuration,
      muzzleTimer: 0,
      hitFlash: 0,
      invulnTimer: 0,
      dashTimer: 0,
      dashCharges: maxDashCharges,
      maxDashCharges,
      dashRecharge: 0,
      dashCooldown: 0,
      dashCooldownMax: Math.max(0.75, 1.3 - up.servo * 0.16),
      dashVx: 0,
      dashVy: 0,
      dashGhostTimer: 0,
      aimAngle: 0,
      moving: false,
      lastFacing: 'side',
      lastFlip: false,
    };
  }

  enterGloriaShip() {
    const best = this.state.bestScore;
    const keys = this.state.keys;
    const mouse = this.state.mouse;
    const prevDef = this.getMissionDef(this.state.missionId);
    const shipMission = prevDef.isVehicle ? (prevDef.baseMissionId || 'tyranid_outbreach') : prevDef.id;

    this.state = this._createInitialState(shipMission);
    this.state.bestScore = best;
    this.state.keys = keys;
    this.state.mouse = mouse;
    this.state.mode = 'ship';
    this.state.shipModal = null;
    this.state.player.x = SHIP_W / 2;
    this.state.player.y = 134;
    this.state.player.lastFacing = 'up';
    this.state.cameraX = (SHIP_W - WORLD_W) / 2;
    this.state.cameraY = 0;

    this.audio.setBattleBgm(false);
    this.hooks.onShipModalChange?.(null);
    this.hooks.onModeChange('ship');
    this.hooks.onHudUpdate(this.state);
  }

  closeShipModal() {
    if (this.state.mode !== 'ship' || !this.state.shipModal) return;
    this.state.shipModal = null;
    this.hooks.onShipModalChange?.(null);
  }

  interactShipZone() {
    if (this.state.mode !== 'ship') return false;
    if (this.state.shipModal) {
      this.closeShipModal();
      return true;
    }
    const zone = this.state.activeShipZone;
    if (!zone) return false;

    if (zone.id === 'deploy') {
      this.state.shipModal = 'missions';
      this.audio.weaponSwap();
      this.hooks.onShipModalChange?.('missions');
      return true;
    }
    if (zone.id === 'armoury' || zone.id === 'employment') {
      this.state.shipModal = zone.id;
      this.audio.weaponSwap();
      this.hooks.onShipModalChange?.(zone.id);
      return true;
    }
    return false;
  }

  purchaseUpgrade(upgradeId) {
    const def = UPGRADE_DEFS.find((u) => u.id === upgradeId);
    if (!def) return false;
    const rank = this.profile.upgrades[upgradeId] || 0;
    if (rank >= def.maxRank) return false;

    const crCost = def.creditCosts[rank];
    const skCost = def.skullCosts[rank];
    if (this.profile.credits < crCost || this.profile.skulls < skCost) return false;

    this.profile.credits -= crCost;
    this.profile.skulls -= skCost;
    this.profile.upgrades[upgradeId] = rank + 1;
    saveProfile(this.profile);

    // Sync active ship state & player stats immediately
    this.state.credits = this.profile.credits;
    this.state.skulls = this.profile.skulls;
    this.state.upgrades = { ...this.profile.upgrades };
    const updatedPlayer = this._createPlayer();
    this.state.player.maxHp = updatedPlayer.maxHp;
    this.state.player.hp = updatedPlayer.maxHp;
    this.state.player.speed = updatedPlayer.speed;
    this.state.player.damageMult = updatedPlayer.damageMult;
    this.state.player.dashCooldownMax = updatedPlayer.dashCooldownMax;
    this.state.player.grenades = updatedPlayer.grenades;
    this.state.player.maxGrenades = updatedPlayer.maxGrenades;
    this.state.player.arsenal = updatedPlayer.arsenal;

    this.audio.pickup();
    this._spawnPopup(this.state.player.x, this.state.player.y - 16, 'UPGRADED!', '#3df57d');
    this.hooks.onHudUpdate(this.state);
    this.hooks.onShipModalChange?.(this.state.shipModal);
    return true;
  }

  buyGrenade() {
    const maxGrenades = 5 + (this.profile.upgrades.munitions || 0);
    if (this.profile.grenades >= maxGrenades) return false;
    if (this.profile.gaussCores < GRENADE_CORE_COST) return false;

    this.profile.gaussCores -= GRENADE_CORE_COST;
    this.profile.grenades += 1;
    saveProfile(this.profile);

    this.state.gaussCores = this.profile.gaussCores;
    this.state.player.grenades = this.profile.grenades;
    this.state.player.maxGrenades = maxGrenades;

    this.audio.pickup();
    this._spawnPopup(this.state.player.x, this.state.player.y - 16, '+1 FRAG!', '#3df57d');
    this.hooks.onHudUpdate(this.state);
    this.hooks.onShipModalChange?.(this.state.shipModal);
    return true;
  }

  _syncPlayerArmourStats() {
    // Primaris Chaplain can ONLY be used while wearing Tacticus Armour
    if (this.profile.rank === 'chaplain' && !this.profile.equippedArmour.tacticus) {
      this.profile.rank = 'scout';
      this.state.rank = 'scout';
      saveProfile(this.profile);
    }
    const fresh = this._createPlayer();
    const p = this.state.player;
    p.armour = fresh.armour;
    p.rank = fresh.rank;
    p.maxHp = fresh.maxHp;
    p.hp = this.state.mode === 'ship' ? fresh.maxHp : Math.min(p.hp, fresh.maxHp);
    p.speed = fresh.speed;
    p.damageMult = fresh.damageMult;
    p.meleeDamageMult = fresh.meleeDamageMult;
    p.flatDamageBonus = fresh.flatDamageBonus;
    p.maxDashCharges = fresh.maxDashCharges;
    p.dashCharges = Math.min(fresh.maxDashCharges, Math.max(p.dashCharges || 0, this.state.mode === 'ship' ? fresh.maxDashCharges : 0));
    if (this.state.mode === 'ship') {
      p.dashCharges = fresh.maxDashCharges;
      p.dashRecharge = 0;
      p.dashCooldown = 0;
      p.litanyTimer = 0;
      p.litanyCooldown = 0;
    }
    const avail = this.getAvailableWeapons();
    if (!avail.includes(p.weapon)) {
      if (p.rank === 'chaplain') {
        p.weapon = (p.weapon === 'knife' || p.weapon === 'dualKnife' || p.weapon === 'relicBlade') ? 'crozius' : 'absolvor';
      } else if (p.rank === 'judiciar') {
        p.weapon = (p.weapon === 'knife' || p.weapon === 'dualKnife' || p.weapon === 'crozius') ? 'relicBlade' : 'absolvor';
      } else {
        p.weapon = 'bolter';
      }
      p.reloadTimer = 0;
      p.dualKnifeFollowupTimer = 0;
    }
  }

  buyArmouryArmour(armourId) {
    const def = ARMOURY_ARMOURS.find((a) => a.id === armourId);
    if (!def) return false;
    if (def.requiresArmour && !this.profile.unlockedArmour[def.requiresArmour]) return false;
    if (this.profile.unlockedArmour[armourId]) return false;
    if (this.profile.credits < def.creditCost || this.profile.skulls < def.skullCost) return false;

    this.profile.credits -= def.creditCost;
    this.profile.skulls -= def.skullCost;
    this.profile.unlockedArmour[armourId] = true;
    this.profile.equippedArmour[armourId] = true;
    if (armourId === 'tacticus') {
      this.profile.equippedArmour.reiver = false;
    }
    saveProfile(this.profile);

    this.state.credits = this.profile.credits;
    this.state.skulls = this.profile.skulls;
    this.state.unlockedArmour = { ...this.profile.unlockedArmour };
    this.state.equippedArmour = { ...this.profile.equippedArmour };
    this._syncPlayerArmourStats();

    this.audio.pickup();
    this._spawnPopup(
      this.state.player.x,
      this.state.player.y - 16,
      `${def.name}!`,
      armourId === 'tacticus' ? '#ffd447' : '#8cc4ff'
    );
    this.hooks.onHudUpdate(this.state);
    this.hooks.onShipModalChange?.(this.state.shipModal);
    return true;
  }

  toggleEquipArmour(armourId) {
    if (!this.profile.unlockedArmour[armourId]) return false;
    const next = !this.profile.equippedArmour[armourId];
    this.profile.equippedArmour[armourId] = next;
    if (armourId === 'tacticus') {
      this.profile.equippedArmour.reiver = !next && Boolean(this.profile.unlockedArmour.reiver);
    } else if (armourId === 'reiver' && next) {
      this.profile.equippedArmour.tacticus = false;
    }
    let chaplainUnequipped = false;
    if (this.profile.rank === 'chaplain' && !this.profile.equippedArmour.tacticus) {
      this.profile.rank = 'scout';
      chaplainUnequipped = true;
    }
    saveProfile(this.profile);

    this.state.equippedArmour = { ...this.profile.equippedArmour };
    this.state.rank = this.profile.rank;
    this._syncPlayerArmourStats();
    this.audio.weaponSwap();
    const label = chaplainUnequipped
      ? 'CHAPLAIN NEEDS TACTICUS!'
      : this.state.player.armour === 'tacticus'
        ? 'TACTICUS EQUIPPED'
        : this.state.player.armour === 'reiver'
          ? 'REIVER EQUIPPED'
          : 'SCOUT CARAPACE';
    this._spawnPopup(this.state.player.x, this.state.player.y - 16, label, chaplainUnequipped ? '#ff475c' : '#8cc4ff');
    this.hooks.onHudUpdate(this.state);
    this.hooks.onShipModalChange?.(this.state.shipModal);
    return true;
  }

  buyArmouryWeapon(weaponId) {
    const def = ARMOURY_WEAPONS.find((w) => w.id === weaponId);
    if (!def) return false;
    if (def.requiresArmour && !this.profile.unlockedArmour[def.requiresArmour]) return false;
    if (def.requiresWeapon && !this.profile.unlockedWeapons[def.requiresWeapon]) return false;
    if (this.profile.unlockedWeapons[weaponId]) return false;
    if (this.profile.credits < def.creditCost || this.profile.skulls < def.skullCost) return false;

    this.profile.credits -= def.creditCost;
    this.profile.skulls -= def.skullCost;
    this.profile.unlockedWeapons[weaponId] = true;
    this.profile.equippedWeapons[weaponId] = true;
    if (weaponId === 'dualKnife') {
      this.profile.equippedWeapons.knife = false;
    }
    saveProfile(this.profile);

    this.state.credits = this.profile.credits;
    this.state.skulls = this.profile.skulls;
    this.state.unlockedWeapons = { ...this.profile.unlockedWeapons };
    this.state.equippedWeapons = { ...this.profile.equippedWeapons };
    this.state.player.weapon = weaponId;

    this.audio.pickup();
    this._spawnPopup(this.state.player.x, this.state.player.y - 16, `${def.name} EQUIPPED!`, '#ffd447');
    this.hooks.onHudUpdate(this.state);
    this.hooks.onShipModalChange?.(this.state.shipModal);
    return true;
  }

  toggleEquipWeapon(weaponId) {
    if (!this.profile.unlockedWeapons[weaponId]) return false;
    const next = !this.profile.equippedWeapons[weaponId];
    this.profile.equippedWeapons[weaponId] = next;
    if (weaponId === 'dualKnife' && next) {
      this.profile.equippedWeapons.knife = false;
    } else if (weaponId === 'knife' && next) {
      this.profile.equippedWeapons.dualKnife = false;
    }
    saveProfile(this.profile);

    this.state.equippedWeapons = { ...this.profile.equippedWeapons };
    this.state.player.weapon = next ? weaponId : 'bolter';
    const label = WEAPON_DEFS[weaponId]?.label || weaponId.toUpperCase();
    this.audio.weaponSwap();
    this._spawnPopup(
      this.state.player.x,
      this.state.player.y - 16,
      next ? `${label} EQUIPPED` : `${label} STOWED`,
      next ? '#ffd447' : '#8cc4ff'
    );
    this.hooks.onHudUpdate(this.state);
    this.hooks.onShipModalChange?.(this.state.shipModal);
    return true;
  }

  chooseEmploymentPath(pathId) {
    if (!this.profile.unlockedArmour.tacticus) return false;
    if (pathId !== 'captain' && pathId !== 'chaplain') return false;
    // Must quit current path (resetting its progress) before starting the other path
    if (this.profile.employmentPath && this.profile.employmentPath !== pathId) return false;
    if (this.profile.employmentPath === pathId) return true;

    this.profile.employmentPath = pathId;
    saveProfile(this.profile);
    this.state.employmentPath = this.profile.employmentPath;
    this.audio.weaponSwap();
    this._spawnPopup(
      this.state.player.x,
      this.state.player.y - 16,
      pathId === 'chaplain' ? 'CHAPLAIN PATH!' : 'CAPTAIN PATH!',
      pathId === 'chaplain' ? '#ff5c70' : '#ffd447'
    );
    this.hooks.onHudUpdate(this.state);
    this.hooks.onShipModalChange?.(this.state.shipModal);
    return true;
  }

  quitEmploymentPath() {
    const active = this.profile.employmentPath;
    if (!active) return false;

    if (active === 'captain') {
      this.profile.captainQuestSkulls = 0;
      this.profile.captainRankSkulls = 0;
      this.profile.captainRankCores = 0;
      this.profile.unlockedRanks.lieutenant = false;
      this.profile.unlockedRanks.captain = false;
      if (this.profile.rank === 'lieutenant' || this.profile.rank === 'captain') {
        this.profile.rank = 'scout';
      }
    } else if (active === 'chaplain') {
      this.profile.chaplainQuestHorns = 0;
      this.profile.chaplainRankHorns = 0;
      this.profile.unlockedRanks.judiciar = false;
      this.profile.unlockedRanks.chaplain = false;
      if (this.profile.rank === 'judiciar' || this.profile.rank === 'chaplain') {
        this.profile.rank = 'scout';
      }
    }
    this.profile.employmentPath = null;
    saveProfile(this.profile);

    this.state.employmentPath = null;
    this.state.captainQuestSkulls = this.profile.captainQuestSkulls;
    this.state.captainRankSkulls = this.profile.captainRankSkulls;
    this.state.captainRankCores = this.profile.captainRankCores;
    this.state.chaplainQuestHorns = this.profile.chaplainQuestHorns;
    this.state.chaplainRankHorns = this.profile.chaplainRankHorns;
    this.state.unlockedRanks = { ...this.profile.unlockedRanks };
    this.state.rank = this.profile.rank;
    this._syncPlayerArmourStats();

    this.audio.weaponSwap();
    this._spawnPopup(this.state.player.x, this.state.player.y - 16, 'PATH RESET!', '#ff475c');
    this.hooks.onHudUpdate(this.state);
    this.hooks.onShipModalChange?.(this.state.shipModal);
    return true;
  }

  donateCaptainQuestSkulls(amount = null) {
    if (!this.profile.unlockedArmour.tacticus) return false;
    if (this.profile.employmentPath === 'chaplain') return false;
    if (this.profile.unlockedRanks.lieutenant) return false;

    const remaining = CAPTAIN_QUEST.requiredSkulls - this.profile.captainQuestSkulls;
    if (remaining <= 0 || this.profile.skulls <= 0) return false;

    const requested = amount == null ? remaining : Math.max(0, Math.floor(amount));
    const toGive = Math.min(this.profile.skulls, remaining, requested);
    if (toGive <= 0) return false;

    this.profile.employmentPath = 'captain';
    this.profile.skulls -= toGive;
    this.profile.captainQuestSkulls += toGive;

    const promoted = this.profile.captainQuestSkulls >= CAPTAIN_QUEST.requiredSkulls;
    if (promoted) {
      this.profile.captainQuestSkulls = CAPTAIN_QUEST.requiredSkulls;
      this.profile.unlockedRanks.lieutenant = true;
      this.profile.rank = CAPTAIN_QUEST.rewardRank;
    }
    saveProfile(this.profile);

    this.state.employmentPath = this.profile.employmentPath;
    this.state.skulls = this.profile.skulls;
    this.state.captainQuestSkulls = this.profile.captainQuestSkulls;
    this.state.unlockedRanks = { ...this.profile.unlockedRanks };
    this.state.rank = this.profile.rank;
    this._syncPlayerArmourStats();

    if (promoted) {
      this.audio.promotion();
      this._spawnPopup(this.state.player.x, this.state.player.y - 16, 'LIEUTENANT!', '#ffd447');
      this._spawnParticles(this.state.player.x, this.state.player.y, '#ffd447', 16, 85);
      this._spawnParticles(this.state.player.x, this.state.player.y, '#ff334b', 10, 65);
    } else {
      this.audio.skullPickup();
      this._spawnPopup(this.state.player.x, this.state.player.y - 16, `-${toGive} SKULLS`, '#f2e4c4');
    }

    this.hooks.onHudUpdate(this.state);
    this.hooks.onShipModalChange?.(this.state.shipModal);
    return true;
  }

  donateCaptainRankResources(skullAmount = null, coreAmount = null) {
    if (this.profile.employmentPath !== 'captain') return false;
    if (!this.profile.unlockedRanks.lieutenant) return false;
    if (this.profile.unlockedRanks.captain) return false;

    const remSkulls = CAPTAIN_RANK.requiredSkulls - this.profile.captainRankSkulls;
    const remCores = CAPTAIN_RANK.requiredCores - this.profile.captainRankCores;
    const reqSkulls = skullAmount == null ? remSkulls : Math.max(0, Math.floor(skullAmount));
    const reqCores = coreAmount == null ? remCores : Math.max(0, Math.floor(coreAmount));
    const giveSkulls = Math.min(this.profile.skulls, remSkulls, reqSkulls);
    const giveCores = Math.min(this.profile.gaussCores, remCores, reqCores);
    if (giveSkulls <= 0 && giveCores <= 0) return false;

    this.profile.skulls -= giveSkulls;
    this.profile.gaussCores -= giveCores;
    this.profile.captainRankSkulls += giveSkulls;
    this.profile.captainRankCores += giveCores;

    const promoted =
      this.profile.captainRankSkulls >= CAPTAIN_RANK.requiredSkulls &&
      this.profile.captainRankCores >= CAPTAIN_RANK.requiredCores;
    if (promoted) {
      this.profile.captainRankSkulls = CAPTAIN_RANK.requiredSkulls;
      this.profile.captainRankCores = CAPTAIN_RANK.requiredCores;
      this.profile.unlockedRanks.captain = true;
      this.profile.rank = 'captain';
    }
    saveProfile(this.profile);

    this.state.skulls = this.profile.skulls;
    this.state.gaussCores = this.profile.gaussCores;
    this.state.captainRankSkulls = this.profile.captainRankSkulls;
    this.state.captainRankCores = this.profile.captainRankCores;
    this.state.unlockedRanks = { ...this.profile.unlockedRanks };
    this.state.rank = this.profile.rank;
    this._syncPlayerArmourStats();

    if (promoted) {
      this.audio.promotion();
      this._spawnPopup(this.state.player.x, this.state.player.y - 16, 'CAPTAIN RANK!', '#ffd447');
      this._spawnParticles(this.state.player.x, this.state.player.y, '#ffd447', 20, 95);
      this._spawnParticles(this.state.player.x, this.state.player.y, '#3df57d', 12, 70);
    } else {
      this.audio.skullPickup();
      this._spawnPopup(this.state.player.x, this.state.player.y - 16, 'TRIBUTE GIVEN!', '#ffd447');
    }

    this.hooks.onHudUpdate(this.state);
    this.hooks.onShipModalChange?.(this.state.shipModal);
    return true;
  }

  donateChaplainQuestHorns(amount = null) {
    if (!this.profile.unlockedArmour.tacticus) return false;
    if (this.profile.employmentPath === 'captain') return false;
    if (this.profile.unlockedRanks.judiciar) return false;

    const remaining = CHAPLAIN_QUEST.requiredHorns - this.profile.chaplainQuestHorns;
    if (remaining <= 0 || this.profile.demonHorns <= 0) return false;

    const requested = amount == null ? remaining : Math.max(0, Math.floor(amount));
    const toGive = Math.min(this.profile.demonHorns, remaining, requested);
    if (toGive <= 0) return false;

    this.profile.employmentPath = 'chaplain';
    this.profile.demonHorns -= toGive;
    this.profile.chaplainQuestHorns += toGive;

    const promoted = this.profile.chaplainQuestHorns >= CHAPLAIN_QUEST.requiredHorns;
    if (promoted) {
      this.profile.chaplainQuestHorns = CHAPLAIN_QUEST.requiredHorns;
      this.profile.unlockedRanks.judiciar = true;
      this.profile.rank = CHAPLAIN_QUEST.rewardRank;
    }
    saveProfile(this.profile);

    this.state.employmentPath = this.profile.employmentPath;
    this.state.demonHorns = this.profile.demonHorns;
    this.state.chaplainQuestHorns = this.profile.chaplainQuestHorns;
    this.state.unlockedRanks = { ...this.profile.unlockedRanks };
    this.state.rank = this.profile.rank;
    this._syncPlayerArmourStats();
    if (promoted) {
      this.state.player.weapon = 'relicBlade';
    }

    if (promoted) {
      this.audio.promotion();
      this._spawnPopup(this.state.player.x, this.state.player.y - 16, 'JUDICIAR!', '#ffd447');
      this._spawnParticles(this.state.player.x, this.state.player.y, '#ffd447', 18, 90);
      this._spawnParticles(this.state.player.x, this.state.player.y, '#ff475c', 12, 70);
    } else {
      this.audio.demonHornPickup();
      this._spawnPopup(this.state.player.x, this.state.player.y - 16, `-${toGive} HORNS`, '#ff5c70');
    }

    this.hooks.onHudUpdate(this.state);
    this.hooks.onShipModalChange?.(this.state.shipModal);
    return true;
  }

  donateChaplainRankHorns(amount = null) {
    if (this.profile.employmentPath !== 'chaplain') return false;
    if (!this.profile.unlockedRanks.judiciar) return false;
    if (this.profile.unlockedRanks.chaplain) return false;

    const remaining = CHAPLAIN_RANK.requiredHorns - this.profile.chaplainRankHorns;
    if (remaining <= 0 || this.profile.demonHorns <= 0) return false;

    const requested = amount == null ? remaining : Math.max(0, Math.floor(amount));
    const toGive = Math.min(this.profile.demonHorns, remaining, requested);
    if (toGive <= 0) return false;

    this.profile.demonHorns -= toGive;
    this.profile.chaplainRankHorns += toGive;

    const promoted = this.profile.chaplainRankHorns >= CHAPLAIN_RANK.requiredHorns;
    const equippedNow = promoted && Boolean(this.profile.equippedArmour.tacticus);
    if (promoted) {
      this.profile.chaplainRankHorns = CHAPLAIN_RANK.requiredHorns;
      this.profile.unlockedRanks.chaplain = true;
      if (equippedNow) {
        this.profile.rank = 'chaplain';
      }
    }
    saveProfile(this.profile);

    this.state.demonHorns = this.profile.demonHorns;
    this.state.chaplainRankHorns = this.profile.chaplainRankHorns;
    this.state.unlockedRanks = { ...this.profile.unlockedRanks };
    this.state.rank = this.profile.rank;
    this._syncPlayerArmourStats();
    if (equippedNow) {
      this.state.player.weapon = 'crozius';
    }

    if (promoted) {
      this.audio.promotion();
      this._spawnPopup(
        this.state.player.x,
        this.state.player.y - 16,
        equippedNow ? 'PRIMARIS CHAPLAIN!' : 'CHAPLAIN UNLOCKED!',
        '#ffd447'
      );
      this._spawnParticles(this.state.player.x, this.state.player.y, '#ffd447', 20, 95);
      this._spawnParticles(this.state.player.x, this.state.player.y, '#ff475c', 12, 72);
    } else {
      this.audio.demonHornPickup();
      this._spawnPopup(this.state.player.x, this.state.player.y - 16, `-${toGive} HORNS`, '#ff5c70');
    }

    this.hooks.onHudUpdate(this.state);
    this.hooks.onShipModalChange?.(this.state.shipModal);
    return true;
  }

  equipRank(rankId) {
    if (
      rankId !== 'lieutenant' &&
      rankId !== 'captain' &&
      rankId !== 'judiciar' &&
      rankId !== 'chaplain' &&
      rankId !== 'scout'
    ) return false;
    if (rankId !== 'scout' && !this.profile.unlockedRanks[rankId]) return false;

    const nextRank = this.profile.rank === rankId ? 'scout' : rankId;
    // Chaplain suit can ONLY be used while Tacticus Armour is equipped!
    if (nextRank === 'chaplain' && !this.profile.equippedArmour.tacticus) {
      this._spawnPopup(this.state.player.x, this.state.player.y - 16, 'NEED TACTICUS ARMOUR!', '#ff475c');
      return false;
    }

    this.profile.rank = nextRank;
    saveProfile(this.profile);

    this.state.rank = this.profile.rank;
    this._syncPlayerArmourStats();
    if (nextRank === 'chaplain') {
      this.state.player.weapon = 'crozius';
    } else if (nextRank === 'judiciar') {
      this.state.player.weapon = 'relicBlade';
    }
    this.audio.weaponSwap();
    const label = nextRank === 'captain'
      ? 'CAPTAIN EQUIPPED'
      : nextRank === 'lieutenant'
        ? 'LIEUTENANT EQUIPPED'
        : nextRank === 'chaplain'
          ? 'CHAPLAIN EQUIPPED'
          : nextRank === 'judiciar'
            ? 'JUDICIAR EQUIPPED'
            : 'SCOUT RANK';
    this._spawnPopup(
      this.state.player.x,
      this.state.player.y - 16,
      label,
      (nextRank === 'captain' || nextRank === 'judiciar' || nextRank === 'chaplain') ? '#ffd447' : '#8cc4ff'
    );
    this.hooks.onHudUpdate(this.state);
    this.hooks.onShipModalChange?.(this.state.shipModal);
    return true;
  }

  getAvailableWeapons() {
    if (this.state?.isVehicleMission) {
      return ['stormBolter', 'lascannon', 'flamestorm'];
    }
    const isJudiciar = this.profile.rank === 'judiciar';
    const isChaplain = this.profile.rank === 'chaplain';
    const usesAbsolvor = isJudiciar || isChaplain;
    return WEAPON_ORDER.filter((id) => {
      if (id === 'stormBolter' || id === 'lascannon' || id === 'flamestorm') return false;
      if (id === 'bolter') return !usesAbsolvor;
      if (id === 'absolvor') return usesAbsolvor;
      if (id === 'relicBlade') return isJudiciar;
      if (id === 'crozius') return isChaplain;
      if (id === 'flamer') return this.profile.equippedWeapons.flamer;
      if (id === 'dualKnife') return !usesAbsolvor && this.profile.equippedWeapons.dualKnife;
      if (id === 'knife') return !usesAbsolvor && this.profile.equippedWeapons.knife && !this.profile.equippedWeapons.dualKnife;
      return true;
    });
  }

  startNewGame(missionId = null) {
    const best = this.state.bestScore;
    const keys = this.state.keys;
    const mouse = this.state.mouse;
    const chosenMission = MISSION_DEFS.some((m) => m.id === missionId)
      ? missionId
      : (this.state.missionId || 'tyranid_outbreach');

    this.state = this._createInitialState(chosenMission);
    this.state.bestScore = best;
    this.state.keys = keys;
    this.state.mouse = mouse;
    this.state.mode = 'playing';

    this.renderer.bakeArena(this.obstacles, chosenMission, this.state.worldW, this.state.worldH);
    this.renderer.clearDecals();
    this.audio.setBattleBgm(true);
    this._startWave(1);
    this.hooks.onShipModalChange?.(null);
    this.hooks.onModeChange('playing');
    this.hooks.onHudUpdate(this.state);
  }

  togglePause() {
    if (this.state.mode === 'playing') {
      this.state.mode = 'paused';
      this.audio.setBattleBgm(false);
      this.hooks.onModeChange('paused');
    } else if (this.state.mode === 'paused') {
      this.state.mode = 'playing';
      this.audio.setBattleBgm(true);
      this.hooks.onModeChange('playing');
    }
  }

  selectWeapon(weaponId) {
    if (this.state.mode !== 'playing') return;
    if (!WEAPON_DEFS[weaponId]) return;
    if (!this.getAvailableWeapons().includes(weaponId)) return;
    const p = this.state.player;
    if (p.weapon === weaponId) return;

    p.weapon = weaponId;
    p.reloadTimer = 0;
    p.dualKnifeFollowupTimer = 0;
    p.reloadDuration = WEAPON_DEFS[weaponId].reloadDuration;
    p.fireCooldown = Math.min(p.fireCooldown, 0.08);
    this.audio.weaponSwap();
    this._spawnPopup(p.x, p.y - 16, WEAPON_DEFS[weaponId].label, '#8cc4ff');
    this.hooks.onHudUpdate(this.state);
  }

  cycleWeapon(dir = 1) {
    const avail = this.getAvailableWeapons();
    const idx = Math.max(0, avail.indexOf(this.state.player.weapon));
    const next = avail[(idx + dir + avail.length) % avail.length];
    this.selectWeapon(next);
  }

  triggerReload() {
    if (this.state.mode !== 'playing') return;
    const p = this.state.player;
    const slot = p.arsenal[p.weapon];
    if (p.reloadTimer > 0 || slot.mag >= slot.maxMag) return;
    if (slot.reserve <= 0) {
      this._spawnPopup(p.x, p.y - 16, 'NO AMMO', '#ff475c');
      return;
    }
    p.reloadDuration = WEAPON_DEFS[p.weapon].reloadDuration;
    p.reloadTimer = p.reloadDuration;
    this.audio.reload();
    this._spawnPopup(p.x, p.y - 16, 'RELOAD', '#ffd447');
  }

  _getAimWorldPos() {
    const s = this.state;
    if (s.isVehicleMission) {
      return { x: s.mouse.x + (s.cameraX || 0), y: s.mouse.y + (s.cameraY || 0) };
    }
    return { x: s.mouse.x, y: s.mouse.y };
  }

  fireLascannon() {
    if (this.state.mode !== 'playing') return false;
    const s = this.state;
    const p = s.player;
    if (!p.isVehicle) return false;
    if ((p.lascannonCooldown || 0) > 0) return false;

    const def = WEAPON_DEFS.lascannon;
    const cos = Math.cos(p.aimAngle);
    const sin = Math.sin(p.aimAngle);
    const startX = p.x + cos * 14;
    const startY = p.y + sin * 14;
    const worldW = s.worldW || WORLD_W;
    const worldH = s.worldH || WORLD_H;

    // Trace one straight anti-armor Lascannon line cleanly to the arena perimeter wall
    const minX = WALL_PAD;
    const maxX = worldW - WALL_PAD;
    const minY = WALL_PAD;
    const maxY = worldH - WALL_PAD;
    let maxDist = Math.hypot(worldW, worldH);
    if (Math.abs(cos) > 0.0001) {
      const tx = (cos > 0 ? maxX - startX : minX - startX) / cos;
      if (tx > 0 && tx < maxDist) maxDist = tx;
    }
    if (Math.abs(sin) > 0.0001) {
      const ty = (sin > 0 ? maxY - startY : minY - startY) / sin;
      if (ty > 0 && ty < maxDist) maxDist = ty;
    }
    const endX = clamp(startX + cos * maxDist, minX, maxX);
    const endY = clamp(startY + sin * maxDist, minY, maxY);
    const segLen = Math.hypot(endX - startX, endY - startY) || 1;
    const ux = (endX - startX) / segLen;
    const uy = (endY - startY) / segLen;

    // Damage EVERY enemy along the straight Lascannon beam line!
    for (let j = s.enemies.length - 1; j >= 0; j--) {
      const e = s.enemies[j];
      if (!e) continue;
      const dx = e.x - startX;
      const dy = e.y - startY;
      const proj = dx * ux + dy * uy;
      if (proj < -e.radius || proj > segLen + e.radius) continue;
      const perp = Math.abs(-dx * uy + dy * ux);
      if (perp <= e.radius + 6) {
        this._applyDamageToEnemy(e, def.damage, { antiArmor: true });
        e.hitFlash = 0.16;
        const kbScale = (e.kind === 'carnifex' || e.kind === 'deathleaper' || e.kind === 'doomstalker' || e.kind === 'daemon_prince')
          ? 0.22
          : (e.kind === 'warrior' || e.kind === 'cryptek' || e.kind === 'bloodthirster')
            ? 0.45
            : 1;
        e.vx += ux * def.knockback * kbScale;
        e.vy += uy * def.knockback * kbScale;
        this._spawnParticles(e.x, e.y, '#ffd447', 10, 95);
        this._spawnParticles(e.x, e.y, '#ff475c', 8, 80);
        this._spawnExplosion(e.x, e.y, 0.24, 1.15);
        if (e.isWaveBoss && e.hp > 0) {
          this._spawnPopup(e.x, e.y - (e.radius + 10), 'ARMOR PIERCE!', '#ffd447');
        }
        if (e.hp <= 0) {
          this._killEnemy(j);
        } else {
          this.audio.xenosHit();
        }
      }
    }

    // Detonate any Promethium barrels along the Lascannon line (snapshot-safe for chain reactions!)
    for (const barrel of [...s.barrels]) {
      if (!s.barrels.includes(barrel)) continue;
      const dx = barrel.x - startX;
      const dy = barrel.y - startY;
      const proj = dx * ux + dy * uy;
      if (proj < -barrel.radius || proj > segLen + barrel.radius) continue;
      const perp = Math.abs(-dx * uy + dy * ux);
      if (perp <= barrel.radius + 6) {
        this._detonateBarrel(barrel);
      }
    }

    s.lasBeams.push({
      x1: startX,
      y1: startY,
      x2: endX,
      y2: endY,
      life: 0.42,
      maxLife: 0.42,
    });
    this.renderer.stampScorch(endX, endY, 10);
    this._spawnParticles(endX, endY, '#ffd447', 12, 95);
    this._spawnParticles(endX, endY, '#ff475c', 10, 78);

    p.lascannonCooldown = p.lascannonCooldownMax || def.rechargeDuration;
    p.muzzleTimer = 0.14;
    s.shake = Math.max(s.shake, def.shake);
    this.audio.lascannon();
    this._spawnPopup(p.x, p.y - 20, 'LASCANNON!', '#ffd447');
    this.hooks.onHudUpdate(s);
    return true;
  }

  triggerGrenade() {
    if (this.state.mode !== 'playing') return;
    const s = this.state;
    const p = s.player;
    if (p.isVehicle) {
      return this.fireLascannon();
    }
    if (p.grenadeCooldown > 0) return;
    if (p.grenades <= 0) {
      p.grenadeCooldown = 0.4;
      this._spawnPopup(p.x, p.y - 16, 'NO FRAGS!', '#ff475c');
      return;
    }

    p.grenades -= 1;
    this.profile.grenades = p.grenades;
    saveProfile(this.profile);
    p.grenadeCooldown = 0.55;

    const dx = s.mouse.x - p.x;
    const dy = s.mouse.y - p.y;
    const dist = Math.min(130, Math.hypot(dx, dy));
    const angle = Math.atan2(dy, dx);
    const speed = Math.max(70, dist * 1.45);

    s.grenades.push({
      x: p.x + Math.cos(angle) * 8,
      y: p.y + Math.sin(angle) * 8,
      z: 6,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      vz: 88,
      fuse: 0.78,
    });
    this.audio.grenadeThrow();
    this.hooks.onHudUpdate(s);
  }

  triggerChaplainLitany() {
    if (this.state.mode !== 'playing') return false;
    const s = this.state;
    const p = s.player;
    if (p.isVehicle || p.rank !== 'chaplain') return false;
    if (p.litanyTimer > 0 || p.litanyCooldown > 0) return false;

    p.litanyTimer = p.litanyDuration || CHAPLAIN_RANK.abilityDuration;
    this.audio.chaplainLitany();
    s.shake = Math.max(s.shake, 2.8);
    this._spawnParticles(p.x, p.y, '#ffd447', 16, 95);
    this._spawnParticles(p.x, p.y, '#ff475c', 12, 72);
    this._spawnPopup(p.x, p.y - 18, 'LITANY OF HATE!', '#ffd447');
    this.hooks.onHudUpdate(s);
    return true;
  }

  triggerSummonReivers() {
    if (this.state.mode !== 'playing') return false;
    const s = this.state;
    const p = s.player;
    if (p.isVehicle) return false;
    if (p.rank === 'chaplain') {
      return this.triggerChaplainLitany();
    }
    if (p.rank !== 'lieutenant' && p.rank !== 'captain') return false;
    if (s.allies.length > 0 || p.summonCooldown > 0) return false;

    const isTacticusSquad = p.rank === 'captain';
    const offsets = [
      { ox: -22, oy: 4, slotOffset: -1 },
      { ox: 22, oy: 4, slotOffset: 1 },
    ];
    for (let i = 0; i < offsets.length; i++) {
      const cfg = offsets[i];
      const ally = {
        id: `${isTacticusSquad ? 'tacticus' : 'reiver'}-${Date.now()}-${i}`,
        kind: isTacticusSquad ? 'tacticus' : 'reiver',
        x: p.x + cfg.ox,
        y: p.y + cfg.oy,
        vx: 0,
        vy: 0,
        radius: 6.5,
        hp: isTacticusSquad ? 200 : 140,
        maxHp: isTacticusSquad ? 200 : 140,
        armourScale: isTacticusSquad ? 0.70 : 0.75,
        speed: isTacticusSquad ? 88 : 86,
        life: isTacticusSquad ? 28 : 24,
        maxLife: isTacticusSquad ? 28 : 24,
        boltDamage: isTacticusSquad ? 28 : 20,
        boltCooldown: isTacticusSquad ? 0.30 : 0.36,
        fireRange: isTacticusSquad ? 210 : 185,
        meleeDamage: isTacticusSquad ? 42 : 32,
        fireCooldown: 0.2 + i * 0.12,
        meleeCooldown: 0,
        muzzleTimer: 0,
        hitFlash: 0,
        invulnTimer: 0.35,
        aimAngle: p.aimAngle,
        facing: 'down',
        flip: false,
        moving: false,
        slotOffset: cfg.slotOffset,
      };
      this._constrainEntity(ally);
      s.allies.push(ally);
      this._spawnParticles(ally.x, ally.y, isTacticusSquad ? '#ffd447' : '#8cc4ff', 10, 68);
      this._spawnParticles(ally.x, ally.y, '#8cc4ff', 6, 48);
    }

    this.audio.summonReivers();
    s.shake = Math.max(s.shake, isTacticusSquad ? 2.8 : 2.2);
    this._spawnPopup(
      p.x,
      p.y - 18,
      isTacticusSquad ? 'TACTICUS DEPLOYED!' : 'REIVERS DEPLOYED!',
      isTacticusSquad ? '#ffd447' : '#8cc4ff'
    );
    this.hooks.onHudUpdate(s);
    return true;
  }

  _tickDashRecharge(dt) {
    const p = this.state.player;
    if (p.dashCharges >= p.maxDashCharges) {
      p.dashRecharge = 0;
      p.dashCooldown = 0;
      return;
    }
    // Captain 2-dash rule: when 1st dash is used and 2nd has NOT been used yet (dashCharges === 1),
    // the used dash recharges slower (0.55x speed); once both are spent (dashCharges === 0), recharge is 1.0x!
    const rechargeRate = (p.maxDashCharges > 1 && p.dashCharges > 0) ? 0.55 : 1.0;
    p.dashRecharge += dt * rechargeRate;
    if (p.dashRecharge >= p.dashCooldownMax) {
      p.dashCharges = Math.min(p.maxDashCharges, p.dashCharges + 1);
      p.dashRecharge = 0;
    }
    p.dashCooldown = p.dashCharges < p.maxDashCharges
      ? Math.max(0, p.dashCooldownMax - p.dashRecharge)
      : 0;
  }

  triggerDash() {
    if (this.state.mode !== 'playing' && (this.state.mode !== 'ship' || this.state.shipModal)) return false;
    const p = this.state.player;
    if (p.dashCharges <= 0 || p.dashTimer > 0) return false;

    const { ix, iy } = this._getMoveInput();
    let dx = ix;
    let dy = iy;
    if (dx === 0 && dy === 0) {
      const ang = p.isVehicle ? (p.hullAngle ?? p.aimAngle) : p.aimAngle;
      dx = Math.cos(ang);
      dy = Math.sin(ang);
    }
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const dashSpeed = p.isVehicle ? 320 : 265;
    p.dashVx = ux * dashSpeed;
    p.dashVy = uy * dashSpeed;
    p.dashTimer = p.isVehicle ? 0.24 : 0.14;
    p.dashCharges = Math.max(0, p.dashCharges - 1);
    if (p.dashCharges === 0) {
      p.dashRecharge = 0;
    }
    p.dashCooldown = Math.max(0, p.dashCooldownMax - p.dashRecharge);
    p.invulnTimer = Math.max(p.invulnTimer, p.isVehicle ? 0.30 : 0.25);
    p.dashGhostTimer = 0;

    if (p.isVehicle) {
      p.ramHitIds = new Set();
      p.hullAngle = Math.atan2(uy, ux);
      if (Math.abs(ux) >= Math.abs(uy)) {
        p.hullAxis = 'h';
        p.hullFlip = ux < 0;
      } else {
        p.hullAxis = 'v';
        p.hullFlip = uy < 0;
      }
      this.audio.hullRam();
      this.state.shake = Math.max(this.state.shake, 2.4);
      this._spawnParticles(p.x - ux * 12, p.y - uy * 12, '#ff511c', 10, 75);
      this._spawnParticles(p.x - ux * 12, p.y - uy * 12, '#ffd447', 6, 62);
    } else {
      this.audio.dash();
      this._spawnParticles(p.x, p.y + 4, p.rank === 'captain' ? '#ffd447' : '#8cc4ff', 8, 52);
    }
    return true;
  }

  _startWave(waveNum) {
    const s = this.state;
    s.wave = waveNum;

    // Restock missing Promethium barrels at the start of every new wave!
    if (waveNum > 1) {
      const slots = s.isVehicleMission ? VEHICLE_BARREL_SLOTS : BARREL_SLOTS;
      for (const slot of slots) {
        const occupied =
          s.barrels.some((b) => Math.hypot(b.x - slot.x, b.y - slot.y) < 12) ||
          Math.hypot(s.player.x - slot.x, s.player.y - slot.y) < 28;
        if (!occupied && Math.random() < 0.7) {
          s.barrels.push({ x: slot.x, y: slot.y, radius: 7, hp: 30, maxHp: 30, hitFlash: 0 });
        }
      }
      if (!s.isVehicleMission) {
        // Resupply special ammo between waves (Frag Grenades require Gauss Cores in the Armoury!)
        s.player.arsenal.shotgun.reserve = Math.min(48, s.player.arsenal.shotgun.reserve + 8);
        s.player.arsenal.sniper.reserve = Math.min(36, s.player.arsenal.sniper.reserve + 6);
        s.player.arsenal.flamer.reserve = Math.min(400, s.player.arsenal.flamer.reserve + 80);
      }
    }

    const mission = this.getMissionDef();
    const diff = this.getMissionDifficulty(mission.id);
    const theme = mission.theme || (mission.id === 'necron_incursion' ? 'necron' : mission.id === 'chaos_incursion' ? 'chaos' : 'tyranid');
    const isNecron = theme === 'necron';
    const isChaos = theme === 'chaos';
    const queue = [];

    if (mission.isVehicle) {
      // 8-Wave Razorback Vehicle Assault: Waves 1-7 massive elite hordes, Wave 8 BOSS FIGHT!
      if (waveNum >= 8) {
        if (isChaos) {
          queue.push('daemon_prince');
        } else if (isNecron) {
          queue.push('doomstalker');
        } else {
          queue.push(diff.useDeathleaperBoss ? 'deathleaper' : 'carnifex');
        }
      } else {
        const pushInterleaved = (groups) => {
          const copies = groups.map(([kind, count]) => ({ kind, rem: count }));
          let remaining = copies.reduce((acc, g) => acc + g.rem, 0);
          while (remaining > 0) {
            for (const g of copies) {
              if (g.rem > 0) {
                queue.push(g.kind);
                g.rem -= 1;
                remaining -= 1;
              }
            }
          }
        };

        if (isChaos) {
          const chaosVehicleRosters = {
            1: [['chaos_marine', 5], ['berzerker', 5], ['bloodthirster', 2]],
            2: [['chaos_marine', 6], ['berzerker', 6], ['bloodthirster', 3]],
            3: [['chaos_marine', 7], ['berzerker', 7], ['bloodthirster', 4]],
            4: [['chaos_marine', 8], ['berzerker', 8], ['bloodthirster', 5]],
            5: [['chaos_marine', 9], ['berzerker', 9], ['bloodthirster', 6]],
            6: [['chaos_marine', 10], ['berzerker', 10], ['bloodthirster', 7]],
            7: [['chaos_marine', 11], ['berzerker', 12], ['bloodthirster', 9]],
          };
          pushInterleaved(chaosVehicleRosters[waveNum] || chaosVehicleRosters[7]);
        } else if (isNecron) {
          const necronVehicleRosters = {
            1: [['flayed_one', 8], ['immortal', 7], ['cryptek', 3]],
            2: [['flayed_one', 9], ['immortal', 9], ['cryptek', 4]],
            3: [['flayed_one', 10], ['immortal', 11], ['cryptek', 5]],
            4: [['flayed_one', 11], ['immortal', 13], ['cryptek', 6]],
            5: [['flayed_one', 12], ['immortal', 14], ['cryptek', 8]],
            6: [['flayed_one', 13], ['immortal', 16], ['cryptek', 9]],
            7: [['flayed_one', 14], ['immortal', 18], ['cryptek', 12]],
          };
          pushInterleaved(necronVehicleRosters[waveNum] || necronVehicleRosters[7]);
        } else {
          const tyranidVehicleRosters = {
            1: [['genestealer', 8], ['barbgaunt', 6], ['warrior', 4]],
            2: [['genestealer', 10], ['barbgaunt', 7], ['warrior', 5]],
            3: [['genestealer', 10], ['barbgaunt', 9], ['warrior', 7]],
            4: [['genestealer', 12], ['barbgaunt', 10], ['warrior', 8]],
            5: [['genestealer', 12], ['barbgaunt', 12], ['warrior', 10]],
            6: [['genestealer', 14], ['barbgaunt', 13], ['warrior', 11]],
            7: [['genestealer', 16], ['barbgaunt', 15], ['warrior', 13]],
          };
          pushInterleaved(tyranidVehicleRosters[waveNum] || tyranidVehicleRosters[7]);
        }
      }
    } else if (isChaos) {
      // Chaos Incursion: FEWER, MUCH TOUGHER enemies — Chaos Space Marines & Daemons of Khorne!
      const chaosWaves = {
        1: ['bloodletter', 'chaos_marine', 'bloodletter', 'chaos_marine', 'flesh_hound'],
        2: ['chaos_marine', 'flesh_hound', 'bloodletter', 'chaos_marine', 'flesh_hound', 'bloodletter'],
        3: ['chaos_marine', 'berzerker', 'bloodletter', 'flesh_hound', 'chaos_marine', 'berzerker', 'bloodletter'],
        4: ['chaos_marine', 'berzerker', 'flesh_hound', 'bloodletter', 'chaos_marine', 'berzerker', 'bloodletter', 'bloodthirster'],
        5: ['chaos_marine', 'berzerker', 'flesh_hound', 'bloodthirster', 'bloodletter', 'chaos_marine', 'berzerker', 'bloodletter', 'bloodthirster'],
      };
      queue.push(...(chaosWaves[waveNum] || chaosWaves[5]));
    } else if (isNecron) {
      if (waveNum >= mission.waves) {
        // Wave 5 Final Necron Incursion (20 Necrons):
        // 5 Scarabs, 5 Necron Warriors, 3 Flayed Ones, 5 Immortals, 2 Necron Crypteks
        queue.push(
          'scarab', 'necron_warrior', 'immortal', 'scarab', 'necron_warrior',
          'flayed_one', 'immortal', 'cryptek', 'scarab', 'necron_warrior',
          'immortal', 'flayed_one', 'scarab', 'necron_warrior', 'immortal',
          'cryptek', 'scarab', 'flayed_one', 'necron_warrior', 'immortal'
        );
      } else {
        const total = 7 + waveNum * 3;
        for (let i = 0; i < total; i++) {
          if (waveNum >= 4 && i === total - 2) {
            queue.push('cryptek');
          } else if (waveNum >= 3 && i > 0 && i % 5 === 0) {
            queue.push('immortal');
          } else if (waveNum >= 2 && i > 0 && i % 4 === 0) {
            queue.push('flayed_one');
          } else if (i % 2 === 1) {
            queue.push('necron_warrior');
          } else {
            queue.push('scarab');
          }
        }
      }
    } else if (waveNum === FINAL_TYRANID_WAVE) {
      // Final Tyranid Assault (Wave 5): exact 19-enemy roster
      // 5 Barbgaunts, 2 empowered Tyranid Warriors (+12 HP & +12 DMG), 5 Hormagaunts, 5 Termagants, 2 Genestealers
      queue.push(
        'hormagaunt', 'termagant', 'barbgaunt', 'hormagaunt', 'termagant',
        'genestealer', 'barbgaunt', 'warrior', 'hormagaunt', 'termagant',
        'barbgaunt', 'hormagaunt', 'termagant', 'genestealer', 'barbgaunt',
        'warrior', 'hormagaunt', 'termagant', 'barbgaunt'
      );
    } else {
      const total = 7 + waveNum * 4;
      for (let i = 0; i < total; i++) {
        if (waveNum >= 3 && i > 0 && i % 8 === 0) {
          queue.push('warrior');
        } else if (waveNum >= 2 && i > 0 && i % 5 === 0) {
          queue.push('genestealer');
        } else if (waveNum >= 2 && Math.random() < Math.min(0.34, 0.18 + waveNum * 0.03)) {
          queue.push('termagant');
        } else {
          queue.push('hormagaunt');
        }
      }
    }

    // Progressive per-mission difficulty: each clear makes that mission a little harder!
    // At 5+ wins on the normal Tyranid mission, Von Ryan's Leapers replace ALL Genestealers!
    const isVehicleBossWave = mission.isVehicle && waveNum >= 8;
    if (diff.extraCount > 0 && !isVehicleBossWave) {
      const extraPools = mission.isVehicle
        ? (isChaos
            ? ['chaos_marine', 'berzerker', 'bloodthirster']
            : isNecron
              ? ['flayed_one', 'immortal', 'cryptek']
              : ['genestealer', 'barbgaunt', 'warrior'])
        : isChaos
          ? (waveNum >= 3 ? ['bloodletter', 'chaos_marine', 'berzerker'] : ['bloodletter', 'chaos_marine', 'flesh_hound'])
          : isNecron
            ? (waveNum >= 3 ? ['necron_warrior', 'flayed_one', 'immortal'] : ['scarab', 'necron_warrior', 'flayed_one'])
            : (waveNum >= 2 ? ['hormagaunt', 'termagant', 'genestealer'] : ['hormagaunt']);
      for (let ei = 0; ei < diff.extraCount; ei++) {
        queue.push(extraPools[ei % extraPools.length]);
      }
    }
    if (diff.useVonRyanLeapers) {
      for (let qi = 0; qi < queue.length; qi++) {
        if (queue[qi] === 'genestealer') {
          queue[qi] = 'von_ryans_leaper';
        }
      }
    }
    if (diff.useSkorpekhDestroyers) {
      for (let qi = 0; qi < queue.length; qi++) {
        if (queue[qi] === 'immortal') {
          queue[qi] = 'skorpekh_destroyer';
        }
      }
    }

    s.spawnQueue = queue;
    s.spawnTimer = mission.isVehicle ? 0.35 : isChaos ? 0.65 : 0.45;
    this.audio.waveStart();
    this.hooks.onWaveStart(waveNum, mission.id);
    const isFinalWave = waveNum >= mission.waves;
    const isVehicleBoss = mission.isVehicle && isFinalWave;
    const popX = s.isVehicleMission ? s.player.x : WORLD_W / 2;
    const popY = s.isVehicleMission ? s.player.y - 26 : WORLD_H / 2 - 22;
    const waveLabel = isVehicleBoss
      ? (isChaos ? 'BOSS: DAEMON PRINCE!' : isNecron ? 'BOSS: DOOMSTALKER!' : diff.useDeathleaperBoss ? 'BOSS: DEATHLEAPER!' : 'BOSS: CARNIFEX!')
      : isFinalWave
        ? `FINAL WAVE ${waveNum}!`
        : `WAVE ${waveNum}!`;
    this._spawnPopup(
      popX,
      popY,
      waveLabel,
      isFinalWave
        ? (isNecron ? '#3df57d' : '#ff475c')
        : (isChaos ? '#ff511c' : isNecron ? '#8fff24' : '#ffd447')
    );
  }

  _getMoveInput() {
    const k = this.state.keys;
    let ix = 0;
    let iy = 0;
    if (k.has('KeyW') || k.has('ArrowUp')) iy -= 1;
    if (k.has('KeyS') || k.has('ArrowDown')) iy += 1;
    if (k.has('KeyA') || k.has('ArrowLeft')) ix -= 1;
    if (k.has('KeyD') || k.has('ArrowRight')) ix += 1;
    return { ix, iy };
  }

  update(dt) {
    const s = this.state;
    s.time += dt;

    if (s.mode === 'ship') {
      this._updateShip(dt);
      this.hooks.onHudUpdate(s);
      return;
    }

    if (s.mode !== 'playing') {
      for (let i = 0; i < s.spawnVents.length; i++) {
        s.spawnVents[i].pulse = Math.sin(s.time * 2.2 + i) > 0.65 ? 0.2 : 0;
      }
      return;
    }

    s.shake = Math.max(0, s.shake - dt * 16);
    if (s.comboTimer > 0) {
      s.comboTimer -= dt;
      if (s.comboTimer <= 0) {
        s.comboTimer = 0;
        s.combo = 1;
      }
    }

    for (const vent of s.spawnVents) {
      vent.pulse = Math.max(0, vent.pulse - dt);
    }
    for (const barrel of s.barrels) {
      barrel.hitFlash = Math.max(0, barrel.hitFlash - dt);
    }

    this._refillBossDamageBudgets(dt);
    this._updatePlayer(dt);
    this._updateSpawning(dt);
    this._updateEnemies(dt);
    this._updateAllies(dt);
    this._resolveActorCollisions();
    this._updateBullets(dt);
    this._updateGrenades(dt);
    this._updateEnemyBombs(dt);
    this._updatePickups(dt);
    this._updateEffects(dt);

    this.hooks.onHudUpdate(s);
  }

  _updateShip(dt) {
    const s = this.state;
    const p = s.player;

    this._tickDashRecharge(dt);

    if (!s.shipModal) {
      if (p.dashTimer > 0) {
        p.dashTimer -= dt;
        p.x += p.dashVx * dt;
        p.y += p.dashVy * dt;
        p.moving = true;
        p.dashGhostTimer -= dt;
        if (p.dashGhostTimer <= 0) {
          p.dashGhostTimer = 0.03;
          s.dashGhosts.push({
            x: p.x,
            y: p.y,
            facing: p.lastFacing || 'side',
            flip: p.lastFacing === 'side' && p.lastFlip,
            alpha: 0.9,
          });
        }
      } else {
        const { ix, iy } = this._getMoveInput();
        p.moving = ix !== 0 || iy !== 0;
        if (p.moving) {
          const len = Math.hypot(ix, iy);
          p.x += (ix / len) * p.speed * dt;
          p.y += (iy / len) * p.speed * dt;
          if (Math.abs(ix) >= Math.abs(iy)) {
            p.lastFacing = 'side';
            p.lastFlip = ix < 0;
          } else {
            p.lastFacing = iy < 0 ? 'up' : 'down';
          }
          p.aimAngle = Math.atan2(iy, ix);
        }
      }

      // Constrain inside wide 768x216 Gloria-X deck + furniture
      p.x = clamp(p.x, WALL_PAD + p.radius, SHIP_W - WALL_PAD - p.radius);
      p.y = clamp(p.y, WALL_PAD + p.radius, SHIP_H - WALL_PAD - p.radius);
      for (const obs of this.shipObstacles) {
        resolveCircleRect(p, obs);
      }
    } else {
      p.moving = false;
    }

    // Smooth horizontal camera pan following Scout across the wide cruiser
    const targetCamX = clamp(p.x - WORLD_W / 2, 0, SHIP_W - WORLD_W);
    s.cameraX += (targetCamX - s.cameraX) * Math.min(1, dt * 9);

    // Detect interactive station proximity
    s.activeShipZone = null;
    for (const zone of s.shipZones) {
      if (Math.abs(p.x - zone.x) <= zone.rx + 4 && Math.abs(p.y - zone.y) <= zone.ry + 4) {
        s.activeShipZone = zone;
        break;
      }
    }

    this._updateEffects(dt);
  }

  _updatePlayer(dt) {
    const s = this.state;
    const p = s.player;

    p.fireCooldown = Math.max(0, p.fireCooldown - dt);
    p.grenadeCooldown = Math.max(0, p.grenadeCooldown - dt);
    p.muzzleTimer = Math.max(0, p.muzzleTimer - dt);
    p.hitFlash = Math.max(0, p.hitFlash - dt);
    p.invulnTimer = Math.max(0, p.invulnTimer - dt);
    this._tickDashRecharge(dt);

    if (p.isVehicle) {
      p.lascannonCooldown = Math.max(0, (p.lascannonCooldown || 0) - dt);
    } else {
      // Primaris Chaplain Litany of Hate: 15s active buff (faster attacks, more damage, more speed) -> 45s recharge
      if (p.litanyTimer > 0) {
        p.litanyTimer -= dt;
        if (Math.random() < dt * 10) {
          this._spawnParticles(p.x, p.y, Math.random() > 0.4 ? '#ffd447' : '#ff475c', 1, 34);
        }
        if (p.litanyTimer <= 0) {
          p.litanyTimer = 0;
          p.litanyCooldown = p.litanyCooldownMax || CHAPLAIN_RANK.abilityCooldown;
          this._spawnPopup(p.x, p.y - 16, 'LITANY ENDED', '#93a7cc');
        }
      } else if (p.litanyCooldown > 0) {
        p.litanyCooldown = Math.max(0, p.litanyCooldown - dt);
      }
    }

    // Carnifex Heavy Venom Cannon toxic burn: exact 10 damage every 1.0s for the next 7 seconds!
    if ((p.venomTicksRemaining || 0) > 0 && s.mode === 'playing') {
      p.venomTickTimer -= dt;
      if (Math.random() < dt * 9) {
        this._spawnParticles(p.x, p.y, '#a8ff33', 1, 34);
      }
      while (p.venomTicksRemaining > 0 && p.venomTickTimer <= 0 && s.mode === 'playing') {
        const tickDmg = p.venomTickDamage || 10;
        p.hp = Math.max(0, p.hp - tickDmg);
        p.hitFlash = Math.max(p.hitFlash, 0.09);
        p.venomTicksRemaining -= 1;
        p.venomTickTimer = p.venomTicksRemaining > 0 ? p.venomTickTimer + 1.0 : 0;
        this._spawnParticles(p.x, p.y, '#a8ff33', 6, 56);
        this._spawnPopup(p.x, p.y - 18, `-${tickDmg} VENOM`, '#a8ff33');
        this.hooks.onPlayerHit();
        if (p.hp <= 0) {
          s.mode = 'gameover';
          this.audio.setBattleBgm(false);
          this.hooks.onHudUpdate(s);
          this.hooks.onModeChange('gameover');
          return;
        }
      }
    }

    if (p.reloadTimer > 0) {
      p.reloadTimer -= dt * (!p.isVehicle && p.litanyTimer > 0 ? 1.35 : 1);
      if (p.reloadTimer <= 0) {
        p.reloadTimer = 0;
        const slot = p.arsenal[p.weapon];
        const needed = slot.maxMag - slot.mag;
        if (slot.reserve === Infinity) {
          slot.mag = slot.maxMag;
        } else {
          const loaded = Math.min(needed, slot.reserve);
          slot.mag += loaded;
          slot.reserve -= loaded;
        }
      }
    }

    const aimPos = this._getAimWorldPos();
    p.aimAngle = Math.atan2(aimPos.y - p.y, aimPos.x - p.x);

    if (p.dashTimer > 0) {
      p.dashTimer -= dt;
      p.x += p.dashVx * dt;
      p.y += p.dashVy * dt;
      p.moving = true;

      if (p.isVehicle) {
        p.invulnTimer = Math.max(p.invulnTimer, 0.08);
        // Armoured Hull Ram Dash: smash straight through enemies & barrels for heavy ramming damage!
        const ramLen = Math.hypot(p.dashVx, p.dashVy) || 1;
        const rx = p.dashVx / ramLen;
        const ry = p.dashVy / ramLen;
        for (let j = s.enemies.length - 1; j >= 0; j--) {
          const e = s.enemies[j];
          if (!e || p.ramHitIds.has(e.id)) continue;
          if (Math.hypot(e.x - p.x, e.y - p.y) <= p.radius + e.radius + 5) {
            p.ramHitIds.add(e.id);
            this._applyDamageToEnemy(e, p.ramDamage || 95, { antiArmor: true });
            e.hitFlash = 0.14;
            const kbScale = (e.kind === 'carnifex' || e.kind === 'deathleaper' || e.kind === 'doomstalker' || e.kind === 'daemon_prince')
              ? 0.25
              : (e.kind === 'warrior' || e.kind === 'cryptek' || e.kind === 'bloodthirster')
                ? 0.55
                : 1;
            e.vx += rx * 240 * kbScale;
            e.vy += ry * 240 * kbScale;
            s.shake = Math.max(s.shake, 3.5);
            this.audio.hullRam();
            this._spawnParticles(e.x, e.y, '#ffd447', 10, 95);
            this._spawnParticles(e.x, e.y, '#ff511c', 8, 82);
            this._spawnPopup(e.x, e.y - 14, 'RAM!', '#ffd447');
            if (e.hp <= 0) {
              this._killEnemy(j);
            }
          }
        }
        for (const barrel of [...s.barrels]) {
          if (!s.barrels.includes(barrel)) continue;
          if (Math.hypot(barrel.x - p.x, barrel.y - p.y) <= p.radius + barrel.radius + 4) {
            this._detonateBarrel(barrel);
          }
        }
      }

      p.dashGhostTimer -= dt;
      if (p.dashGhostTimer <= 0) {
        p.dashGhostTimer = 0.03;
        s.dashGhosts.push({
          x: p.x,
          y: p.y,
          facing: p.lastFacing || 'side',
          flip: p.lastFacing === 'side' && p.lastFlip,
          hullAxis: p.hullAxis || 'h',
          hullFlip: Boolean(p.hullFlip),
          isVehicle: Boolean(p.isVehicle),
          alpha: 0.9,
        });
      }
    } else {
      const { ix, iy } = this._getMoveInput();
      p.moving = ix !== 0 || iy !== 0;
      if (p.moving) {
        const len = Math.hypot(ix, iy);
        const litanySpeedMult = (!p.isVehicle && p.litanyTimer > 0) ? 1.25 : 1;
        p.x += (ix / len) * p.speed * litanySpeedMult * dt;
        p.y += (iy / len) * p.speed * litanySpeedMult * dt;
        if (p.isVehicle) {
          p.hullAngle = Math.atan2(iy, ix);
          if (Math.abs(ix) >= Math.abs(iy)) {
            p.hullAxis = 'h';
            p.hullFlip = ix < 0;
          } else {
            p.hullAxis = 'v';
            p.hullFlip = iy < 0;
          }
        }
      }
    }

    this._constrainEntity(p);

    // Smooth camera tracking across the wider 768x384 Razorback Vehicle battlefield
    if (s.isVehicleMission) {
      const targetCamX = clamp(p.x - WORLD_W / 2, 0, Math.max(0, s.worldW - WORLD_W));
      const targetCamY = clamp(p.y - WORLD_H / 2, 0, Math.max(0, s.worldH - WORLD_H));
      s.cameraX += (targetCamX - s.cameraX) * Math.min(1, dt * 10);
      s.cameraY += (targetCamY - s.cameraY) * Math.min(1, dt * 10);
    }

    // Handle automatic 2nd follow-up slash for Dual Combat Knife (triggers twice per single tap!)
    if (p.dualKnifeFollowupTimer > 0) {
      p.dualKnifeFollowupTimer -= dt;
      if (p.dualKnifeFollowupTimer <= 0) {
        p.dualKnifeFollowupTimer = 0;
        if (p.weapon === 'dualKnife') {
          this._performKnifeSlash(WEAPON_DEFS.dualKnife, true);
        }
      }
    }

    // Fire active weapon (Razorback Lascannon / Flamestorm / Storm Bolter, Hand Flamer, Melee, or Infantry Firearms!)
    s.flamerTorrent.active = false;
    if (p.weapon === 'lascannon') {
      if (s.mouse.down && (p.lascannonCooldown || 0) <= 0) {
        this.fireLascannon();
      }
    } else if (p.weapon === 'flamestorm') {
      this._updateFlamerTorrent(dt, 'flamestorm');
    } else if (p.weapon === 'flamer') {
      this._updateFlamerTorrent(dt, 'flamer');
    } else if (p.weapon === 'knife') {
      if (s.mouse.down && p.fireCooldown <= 0) {
        this._performKnifeSlash(WEAPON_DEFS.knife, false);
      }
    } else if (p.weapon === 'dualKnife') {
      if (s.mouse.down && p.fireCooldown <= 0) {
        this._performKnifeSlash(WEAPON_DEFS.dualKnife, false);
        p.dualKnifeFollowupTimer = WEAPON_DEFS.dualKnife.followupDelay;
      }
    } else if (p.weapon === 'relicBlade') {
      if (s.mouse.down && p.fireCooldown <= 0) {
        this._performKnifeSlash(WEAPON_DEFS.relicBlade, false);
      }
    } else if (p.weapon === 'crozius') {
      if (s.mouse.down && p.fireCooldown <= 0) {
        this._performKnifeSlash(WEAPON_DEFS.crozius, false);
      }
    } else if (s.mouse.down && p.fireCooldown <= 0 && p.reloadTimer <= 0) {
      const slot = p.arsenal[p.weapon];
      if (slot.mag > 0) {
        this._fireActiveWeapon();
      } else if (slot.reserve > 0) {
        this.triggerReload();
      } else {
        // Out of special ammo: auto-switch back to primary weapon!
        this.selectWeapon(p.isVehicle ? 'stormBolter' : (p.rank === 'judiciar' || p.rank === 'chaplain') ? 'absolvor' : 'bolter');
      }
    }
  }

  _performKnifeSlash(def = WEAPON_DEFS.knife, isFollowup = false) {
    const s = this.state;
    const p = s.player;
    const litanyActive = p.litanyTimer > 0;

    if (!isFollowup) {
      p.fireCooldown = def.fireRate * (litanyActive ? 0.68 : 1);
    }
    p.knifeSwingDir = -(p.knifeSwingDir || 1);
    s.shake = Math.max(s.shake, def.shake);
    if (def.isRelicBlade) {
      this.audio.relicBladeSlash();
    } else if (def.isCrozius) {
      this.audio.croziusSlash();
    } else {
      this.audio.knifeSlash(isFollowup);
    }

    const slashDur = def.isRelicBlade ? 0.20 : def.isCrozius ? 0.16 : 0.14;
    s.slashes.push({
      x: p.x,
      y: p.y,
      angle: p.aimAngle,
      range: def.range,
      arcHalfAngle: def.arcHalfAngle,
      isDual: Boolean(def.isDual),
      isRelicBlade: Boolean(def.isRelicBlade),
      isCrozius: Boolean(def.isCrozius),
      dir: p.knifeSwingDir,
      life: slashDur,
      maxLife: slashDur,
    });

    const wrapAngle = (a) => {
      let d = a;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      return d;
    };

    // Cleave every enemy inside the sweeping blade arc (Lieutenant: +25% melee; Captain: +5 flat dmg; Litany: +30% dmg!)
    const meleeMult = p.rank === 'lieutenant' ? 1.25 : 1;
    const litanyDmgMult = litanyActive ? 1.30 : 1;
    const dmg = Math.round(def.damage * (p.damageMult || 1) * meleeMult * litanyDmgMult) + (p.flatDamageBonus || 0);
    for (let j = s.enemies.length - 1; j >= 0; j--) {
      const e = s.enemies[j];
      const dx = e.x - p.x;
      const dy = e.y - p.y;
      const dist = Math.hypot(dx, dy);
      if (dist > def.range + e.radius) continue;
      const diff = Math.abs(wrapAngle(Math.atan2(dy, dx) - p.aimAngle));
      if (diff > def.arcHalfAngle) continue;
      if (this._lineBlockedByObstacles(p.x, p.y, e.x, e.y)) continue;

      this._applyDamageToEnemy(e, dmg, { antiArmor: false });
      e.hitFlash = (def.isRelicBlade || def.isCrozius) ? 0.12 : 0.09;
      const nx = dist > 0.01 ? dx / dist : Math.cos(p.aimAngle);
      const ny = dist > 0.01 ? dy / dist : Math.sin(p.aimAngle);
      const kbScale = (e.kind === 'carnifex' || e.kind === 'deathleaper' || e.kind === 'doomstalker' || e.kind === 'daemon_prince')
        ? 0.20
        : (e.kind === 'warrior' || e.kind === 'cryptek' || e.kind === 'bloodthirster')
          ? 0.45
          : 1;
      e.vx += nx * def.knockback * kbScale;
      e.vy += ny * def.knockback * kbScale;
      this._spawnParticles(
        e.x,
        e.y,
        (def.isRelicBlade || def.isCrozius) ? '#ffd447' : def.isDual ? '#ffe98a' : '#f4f8ff',
        (def.isRelicBlade || def.isCrozius) ? 9 : 6,
        (def.isRelicBlade || def.isCrozius) ? 92 : 75
      );
      if (def.isRelicBlade) {
        this._spawnParticles(e.x, e.y, '#ff475c', 5, 72);
      } else if (def.isCrozius) {
        this._spawnParticles(e.x, e.y, '#ffffff', 5, 78);
      }

      if (e.hp <= 0) {
        this._killEnemy(j);
      } else {
        this.audio.xenosHit();
      }
    }

    // Slice enemy acid globs out of the air!
    for (let bi = s.bullets.length - 1; bi >= 0; bi--) {
      const b = s.bullets[bi];
      if (b.fromPlayer) continue;
      const dx = b.x - p.x;
      const dy = b.y - p.y;
      if (Math.hypot(dx, dy) <= def.range + 4) {
        const diff = Math.abs(wrapAngle(Math.atan2(dy, dx) - p.aimAngle));
        if (diff <= def.arcHalfAngle) {
          this._spawnParticles(b.x, b.y, '#a8ff33', 5, 55);
          s.bullets.splice(bi, 1);
        }
      }
    }

    // Strike Promethium barrels inside melee arc (iterate snapshot since detonation chain-reacts barrels!)
    for (const barrel of [...s.barrels]) {
      if (!s.barrels.includes(barrel)) continue;
      const dx = barrel.x - p.x;
      const dy = barrel.y - p.y;
      if (Math.hypot(dx, dy) <= def.range + barrel.radius) {
        const diff = Math.abs(wrapAngle(Math.atan2(dy, dx) - p.aimAngle));
        if (diff <= def.arcHalfAngle) {
          barrel.hp -= dmg;
          barrel.hitFlash = 0.08;
          if (barrel.hp <= 0) this._detonateBarrel(barrel);
        }
      }
    }
  }

  _lineBlockedByObstacles(x1, y1, x2, y2) {
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const steps = Math.max(1, Math.floor(dist / 3));
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const sx = x1 + (x2 - x1) * t;
      const sy = y1 + (y2 - y1) * t;
      for (const obs of this.obstacles) {
        if (sx >= obs.x && sx <= obs.x + obs.w && sy >= obs.y && sy <= obs.y + obs.h) {
          return true;
        }
      }
    }
    return false;
  }

  _updateFlamerTorrent(dt, weaponId = 'flamer') {
    const s = this.state;
    const p = s.player;
    const def = WEAPON_DEFS[weaponId] || WEAPON_DEFS.flamer;
    const slot = p.arsenal[weaponId] || p.arsenal.flamer;

    if (!s.mouse.down || p.reloadTimer > 0) return;

    if (slot.mag <= 0) {
      if (slot.reserve > 0) this.triggerReload();
      else this.selectWeapon(p.isVehicle ? 'stormBolter' : (p.rank === 'judiciar' || p.rank === 'chaplain') ? 'absolvor' : 'bolter');
      return;
    }

    const cos = Math.cos(p.aimAngle);
    const sin = Math.sin(p.aimAngle);
    const nozzleDist = def.isFlamestorm ? 15 : 11;
    const tx = p.x + cos * nozzleDist;
    const ty = p.y + sin * nozzleDist;

    s.flamerTorrent = {
      active: true,
      x: tx,
      y: ty,
      angle: p.aimAngle,
      range: def.range,
      spreadPerPx: def.spreadPerPx,
      isFlamestorm: Boolean(def.isFlamestorm),
      ignoreObstacles: Boolean(def.ignoreObstacles),
    };

    // Smooth fuel burn while holding fire
    p.flamerFuelAccum += def.fuelPerSec * dt;
    if (p.flamerFuelAccum >= 1) {
      const used = Math.floor(p.flamerFuelAccum);
      p.flamerFuelAccum -= used;
      slot.mag = Math.max(0, slot.mag - used);
    }

    p.muzzleTimer = 0.07;
    p.flamerFrameCount = (p.flamerFrameCount + 1) | 0;
    s.shake = Math.max(s.shake, def.shake);
    if (def.isFlamestorm) {
      this.audio.flamestorm();
    } else {
      this.audio.flamer();
    }

    // Rising fiery embers within the torrent cone (denser for wide Razorback Flamestorm!)
    const emberCount = def.isFlamestorm ? 3 : ((p.flamerFrameCount & 1) === 0 ? 1 : 0);
    for (let ec = 0; ec < emberCount; ec++) {
      const fwd = 6 + Math.random() * (def.range - 6);
      const lat = (Math.random() * 2 - 1) * fwd * def.spreadPerPx;
      const px = tx + cos * fwd - sin * lat;
      const py = ty + sin * fwd + cos * lat;
      if (def.ignoreObstacles || !this._lineBlockedByObstacles(tx, ty, px, py)) {
        this._spawnParticles(px, py, Math.random() > 0.4 ? '#ffd447' : '#ff511c', 1, def.isFlamestorm ? 42 : 24);
      }
    }

    // Apply 60Hz-normalized damagePerFrame (exact 1 for Hand Flamer; exact 10 with NO cover protection for Flamestorm Cannon
    // on regular troops, automatically scaled by Universal Wave Boss Armour & Anti-Melt Protection on ALL bosses!)
    const frameScale = Math.max(0.1, Math.min(2.0, dt * 60));
    const torrentDmg = def.damagePerFrame * frameScale;
    for (let j = s.enemies.length - 1; j >= 0; j--) {
      const e = s.enemies[j];
      const dx = e.x - tx;
      const dy = e.y - ty;
      const forward = dx * cos + dy * sin;
      const lateral = Math.abs(-dx * sin + dy * cos);

      if (
        forward >= -2 &&
        forward <= def.range + e.radius &&
        lateral <= Math.max(0, forward) * def.spreadPerPx + 1 + e.radius &&
        (def.ignoreObstacles || !this._lineBlockedByObstacles(tx, ty, e.x, e.y))
      ) {
        this._applyDamageToEnemy(e, torrentDmg, { isTorrent: true, antiArmor: false });
        if ((p.flamerFrameCount % (def.isFlamestorm ? 2 : 4)) === 0) {
          e.hitFlash = 0.05;
          this._spawnParticles(e.x, e.y, def.isFlamestorm ? '#ffd447' : '#ff8a24', def.isFlamestorm ? 2 : 1, 38);
        }
        const kbScale = (e.kind === 'carnifex' || e.kind === 'deathleaper' || e.kind === 'doomstalker' || e.kind === 'daemon_prince' || e.kind === 'warrior' || e.kind === 'cryptek' || e.kind === 'bloodthirster') ? 0.25 : 1;
        e.vx += cos * def.knockback * kbScale * dt * 8;
        e.vy += sin * def.knockback * kbScale * dt * 8;

        if (e.hp <= 0) {
          this._killEnemy(j);
        }
      }
    }

    // Also ignite Promethium barrels inside the torrent (iterate snapshot to safely support chain blasts!)
    for (const barrel of [...s.barrels]) {
      if (!s.barrels.includes(barrel)) continue;
      const dx = barrel.x - tx;
      const dy = barrel.y - ty;
      const forward = dx * cos + dy * sin;
      const lateral = Math.abs(-dx * sin + dy * cos);
      if (
        forward >= -2 &&
        forward <= def.range + barrel.radius &&
        lateral <= Math.max(0, forward) * def.spreadPerPx + 1 + barrel.radius &&
        (def.ignoreObstacles || !this._lineBlockedByObstacles(tx, ty, barrel.x, barrel.y))
      ) {
        barrel.hp -= torrentDmg;
        if ((p.flamerFrameCount % 3) === 0) barrel.hitFlash = 0.05;
        if (barrel.hp <= 0) {
          this._detonateBarrel(barrel);
        }
      }
    }

    if (slot.mag <= 0 && slot.reserve > 0) {
      this.triggerReload();
    }
  }

  _fireActiveWeapon() {
    const s = this.state;
    const p = s.player;
    const def = WEAPON_DEFS[p.weapon];
    const slot = p.arsenal[p.weapon];

    const muzzleDist = p.isVehicle ? 15 : 12;
    const muzzleX = p.x + Math.cos(p.aimAngle) * muzzleDist;
    const muzzleY = p.y + Math.sin(p.aimAngle) * muzzleDist;
    const perpX = -Math.sin(p.aimAngle);
    const perpY = Math.cos(p.aimAngle);

    for (let i = 0; i < def.pellets; i++) {
      let angleOffset = (Math.random() - 0.5) * def.spread;
      if (def.pellets > 1 && def.bulletKind !== 'flame' && def.bulletKind !== 'storm_bolt') {
        const frac = i / (def.pellets - 1) - 0.5;
        angleOffset = frac * def.spread + (Math.random() - 0.5) * 0.04;
      }
      const angle = p.aimAngle + angleOffset;
      const spd = def.bulletKind === 'flame' ? def.speed * (0.85 + Math.random() * 0.3) : def.speed;
      const maxLife = def.life || (s.isVehicleMission ? 2.2 : 1.5);
      const litanyDmgMult = (!p.isVehicle && p.litanyTimer > 0) ? 1.30 : 1;
      const lateral = def.bulletKind === 'storm_bolt' ? (i === 0 ? -3.5 : 3.5) : 0;
      s.bullets.push({
        x: muzzleX + perpX * lateral,
        y: muzzleY + perpY * lateral,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        damage: Math.max(1, Math.round(def.damage * (p.damageMult || 1) * litanyDmgMult) + (p.flatDamageBonus || 0)),
        knockback: def.knockback,
        pierce: def.pierce,
        hitIds: new Set(),
        kind: def.bulletKind,
        fromPlayer: true,
        life: maxLife * (def.bulletKind === 'flame' ? (0.85 + Math.random() * 0.3) : 1),
        maxLife,
      });
    }

    slot.mag -= 1;
    p.fireCooldown = def.fireRate * (!p.isVehicle && p.litanyTimer > 0 ? 0.68 : 1);
    p.muzzleTimer = def.bulletKind === 'flame' ? 0.08 : 0.055;
    s.shake = Math.max(s.shake, def.shake);

    if (p.weapon === 'stormBolter') this.audio.stormBolter();
    else if (p.weapon === 'shotgun') this.audio.shotgun();
    else if (p.weapon === 'sniper') this.audio.sniper();
    else if (p.weapon === 'flamer') this.audio.flamer();
    else if (p.weapon === 'absolvor') this.audio.absolvor();
    else this.audio.bolter();

    // Eject brass/shell casing onto the floor (flamer uses fuel, no casings)
    if (def.casingColor) {
      const perp = p.aimAngle + Math.PI * 0.5;
      const cx = p.x + Math.cos(perp) * (5 + Math.random() * 5);
      const cy = p.y + 5 + Math.sin(perp) * (4 + Math.random() * 4);
      this.renderer.stampCasing(cx, cy, def.casingColor);
    }

    if (slot.mag === 0 && slot.reserve > 0) {
      this.triggerReload();
    }
  }

  _updateSpawning(dt) {
    const s = this.state;

    if (s.spawnQueue.length > 0) {
      s.spawnTimer -= dt;
      const maxActive = s.isVehicleMission ? 40 : 26;
      if (s.spawnTimer <= 0 && s.enemies.length < maxActive) {
        const kind = s.spawnQueue.shift();
        this._spawnEnemy(kind);
        const isChaos = s.missionId === 'chaos_incursion';
        s.spawnTimer = s.isVehicleMission
          ? Math.max(0.22, 0.55 - s.wave * 0.04)
          : isChaos
            ? Math.max(0.75, 1.35 - s.wave * 0.08)
            : Math.max(0.3, 1.05 - s.wave * 0.07);
      }
    } else if (s.enemies.length === 0) {
      const mission = this.getMissionDef();
      if (s.wave >= mission.waves) {
        if (s.waveClearTimer <= 0) {
          s.waveClearTimer = 2.2;
          this.profile.completedMissions[mission.id] = true;
          this.profile.missionClears[mission.id] = (this.profile.missionClears[mission.id] || 0) + 1;

          // Beating a Razorback Vehicle Mission awards +100 extra faction trophies!
          // (Tyranids -> +100 Skulls, Necrons -> +100 Gauss Cores, Chaos -> +100 Demon Horns)
          let bonusColor = '#ffd447';
          if (mission.isVehicle) {
            if (mission.theme === 'necron') {
              this.profile.gaussCores = (this.profile.gaussCores || 0) + VEHICLE_CLEAR_TROPHY_BONUS;
              s.gaussCores = this.profile.gaussCores;
              s.victoryBonusText = `+${VEHICLE_CLEAR_TROPHY_BONUS} GAUSS CORES!`;
              bonusColor = '#3df57d';
            } else if (mission.theme === 'chaos') {
              this.profile.demonHorns = (this.profile.demonHorns || 0) + VEHICLE_CLEAR_TROPHY_BONUS;
              s.demonHorns = this.profile.demonHorns;
              s.victoryBonusText = `+${VEHICLE_CLEAR_TROPHY_BONUS} DEMON HORNS!`;
              bonusColor = '#ff475c';
            } else {
              this.profile.skulls = (this.profile.skulls || 0) + VEHICLE_CLEAR_TROPHY_BONUS;
              s.skulls = this.profile.skulls;
              s.victoryBonusText = `+${VEHICLE_CLEAR_TROPHY_BONUS} SKULLS!`;
              bonusColor = '#f2e4c4';
            }
          } else {
            s.victoryBonusText = null;
          }

          saveProfile(this.profile);
          s.completedMissions = { ...this.profile.completedMissions };
          s.missionClears = { ...this.profile.missionClears };

          // After beating a standard mission 5 times, automatically launch its Razorback Vehicle Mission!
          const justUnlockedVehicle =
            !mission.isVehicle &&
            mission.vehicleMissionId &&
            this.profile.missionClears[mission.id] === VEHICLE_UNLOCK_CLEARS;
          s.pendingVehicleMissionId = justUnlockedVehicle ? mission.vehicleMissionId : null;

          this.audio.victory();
          const popX = s.isVehicleMission ? s.player.x : WORLD_W / 2;
          const popY = s.isVehicleMission ? s.player.y - 24 : WORLD_H / 2 - 20;
          this._spawnPopup(
            popX,
            popY,
            justUnlockedVehicle ? 'RAZORBACK ASSAULT!' : mission.clearPopup,
            '#ffd447'
          );
          if (s.victoryBonusText) {
            this._spawnPopup(popX, popY + 12, s.victoryBonusText, bonusColor);
          }
          this.hooks.onHudUpdate(s);
        } else {
          s.waveClearTimer -= dt;
          if (s.waveClearTimer <= 0) {
            if (s.pendingVehicleMissionId) {
              const nextVehicleId = s.pendingVehicleMissionId;
              s.pendingVehicleMissionId = null;
              this.startNewGame(nextVehicleId);
              return;
            }
            s.mode = 'victory';
            this.audio.setBattleBgm(false);
            this.hooks.onHudUpdate(s);
            this.hooks.onModeChange('victory');
          }
        }
      } else if (s.waveClearTimer <= 0) {
        s.waveClearTimer = 2.0;
        const healAmt = s.isVehicleMission ? 150 : 40;
        const healed = Math.min(healAmt, s.player.maxHp - s.player.hp);
        s.player.hp += healed;
        if (healed > 0) {
          this._spawnPopup(s.player.x, s.player.y - 16, `+${Math.round(healed)}HP`, '#3df57d');
        }
      } else {
        s.waveClearTimer -= dt;
        if (s.waveClearTimer <= 0) {
          this._startWave(s.wave + 1);
        }
      }
    }
  }

  _spawnEnemy(kind) {
    const s = this.state;
    const p = s.player;

    const minVentDist = (kind === 'carnifex' || kind === 'deathleaper' || kind === 'doomstalker' || kind === 'daemon_prince' || (s.isVehicleMission && s.wave >= 8)) ? 145 : 72;
    const candidates = s.spawnVents.filter((v) => Math.hypot(v.x - p.x, v.y - p.y) > minVentDist);
    const pool = candidates.length > 0 ? candidates : s.spawnVents;
    const vent = pool[Math.floor(Math.random() * pool.length)];
    vent.pulse = 0.8;

    const wave = s.wave;
    const isFinalWarrior = wave >= FINAL_TYRANID_WAVE;
    const templates = {
      hormagaunt: {
        hp: 26 + Math.floor(wave * 2),
        speed: 56 + Math.min(30, wave * 2.4),
        radius: 6.5,
        contactDamage: 14,
        rangedDamage: 0,
        score: 100,
        animSpeed: 10,
      },
      termagant: {
        hp: 38 + wave * 3,
        speed: 44 + Math.min(20, wave * 1.5),
        radius: 6.5,
        contactDamage: 12,
        rangedDamage: 13,
        score: 160,
        animSpeed: 8,
        shootCooldown: 1.2 + Math.random() * 0.8,
      },
      genestealer: {
        hp: 58 + wave * 5,
        speed: 74 + Math.min(28, wave * 2.2),
        radius: 7.5,
        contactDamage: 20,
        rangedDamage: 0,
        score: 240,
        animSpeed: 12,
        weaveSign: Math.random() > 0.5 ? 1 : -1,
      },
      von_ryans_leaper: {
        hp: 86 + wave * 6,
        speed: 84 + Math.min(26, wave * 2.4),
        radius: 8,
        contactDamage: 26,
        rangedDamage: 0,
        score: 360,
        animSpeed: 13,
        weaveSign: Math.random() > 0.5 ? 1 : -1,
      },
      barbgaunt: {
        hp: 120,             // Always survives 1 Combat Knife hit (even max Bolt Overcharge + Tacticus + Lieutenant = 109 dmg)
        speed: 26,           // Slow lumbering bio-artillery movement
        radius: 8,
        contactDamage: 36,   // Deals exact 25 damage against Tacticus Armour (Math.round(36 * 0.70) = 25)
        rangedDamage: 36,    // Deals exact 25 damage against Tacticus Armour (Math.round(36 * 0.70) = 25)
        score: 320,
        animSpeed: 5,
        shootCooldown: 1.8 + Math.random() * 0.7,
      },
      warrior: {
        hp: 155 + wave * 20 + (isFinalWarrior ? 12 : 0), // Wave 5 final warriors have +12 extra HP (267)
        speed: 35 + Math.min(16, wave * 1.2),
        radius: 10,
        contactDamage: 26 + (isFinalWarrior ? 12 : 0),   // Wave 5 final warriors deal +12 extra damage (38)
        rangedDamage: 16 + (isFinalWarrior ? 12 : 0),    // Wave 5 final warriors deal +12 extra acid damage (28)
        score: isFinalWarrior ? 650 : 500,
        animSpeed: 6,
        shootCooldown: 1.9,
      },
      carnifex: {
        hp: 1300,
        speed: 44,
        radius: 17,
        contactDamage: 45,
        rangedDamage: 30,
        score: 5000,
        animSpeed: 5,
        isWaveBoss: true,
        bossTitle: 'HIVE FLEET CARNIFEX',
        bossPreview: 'carnifex',
      },
      deathleaper: {
        hp: 800,
        speed: 92,          // Quick apex Lictor assassin!
        radius: 15,
        contactDamage: 46,
        rangedDamage: 0,
        score: 6000,
        animSpeed: 9,
        isWaveBoss: true,
        bossTitle: 'HIVE FLEET DEATHLEAPER',
        bossPreview: 'deathleaper',
        weaveSign: Math.random() > 0.5 ? 1 : -1,
      },
      // ---------- NECRON INCURSION ENEMIES ----------
      scarab: {
        hp: 24 + wave * 2,
        speed: 68 + Math.min(24, wave * 2.0),
        radius: 6,
        contactDamage: 12,
        rangedDamage: 0,
        score: 110,
        animSpeed: 13,
      },
      necron_warrior: {
        hp: 48 + wave * 4,
        speed: 38 + Math.min(14, wave * 1.4),
        radius: 7,
        contactDamage: 15,
        rangedDamage: 16,
        score: 180,
        animSpeed: 7,
        shootCooldown: 1.3 + Math.random() * 0.7,
        canReanimate: true,
      },
      flayed_one: {
        hp: 62 + wave * 5,
        speed: 72 + Math.min(24, wave * 2.0),
        radius: 7,
        contactDamage: 22,
        rangedDamage: 0,
        score: 250,
        animSpeed: 12,
        weaveSign: Math.random() > 0.5 ? 1 : -1,
      },
      immortal: {
        hp: 115 + wave * 8,
        speed: 32 + Math.min(12, wave * 1.1),
        radius: 8,
        contactDamage: 24,
        rangedDamage: 20,
        score: 340,
        animSpeed: 6,
        shootCooldown: 1.6 + Math.random() * 0.6,
        canReanimate: true,
      },
      skorpekh_destroyer: {
        hp: 155 + wave * 10,                // Semi-high health durable Necron Destroyer chassis!
        speed: 78 + Math.min(22, wave * 2.0), // Fast tripedal melee hunter!
        radius: 9,
        contactDamage: 38,                  // Heavy Hyperphase Thresher melee damage!
        rangedDamage: 0,                    // Melee attacks ONLY!
        score: 480,
        animSpeed: 11,
        weaveSign: Math.random() > 0.5 ? 1 : -1,
        canReanimate: true,
      },
      cryptek: {
        hp: 195 + wave * 22,
        speed: 34 + Math.min(12, wave * 1.1),
        radius: 10,
        contactDamage: 34,
        rangedDamage: 24,
        score: 700,
        animSpeed: 6,
        shootCooldown: 2.0,
      },
      doomstalker: {
        hp: 1300,
        speed: 54,
        radius: 17,
        contactDamage: 42,
        rangedDamage: 24,
        score: 5000,
        animSpeed: 5,
        isWaveBoss: true,
        bossTitle: 'CANOPTEK DOOMSTALKER',
        bossPreview: 'doomstalker',
        weaveSign: Math.random() > 0.5 ? 1 : -1,
      },
      // ---------- CHAOS INCURSION (CHAOS MARINES & DAEMONS OF KHORNE) ----------
      bloodletter: {
        hp: 95 + wave * 12,
        speed: 62 + Math.min(20, wave * 2.0),
        radius: 7,
        contactDamage: 24,
        rangedDamage: 0,
        score: 340,
        animSpeed: 10,
        weaveSign: Math.random() > 0.5 ? 1 : -1,
      },
      flesh_hound: {
        hp: 115 + wave * 14,
        speed: 78 + Math.min(22, wave * 2.0),
        radius: 7.5,
        contactDamage: 26,
        rangedDamage: 0,
        score: 380,
        animSpeed: 13,
        weaveSign: Math.random() > 0.5 ? 1 : -1,
      },
      chaos_marine: {
        hp: 145 + wave * 16,
        speed: 40 + Math.min(12, wave * 1.4),
        radius: 8,
        contactDamage: 22,
        rangedDamage: 22,
        score: 450,
        animSpeed: 7,
        shootCooldown: 1.35 + Math.random() * 0.5,
      },
      berzerker: {
        hp: 195 + wave * 20,
        speed: 66 + Math.min(18, wave * 1.8),
        radius: 8.5,
        contactDamage: 34,
        rangedDamage: 0,
        score: 560,
        animSpeed: 11,
        weaveSign: Math.random() > 0.5 ? 1 : -1,
      },
      bloodthirster: {
        hp: 340 + wave * 35,
        speed: 42 + Math.min(12, wave * 1.2),
        radius: 11,
        contactDamage: 42,
        rangedDamage: 32,
        score: 1100,
        animSpeed: 7,
        shootCooldown: 2.1,
      },
      daemon_prince: {
        hp: 800,
        speed: 56,
        radius: 17,
        contactDamage: 46,
        rangedDamage: 38,
        score: 5000,
        animSpeed: 6,
        isWaveBoss: true,
        bossTitle: 'DAEMON PRINCE OF KHORNE',
        bossPreview: 'daemon_prince',
        weaveSign: Math.random() > 0.5 ? 1 : -1,
      },
    };

    const cfg = templates[kind];
    const diff = this.getMissionDifficulty(s.missionId);
    // Deathleaper debuts at 5 wins with exact 800 HP, then scales tougher on subsequent wins (6, 7, 8+)!
    const hpScaleForEnemy = kind === 'deathleaper'
      ? 1 + Math.min(Math.max(0, diff.clears - DEATHLEAPER_UNLOCK_CLEARS), 20) * 0.08
      : diff.hpScale;
    const spawnHp = Math.round(cfg.hp * hpScaleForEnemy);
    const spawnSpeed = cfg.speed * diff.speedScale;
    const spawnContactDmg = Math.round(cfg.contactDamage * diff.damageScale);
    const spawnRangedDmg = cfg.rangedDamage ? Math.round(cfg.rangedDamage * diff.damageScale) : 0;
    const spawnScore = Math.round(cfg.score * diff.scoreScale);
    const isWaveBoss = Boolean(cfg.isWaveBoss);
    const bossTitle = cfg.bossTitle || null;

    const bossSustainedDps = isWaveBoss ? Math.max(85, spawnHp * BOSS_MAX_SUSTAINED_DPS_PCT) : 0;
    const bossDamageBudgetMax = isWaveBoss ? bossSustainedDps * BOSS_BURST_BUFFER_SEC : 0;

    s.enemies.push({
      id: Math.random().toString(36).slice(2),
      kind,
      x: vent.x + (Math.random() - 0.5) * 6,
      y: vent.y + (Math.random() - 0.5) * 6,
      vx: 0,
      vy: 0,
      hp: spawnHp,
      maxHp: spawnHp,
      speed: spawnSpeed,
      radius: cfg.radius,
      contactDamage: spawnContactDmg,
      rangedDamage: spawnRangedDmg,
      damageScale: diff.damageScale,
      score: spawnScore,
      animSpeed: cfg.animSpeed,
      animOffset: Math.random() * 10,
      shootCooldown: cfg.shootCooldown || 0,
      weaveSign: cfg.weaveSign || 1,
      canReanimate: Boolean(cfg.canReanimate),
      reanimated: false,
      isWaveBoss,
      bossTitle,
      bossPreview: cfg.bossPreview || kind,
      bossSustainedDps,
      bossDamageBudgetMax,
      bossDamageBudget: bossDamageBudgetMax,
      bossResistPopupTimer: 0,
      meleeCooldown: 0.6,
      bombCooldown: 2.2,
      venomCooldown: 3.4,
      venomTelegraphTimer: 0,
      venomAimAngle: 0,
      devourerCooldown: 4.8,
      devourerWavesLeft: 0,
      devourerWaveTimer: 0,
      devourerBaseAngle: 0,
      teslaCooldown: 1.5,
      teslaShotsLeft: 0,
      teslaShotTimer: 0,
      doomLaserCooldown: 3.1,
      doomLaserTelegraphTimer: 0,
      doomLaserAngle: 0,
      doomLaserSpread: [-0.44, -0.22, 0, 0.22, 0.44],
      infernalCooldown: 2.0,
      daemonDashCooldown: 2.6,
      daemonDashTelegraph: 0,
      daemonDashTimer: 0,
      daemonDashVx: 0,
      daemonDashVy: 0,
      daemonDashGhostTimer: 0,
      comboPhase: 'idle', // 'idle' | 'wait_tail' (0.4s) | 'wait_sword' (0.5s)
      comboTimer: 0,
      leapCooldown: 1.5 + Math.random() * 0.8,
      leapWindup: 0,
      leapTimer: 0,
      leapVx: 0,
      leapVy: 0,
      leapGhostTimer: 0,
      isStealthed: kind === 'von_ryans_leaper' || kind === 'deathleaper',
      revealTimer: 0,
      deathDashCooldown: 1.6,
      deathDashTimer: 0,
      deathDashVx: 0,
      deathDashVy: 0,
      deathDashGhostTimer: 0,
      hitFlash: 0,
      stunTimer: 0,
      facingLeft: vent.x > p.x,
    });
  }

  _refillBossDamageBudgets(dt) {
    for (const e of this.state.enemies) {
      if (!e || !e.isWaveBoss) continue;
      const maxDps = e.bossSustainedDps || Math.max(85, e.maxHp * BOSS_MAX_SUSTAINED_DPS_PCT);
      const maxBurst = e.bossDamageBudgetMax || maxDps * BOSS_BURST_BUFFER_SEC;
      e.bossSustainedDps = maxDps;
      e.bossDamageBudgetMax = maxBurst;
      if (typeof e.bossDamageBudget !== 'number') {
        e.bossDamageBudget = maxBurst;
      } else {
        e.bossDamageBudget = Math.min(maxBurst, e.bossDamageBudget + maxDps * dt);
      }
      e.bossResistPopupTimer = Math.max(0, (e.bossResistPopupTimer || 0) - dt);
    }
  }

  // Centralized enemy damage pipeline: automatically enforces Wave Boss fire/torrent resistance &
  // universal rolling anti-melt DPS cap on Carnifex and ALL current & future Wave Bosses!
  _applyDamageToEnemy(e, rawDamage, { isTorrent = false, antiArmor = false } = {}) {
    if (!e || rawDamage <= 0) return 0;
    let dmg = rawDamage;

    if (e.isWaveBoss) {
      if (isTorrent) {
        dmg *= BOSS_TORRENT_DAMAGE_SCALE;
      }
      if (!antiArmor) {
        const maxDps = e.bossSustainedDps || Math.max(85, e.maxHp * BOSS_MAX_SUSTAINED_DPS_PCT);
        const maxBurst = e.bossDamageBudgetMax || maxDps * BOSS_BURST_BUFFER_SEC;
        e.bossSustainedDps = maxDps;
        e.bossDamageBudgetMax = maxBurst;
        if (typeof e.bossDamageBudget !== 'number') {
          e.bossDamageBudget = maxBurst;
        }
        const allowed = Math.max(0, Math.min(dmg, e.bossDamageBudget));
        const resisted = isTorrent || allowed < dmg * 0.9;
        e.bossDamageBudget = Math.max(0, e.bossDamageBudget - allowed);
        dmg = allowed;

        if (resisted && (e.bossResistPopupTimer || 0) <= 0) {
          e.bossResistPopupTimer = 1.05;
          this._spawnPopup(
            e.x,
            e.y - ((e.radius || 14) + 10),
            isTorrent ? 'FIRE RESIST!' : 'HEAVY ARMOR!',
            '#ffd447'
          );
        }
      }
    }

    if (dmg > 0) {
      e.hp -= dmg;
    }
    return dmg;
  }

  _carnifexWideCleave(e) {
    const s = this.state;
    const p = s.player;
    const angle = Math.atan2(p.y - e.y, p.x - e.x);
    const range = 74;
    const arcHalfAngle = 1.55; // ~178° huge close-range Scything Talon sweep!

    e.meleeCooldown = 1.65;
    s.shake = Math.max(s.shake, 4.0);
    this.audio.carnifexCleave();
    s.slashes.push({
      x: e.x,
      y: e.y,
      angle,
      range,
      arcHalfAngle,
      isCarnifexCleave: true,
      dir: (Math.floor(s.time * 4) & 1) === 0 ? 1 : -1,
      life: 0.22,
      maxLife: 0.22,
    });
    this._spawnParticles(e.x + Math.cos(angle) * 26, e.y + Math.sin(angle) * 26, '#eb8cff', 10, 95);
    this._spawnParticles(e.x + Math.cos(angle) * 26, e.y + Math.sin(angle) * 26, '#ff475c', 8, 85);

    const dx = p.x - e.x;
    const dy = p.y - e.y;
    const dist = Math.hypot(dx, dy);
    if (dist <= range + p.radius) {
      let diff = Math.atan2(dy, dx) - angle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      if (Math.abs(diff) <= arcHalfAngle) {
        this._damagePlayer(Math.round(55 * (e.damageScale || 1)), e);
        const nx = dist > 0.01 ? dx / dist : Math.cos(angle);
        const ny = dist > 0.01 ? dy / dist : Math.sin(angle);
        p.x += nx * 12;
        p.y += ny * 12;
        this._constrainEntity(p);
      }
    }
  }

  _carnifexLaunchBombs(e) {
    const s = this.state;
    const p = s.player;
    const baseAngle = Math.atan2(p.y - e.y, p.x - e.x);
    e.bombCooldown = 5.4;
    this.audio.sporeBombLaunch();
    this._spawnPopup(e.x, e.y - 24, 'SPORE BOMBS!', '#a8ff33');

    for (const offset of [-0.65, 0.65]) {
      const ang = baseAngle + offset;
      s.enemyBombs.push({
        x: clamp(e.x + Math.cos(ang) * 18, WALL_PAD + 6, (s.worldW || WORLD_W) - WALL_PAD - 6),
        y: clamp(e.y + Math.sin(ang) * 18, WALL_PAD + 6, (s.worldH || WORLD_H) - WALL_PAD - 6),
        vx: Math.cos(ang) * 95,
        vy: Math.sin(ang) * 95,
        speed: 82,
        fuse: 3.0,    // Blows up after exact 3 seconds!
        maxFuse: 3.0,
        blastRadius: 48,
        damage: Math.round(48 * (e.damageScale || 1)),
        owner: e,
      });
    }
  }

  _fireCarnifexVenomCannon(e) {
    const s = this.state;
    const p = s.player;
    const angle = e.venomAimAngle;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const startX = e.x + cos * 16;
    const startY = e.y + sin * 16;
    const worldW = s.worldW || WORLD_W;
    const worldH = s.worldH || WORLD_H;

    // Straight-line beam like a Lascannon across the battlefield to the perimeter wall
    const minX = WALL_PAD;
    const maxX = worldW - WALL_PAD;
    const minY = WALL_PAD;
    const maxY = worldH - WALL_PAD;
    let maxDist = Math.hypot(worldW, worldH);
    if (Math.abs(cos) > 0.0001) {
      const tx = (cos > 0 ? maxX - startX : minX - startX) / cos;
      if (tx > 0 && tx < maxDist) maxDist = tx;
    }
    if (Math.abs(sin) > 0.0001) {
      const ty = (sin > 0 ? maxY - startY : minY - startY) / sin;
      if (ty > 0 && ty < maxDist) maxDist = ty;
    }
    const endX = clamp(startX + cos * maxDist, minX, maxX);
    const endY = clamp(startY + sin * maxDist, minY, maxY);
    const segLen = Math.hypot(endX - startX, endY - startY) || 1;
    const ux = (endX - startX) / segLen;
    const uy = (endY - startY) / segLen;

    s.lasBeams.push({
      x1: startX,
      y1: startY,
      x2: endX,
      y2: endY,
      kind: 'venom',
      life: 0.48,
      maxLife: 0.48,
    });
    this.renderer.stampIchor(endX, endY, '#21690d', '#a8ff33', 10);
    this._spawnParticles(endX, endY, '#a8ff33', 12, 85);
    this.audio.venomCannon();
    s.shake = Math.max(s.shake, 4.8);

    // Check if the straight Heavy Venom Cannon line hits the player -> applies 10 dmg/sec for 7 seconds!
    const dx = p.x - startX;
    const dy = p.y - startY;
    const proj = dx * ux + dy * uy;
    const perp = Math.abs(-dx * uy + dy * ux);
    if (p.dashTimer <= 0 && proj >= -p.radius && proj <= segLen + p.radius && perp <= p.radius + 7) {
      this._damagePlayer(Math.round(30 * (e.damageScale || 1)), e);
      if (s.mode === 'playing') {
        p.venomTicksRemaining = 7; // Exact 7 seconds of 10 damage per second!
        p.venomTickTimer = 1.0;
        p.venomTickDamage = 10;
        this._spawnParticles(p.x, p.y, '#a8ff33', 12, 78);
        this._spawnPopup(p.x, p.y - 22, 'VENOM 7S!', '#a8ff33');
      }
    }

    e.venomCooldown = 7.2;
  }

  _carnifexFireDevourerWave(e) {
    const baseAngle = e.devourerBaseAngle;
    const waveIdx = 5 - e.devourerWavesLeft;
    const waveOffset = ((waveIdx % 2 === 0) ? -1 : 1) * 0.04;
    const fanSpread = 1.55; // Wide outward fan for 10 bullets per wave!
    for (let k = 0; k < 10; k++) {
      const frac = k / 9 - 0.5;
      const ang = baseAngle + waveOffset + frac * fanSpread;
      this._fireAcid(
        e.x + Math.cos(ang) * 14,
        e.y + Math.sin(ang) * 14,
        ang,
        178,
        Math.round(14 * (e.damageScale || 1)),
        'devourer',
        e
      );
    }
    this.audio.devourerBurst();
    e.devourerWavesLeft -= 1;
    e.devourerWaveTimer = 0.24;
  }

  _updateCarnifexBoss(e, dt, dx, dy, dist) {
    const s = this.state;
    e.meleeCooldown = Math.max(0, (e.meleeCooldown || 0) - dt);
    e.bombCooldown = Math.max(0, (e.bombCooldown || 0) - dt);
    e.venomCooldown = Math.max(0, (e.venomCooldown || 0) - dt);
    e.devourerCooldown = Math.max(0, (e.devourerCooldown || 0) - dt);

    // 1. Active Bio-Devourer 5-wave burst (5 waves x 10 fanning bullets!)
    if ((e.devourerWavesLeft || 0) > 0) {
      e.devourerWaveTimer -= dt;
      if (e.devourerWaveTimer <= 0) {
        this._carnifexFireDevourerWave(e);
      }
    }

    // 2. Active Heavy Venom Cannon laser telegraph -> fire straight-line Venom Cannon!
    if ((e.venomTelegraphTimer || 0) > 0) {
      e.venomTelegraphTimer -= dt;
      if (e.venomTelegraphTimer <= 0) {
        e.venomTelegraphTimer = 0;
        this._fireCarnifexVenomCannon(e);
      }
      // Pause forward stomp briefly while locking Venom Cannon beam
      e.x += e.vx * dt;
      e.y += e.vy * dt;
      e.vx *= Math.pow(0.02, dt);
      e.vy *= Math.pow(0.02, dt);
      this._constrainEntity(e);
      return;
    }

    // Move relentlessly toward the Razorback
    const dirX = dx / dist;
    const dirY = dy / dist;
    e.facingLeft = dx < 0;
    const moveScale = dist < 44 ? 0.3 : 1;
    e.x += (dirX * e.speed * moveScale + e.vx) * dt;
    e.y += (dirY * e.speed * moveScale + e.vy) * dt;
    e.vx *= Math.pow(0.02, dt);
    e.vy *= Math.pow(0.02, dt);
    this._constrainEntity(e);

    // 3. Wide close-range Scything Talon cleave when player is nearby
    if (dist <= 68 && e.meleeCooldown <= 0) {
      this._carnifexWideCleave(e);
    }

    // 4. Launch Tracking Spore Bombs (blow up after 3s)
    if (e.bombCooldown <= 0 && (s.enemyBombs?.length || 0) < 6) {
      this._carnifexLaunchBombs(e);
    }

    // 5. Lock Heavy Venom Cannon straight-line beam
    if (e.venomCooldown <= 0 && (e.devourerWavesLeft || 0) <= 0) {
      e.venomAimAngle = Math.atan2(dy, dx);
      e.venomTelegraphTimer = 0.65;
      this._spawnPopup(e.x, e.y - 24, 'VENOM LOCK!', '#a8ff33');
    }

    // 6. Start Bio-Devourer 5-wave x 10-bullet outward fan salvo
    if (e.devourerCooldown <= 0 && (e.devourerWavesLeft || 0) <= 0 && (e.venomTelegraphTimer || 0) <= 0) {
      e.devourerWavesLeft = 5;
      e.devourerWaveTimer = 0;
      e.devourerBaseAngle = Math.atan2(dy, dx);
      e.devourerCooldown = 6.2;
      this._spawnPopup(e.x, e.y - 24, 'DEVOURER!', '#eb8cff');
      this._carnifexFireDevourerWave(e);
    }
  }

  _updateEnemyBombs(dt) {
    const s = this.state;
    const p = s.player;
    const bombs = s.enemyBombs;
    if (!bombs || bombs.length === 0) return;

    const worldW = s.worldW || WORLD_W;
    const worldH = s.worldH || WORLD_H;

    for (let i = bombs.length - 1; i >= 0; i--) {
      const b = bombs[i];
      b.fuse -= dt;

      // Active tracking steering toward the player/Razorback!
      const dx = p.x - b.x;
      const dy = p.y - b.y;
      const dist = Math.hypot(dx, dy) || 1;
      const targetVx = (dx / dist) * b.speed;
      const targetVy = (dy / dist) * b.speed;
      const steer = Math.min(1, dt * 4.2);
      b.vx += (targetVx - b.vx) * steer;
      b.vy += (targetVy - b.vy) * steer;
      b.x = clamp(b.x + b.vx * dt, WALL_PAD + 5, worldW - WALL_PAD - 5);
      b.y = clamp(b.y + b.vy * dt, WALL_PAD + 5, worldH - WALL_PAD - 5);

      const directHit = Math.hypot(p.x - b.x, p.y - b.y) <= p.radius + 7;
      if (b.fuse <= 0 || directHit) {
        bombs.splice(i, 1);
        this.audio.explosion();
        this.renderer.stampIchor(b.x, b.y, '#21690d', '#a8ff33', 9);
        this._spawnExplosion(b.x, b.y, 0.34, 1.85);
        this._spawnParticles(b.x, b.y, '#a8ff33', 14, 105);
        this._spawnParticles(b.x, b.y, '#ff511c', 10, 90);
        this._spawnPopup(b.x, b.y - 12, 'BOOM!', '#a8ff33');
        s.shake = Math.max(s.shake, 4.2);

        if (Math.hypot(p.x - b.x, p.y - b.y) <= b.blastRadius + p.radius) {
          this._damagePlayer(b.damage, b.owner || null);
        }
      }
    }
  }

  _doomstalkerWideMelee(e) {
    const s = this.state;
    const p = s.player;
    const angle = Math.atan2(p.y - e.y, p.x - e.x);
    const range = 84;        // Quite large sweeping tripod-leg melee swing!
    const arcHalfAngle = 1.62; // ~186° huge sweeping arc

    e.meleeCooldown = 1.55;
    s.shake = Math.max(s.shake, 4.2);
    this.audio.doomstalkerSwing();
    s.slashes.push({
      x: e.x,
      y: e.y,
      angle,
      range,
      arcHalfAngle,
      isDoomstalkerSwing: true,
      dir: (Math.floor(s.time * 4) & 1) === 0 ? 1 : -1,
      life: 0.24,
      maxLife: 0.24,
    });
    this._spawnParticles(e.x + Math.cos(angle) * 28, e.y + Math.sin(angle) * 28, '#3df57d', 12, 95);
    this._spawnParticles(e.x + Math.cos(angle) * 28, e.y + Math.sin(angle) * 28, '#b8ffd2', 8, 82);

    const dx = p.x - e.x;
    const dy = p.y - e.y;
    const dist = Math.hypot(dx, dy);
    if (dist <= range + p.radius) {
      let diff = Math.atan2(dy, dx) - angle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      if (Math.abs(diff) <= arcHalfAngle) {
        this._damagePlayer(Math.round(52 * (e.damageScale || 1)), e);
        // Heavy metallic knockback pushes the Razorback back out to standoff range!
        const nx = dist > 0.01 ? dx / dist : Math.cos(angle);
        const ny = dist > 0.01 ? dy / dist : Math.sin(angle);
        p.x += nx * 18;
        p.y += ny * 18;
        this._constrainEntity(p);
      }
    }
  }

  _doomstalkerFireTeslaShot(e) {
    const p = this.state.player;
    const baseAngle = Math.atan2(p.y - e.y, p.x - e.x);
    const jitter = (Math.random() - 0.5) * 0.10;
    const ang = baseAngle + jitter;
    this._fireAcid(
      e.x + Math.cos(ang) * 16,
      e.y + Math.sin(ang) * 16,
      ang,
      255,
      Math.round(14 * (e.damageScale || 1)),
      'tesla',
      e
    );
    this.audio.teslaCannon();
    e.teslaShotsLeft -= 1;
    e.teslaShotTimer = 0.13; // Rapid quick-fire Tesla bursts!
  }

  _fireDoomstalkerWideLaser(e) {
    const s = this.state;
    const p = s.player;
    const baseAngle = e.doomLaserAngle || 0;
    const spreadOffsets = e.doomLaserSpread || [-0.44, -0.22, 0, 0.22, 0.44];
    const worldW = s.worldW || WORLD_W;
    const worldH = s.worldH || WORLD_H;
    const minX = WALL_PAD;
    const maxX = worldW - WALL_PAD;
    const minY = WALL_PAD;
    const maxY = worldH - WALL_PAD;

    let hitPlayer = false;
    for (const offset of spreadOffsets) {
      const ang = baseAngle + offset;
      const cos = Math.cos(ang);
      const sin = Math.sin(ang);
      const startX = e.x + cos * 16;
      const startY = e.y + sin * 16;

      let maxDist = Math.hypot(worldW, worldH);
      if (Math.abs(cos) > 0.0001) {
        const tx = (cos > 0 ? maxX - startX : minX - startX) / cos;
        if (tx > 0 && tx < maxDist) maxDist = tx;
      }
      if (Math.abs(sin) > 0.0001) {
        const ty = (sin > 0 ? maxY - startY : minY - startY) / sin;
        if (ty > 0 && ty < maxDist) maxDist = ty;
      }
      const endX = clamp(startX + cos * maxDist, minX, maxX);
      const endY = clamp(startY + sin * maxDist, minY, maxY);
      const segLen = Math.hypot(endX - startX, endY - startY) || 1;
      const ux = (endX - startX) / segLen;
      const uy = (endY - startY) / segLen;

      s.lasBeams.push({
        x1: startX,
        y1: startY,
        x2: endX,
        y2: endY,
        kind: 'doomsday',
        life: 0.46,
        maxLife: 0.46,
      });
      this.renderer.stampScorch(endX, endY, 7);
      this._spawnParticles(endX, endY, '#3df57d', 6, 75);

      if (!hitPlayer && p.dashTimer <= 0) {
        const dx = p.x - startX;
        const dy = p.y - startY;
        const proj = dx * ux + dy * uy;
        const perp = Math.abs(-dx * uy + dy * ux);
        if (proj >= -p.radius && proj <= segLen + p.radius && perp <= p.radius + 6) {
          hitPlayer = true;
        }
      }
    }

    this.audio.doomsdayLaser();
    s.shake = Math.max(s.shake, 5.2);
    if (hitPlayer) {
      this._damagePlayer(Math.round(42 * (e.damageScale || 1)), e);
      this._spawnParticles(p.x, p.y, '#3df57d', 12, 85);
      this._spawnParticles(p.x, p.y, '#b8ffd2', 6, 65);
    }

    e.doomLaserCooldown = 5.4;
  }

  _updateDoomstalkerBoss(e, dt, dx, dy, dist) {
    const s = this.state;
    e.meleeCooldown = Math.max(0, (e.meleeCooldown || 0) - dt);
    e.teslaCooldown = Math.max(0, (e.teslaCooldown || 0) - dt);
    e.doomLaserCooldown = Math.max(0, (e.doomLaserCooldown || 0) - dt);

    // 1. Active quick-fire mid-range Tesla Cannon burst
    if ((e.teslaShotsLeft || 0) > 0) {
      e.teslaShotTimer -= dt;
      if (e.teslaShotTimer <= 0) {
        this._doomstalkerFireTeslaShot(e);
      }
    }

    // 2. Active far-range wide-spread Doomsday Laser telegraph -> fire 5 fanning lasers!
    if ((e.doomLaserTelegraphTimer || 0) > 0) {
      e.doomLaserTelegraphTimer -= dt;
      if (e.doomLaserTelegraphTimer <= 0) {
        e.doomLaserTelegraphTimer = 0;
        this._fireDoomstalkerWideLaser(e);
      }
      e.x += e.vx * dt;
      e.y += e.vy * dt;
      e.vx *= Math.pow(0.02, dt);
      e.vy *= Math.pow(0.02, dt);
      this._constrainEntity(e);
      return;
    }

    // 3. Standoff / Into-View Movement:
    //    - If player moves away so Doomstalker is out of view (or past edge), walk into view, then STOP closing!
    //    - If player pushes too close (< 126px), backpedal & strafe to keep its preferred standoff distance!
    //    - In standoff sweet spot (in view, 126..168px), hold distance and strafe smoothly!
    const dirX = dx / dist;
    const dirY = dy / dist;
    const perpX = -dirY * (e.weaveSign || 1);
    const perpY = dirX * (e.weaveSign || 1);
    e.facingLeft = dx < 0;

    const outOfView = Math.abs(dx) > 148 || Math.abs(dy) > 82 || dist > 168;
    let moveX = 0;
    let moveY = 0;
    let speedMult = 1;

    if (outOfView) {
      // Walk steadily into view, steering cleanly around cover pylons, then stop advancing closer!
      const aheadBlocked = this._lineBlockedByObstacles(e.x, e.y, e.x + dirX * 28, e.y + dirY * 28);
      if (aheadBlocked) {
        moveX = dirX * 0.35 + perpX * 0.94;
        moveY = dirY * 0.35 + perpY * 0.94;
        const mLen = Math.hypot(moveX, moveY) || 1;
        moveX /= mLen;
        moveY /= mLen;
      } else {
        moveX = dirX;
        moveY = dirY;
      }
      speedMult = 1.15;
    } else if (dist < 126) {
      // Prefers to keep its distance: back away from the Razorback while strafing!
      const worldW = s.worldW || VEHICLE_W;
      const worldH = s.worldH || VEHICLE_H;
      const nearWall =
        e.x < WALL_PAD + 38 ||
        e.x > worldW - WALL_PAD - 38 ||
        e.y < WALL_PAD + 38 ||
        e.y > worldH - WALL_PAD - 38;
      moveX = nearWall ? (perpX * 0.9 - dirX * 0.35) : (-dirX * 0.88 + perpX * 0.35);
      moveY = nearWall ? (perpY * 0.9 - dirY * 0.35) : (-dirY * 0.88 + perpY * 0.35);
      const mLen = Math.hypot(moveX, moveY) || 1;
      moveX /= mLen;
      moveY /= mLen;
      speedMult = 0.92;
    } else {
      // Comfortably in view at preferred standoff range: hold distance, gently strafe!
      moveX = perpX * 0.45;
      moveY = perpY * 0.45;
      speedMult = 1.0;
    }

    e.x += (moveX * e.speed * speedMult + e.vx) * dt;
    e.y += (moveY * e.speed * speedMult + e.vy) * dt;
    e.vx *= Math.pow(0.02, dt);
    e.vy *= Math.pow(0.02, dt);
    this._constrainEntity(e);

    // 4. Quite Large Close-Range Melee Swings if player pushes into melee range!
    if (dist <= 82 && e.meleeCooldown <= 0) {
      this._doomstalkerWideMelee(e);
    }

    // 5. Mid-Range Quick-Fire Tesla Cannon (rapid 5-shot burst when in mid range!)
    if (dist <= 215 && e.teslaCooldown <= 0 && (e.teslaShotsLeft || 0) <= 0 && (e.doomLaserTelegraphTimer || 0) <= 0) {
      e.teslaShotsLeft = 5;
      e.teslaShotTimer = 0;
      e.teslaCooldown = 2.75;
      this._spawnPopup(e.x, e.y - 24, 'TESLA!', '#3df57d');
      this._doomstalkerFireTeslaShot(e);
    }

    // 6. Far-Range, Wide-Spread Doomsday Laser!
    if (dist >= 115 && e.doomLaserCooldown <= 0 && (e.doomLaserTelegraphTimer || 0) <= 0) {
      e.doomLaserAngle = Math.atan2(dy, dx);
      e.doomLaserTelegraphTimer = 0.72;
      this._spawnPopup(e.x, e.y - 24, 'DOOMSDAY LASER!', '#b8ffd2');
    }
  }

  _detonateEnemyExplosive(x, y, blastRadius = 46, damage = 38, owner = null) {
    const s = this.state;
    const p = s.player;
    this.audio.explosion();
    this.renderer.stampScorch(x, y, 10);
    this._spawnExplosion(x, y, 0.34, 1.85);
    this._spawnParticles(x, y, '#ffd447', 12, 105);
    this._spawnParticles(x, y, '#ff511c', 12, 92);
    this._spawnPopup(x, y - 12, 'BOOM!', '#ff511c');
    s.shake = Math.max(s.shake, 4.2);

    if (Math.hypot(p.x - x, p.y - y) <= blastRadius + p.radius) {
      this._damagePlayer(damage, owner);
    }

    for (const barrel of [...s.barrels]) {
      if (!s.barrels.includes(barrel)) continue;
      if (Math.hypot(barrel.x - x, barrel.y - y) <= blastRadius + barrel.radius) {
        this._detonateBarrel(barrel);
      }
    }
  }

  _daemonPrinceInfernalCannon(e) {
    const s = this.state;
    const p = s.player;
    const dx = p.x - e.x;
    const dy = p.y - e.y;
    const dist = Math.hypot(dx, dy) || 1;
    const baseAngle = Math.atan2(dy, dx);

    e.infernalCooldown = 3.2;
    this.audio.infernalCannon();
    s.shake = Math.max(s.shake, 3.4);
    this._spawnPopup(e.x, e.y - 24, 'INFERNAL CANNON!', '#ff511c');
    this._spawnParticles(e.x + Math.cos(baseAngle) * 18, e.y + Math.sin(baseAngle) * 18, '#ffd447', 10, 88);

    // Launches 3 explosive Infernal Cannon shells in a tight fiery spread that detonate on impact or target range!
    const speed = 205;
    const fuseLife = clamp((dist + 26) / speed, 0.55, 2.2);
    for (const offset of [-0.18, 0, 0.18]) {
      const ang = baseAngle + offset;
      s.bullets.push({
        x: e.x + Math.cos(ang) * 16,
        y: e.y + Math.sin(ang) * 16,
        vx: Math.cos(ang) * speed,
        vy: Math.sin(ang) * speed,
        damage: Math.round(38 * (e.damageScale || 1)),
        blastRadius: 46,
        isExplosive: true,
        kind: 'infernal_shell',
        owner: e,
        fromPlayer: false,
        life: fuseLife,
      });
    }
  }

  _daemonPrinceSwordStrike(e) {
    const s = this.state;
    const p = s.player;
    const angle = Math.atan2(p.y - e.y, p.x - e.x);
    const range = 86;          // Large sweeping Hellforged Warp Greatsword strike!
    const arcHalfAngle = 1.56; // ~179° huge molten sword arc

    e.comboPhase = 'wait_tail';
    e.comboTimer = 0.4;        // Exact 0.4 seconds after sword strike -> Tail Slash!
    s.shake = Math.max(s.shake, 4.4);
    this.audio.daemonSwordSlash();
    s.slashes.push({
      x: e.x,
      y: e.y,
      angle,
      range,
      arcHalfAngle,
      isDaemonSword: true,
      dir: 1,
      life: 0.24,
      maxLife: 0.24,
    });
    this._spawnParticles(e.x + Math.cos(angle) * 28, e.y + Math.sin(angle) * 28, '#ffd447', 10, 95);
    this._spawnParticles(e.x + Math.cos(angle) * 28, e.y + Math.sin(angle) * 28, '#ff475c', 10, 88);

    const dx = p.x - e.x;
    const dy = p.y - e.y;
    const dist = Math.hypot(dx, dy);
    if (dist <= range + p.radius) {
      let diff = Math.atan2(dy, dx) - angle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      if (Math.abs(diff) <= arcHalfAngle) {
        this._damagePlayer(Math.round(54 * (e.damageScale || 1)), e);
      }
    }
  }

  _daemonPrinceTailSlash(e) {
    const s = this.state;
    const p = s.player;
    const angle = Math.atan2(p.y - e.y, p.x - e.x);
    const range = 78;          // Wide whipping daemon tail follow-up!
    const arcHalfAngle = 2.35; // ~270° spinning tail lash!

    e.comboPhase = 'wait_sword';
    e.comboTimer = 0.5;        // Exact 0.5 seconds after tail slash -> Repeat Sword Strike while close!
    s.shake = Math.max(s.shake, 3.6);
    this.audio.daemonTailSlash();
    s.slashes.push({
      x: e.x,
      y: e.y,
      angle,
      range,
      arcHalfAngle,
      isDaemonTail: true,
      dir: -1,
      life: 0.20,
      maxLife: 0.20,
    });
    this._spawnParticles(e.x + Math.cos(angle) * 22, e.y + Math.sin(angle) * 22, '#ff475c', 10, 92);
    this._spawnParticles(e.x + Math.cos(angle) * 22, e.y + Math.sin(angle) * 22, '#f5c747', 6, 78);

    const dx = p.x - e.x;
    const dy = p.y - e.y;
    const dist = Math.hypot(dx, dy);
    if (dist <= range + p.radius) {
      let diff = Math.atan2(dy, dx) - angle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      if (Math.abs(diff) <= arcHalfAngle) {
        this._damagePlayer(Math.round(38 * (e.damageScale || 1)), e);
      }
    }
  }

  _updateDaemonPrinceBoss(e, dt, dx, dy, dist) {
    const s = this.state;
    const p = s.player;
    e.infernalCooldown = Math.max(0, (e.infernalCooldown || 0) - dt);
    e.daemonDashCooldown = Math.max(0, (e.daemonDashCooldown || 0) - dt);
    e.facingLeft = dx < 0;

    // 1. Warp Dash telegraph -> launch high-speed closing dash toward the player!
    if ((e.daemonDashTelegraph || 0) > 0) {
      e.daemonDashTelegraph -= dt;
      if (e.daemonDashTelegraph <= 0) {
        e.daemonDashTelegraph = 0;
        const dashSpd = 365;
        e.daemonDashVx = (dx / dist) * dashSpd;
        e.daemonDashVy = (dy / dist) * dashSpd;
        e.daemonDashTimer = 0.48;
        e.daemonDashCooldown = 4.6;
        e.daemonDashGhostTimer = 0;
        this.audio.daemonDash();
        this._spawnParticles(e.x, e.y, '#ff511c', 12, 90);
        this._spawnParticles(e.x, e.y, '#ffd447', 8, 72);
      }
      e.x += e.vx * dt;
      e.y += e.vy * dt;
      e.vx *= Math.pow(0.02, dt);
      e.vy *= Math.pow(0.02, dt);
      this._constrainEntity(e);
      return;
    }

    // 2. Active Warp Dash closing distance to the player -> immediately unleash Large Sword Strike on arrival!
    if ((e.daemonDashTimer || 0) > 0) {
      e.daemonDashTimer -= dt;
      e.x += e.daemonDashVx * dt;
      e.y += e.daemonDashVy * dt;
      this._constrainEntity(e);

      e.daemonDashGhostTimer = (e.daemonDashGhostTimer || 0) - dt;
      if (e.daemonDashGhostTimer <= 0) {
        e.daemonDashGhostTimer = 0.035;
        s.dashGhosts.push({
          x: e.x,
          y: e.y,
          enemyKind: 'daemon_prince',
          flip: e.facingLeft,
          alpha: 0.9,
        });
      }

      const curDist = Math.hypot(p.x - e.x, p.y - e.y);
      if (curDist <= 68 || e.daemonDashTimer <= 0) {
        e.daemonDashTimer = 0;
        if (curDist <= 96) {
          this._daemonPrinceSwordStrike(e);
        }
      }
      return;
    }

    // 3. Relentless pursuit movement (steers cleanly around cover bunkers)
    const dirX = dx / dist;
    const dirY = dy / dist;
    const perpX = -dirY * (e.weaveSign || 1);
    const perpY = dirX * (e.weaveSign || 1);
    const aheadBlocked = this._lineBlockedByObstacles(e.x, e.y, e.x + dirX * 28, e.y + dirY * 28);
    let moveX = dirX;
    let moveY = dirY;
    if (aheadBlocked && dist > 60) {
      moveX = dirX * 0.35 + perpX * 0.94;
      moveY = dirY * 0.35 + perpY * 0.94;
      const mLen = Math.hypot(moveX, moveY) || 1;
      moveX /= mLen;
      moveY /= mLen;
    }
    const moveScale = dist < 44 ? 0.25 : 1.0;
    e.x += (moveX * e.speed * moveScale + e.vx) * dt;
    e.y += (moveY * e.speed * moveScale + e.vy) * dt;
    e.vx *= Math.pow(0.02, dt);
    e.vy *= Math.pow(0.02, dt);
    this._constrainEntity(e);

    // 4. Close-Range Continuous Combo Loop:
    //    Large Sword Strike -> 0.4s -> Tail Slash -> 0.5s -> Repeat while close!
    const postDist = Math.hypot(p.x - e.x, p.y - e.y);
    if (e.comboPhase === 'wait_tail') {
      e.comboTimer -= dt;
      if (e.comboTimer <= 0) {
        this._daemonPrinceTailSlash(e);
      }
    } else if (e.comboPhase === 'wait_sword') {
      e.comboTimer -= dt;
      if (e.comboTimer <= 0) {
        if (postDist <= 92) {
          this._daemonPrinceSwordStrike(e);
        } else {
          e.comboPhase = 'idle';
          e.comboTimer = 0;
        }
      }
    } else if (postDist <= 86) {
      this._daemonPrinceSwordStrike(e);
    }

    // 5. Out of close range (not mid-combo): Dash to close in OR launch Infernal Cannon explosives!
    if (e.comboPhase === 'idle' && postDist > 90) {
      if (postDist >= 96 && e.daemonDashCooldown <= 0) {
        e.daemonDashTelegraph = 0.28;
        this._spawnPopup(e.x, e.y - 24, 'WARP DASH!', '#ffd447');
        this._spawnParticles(e.x, e.y, '#ff475c', 8, 72);
      } else if (e.infernalCooldown <= 0) {
        this._daemonPrinceInfernalCannon(e);
      }
    }
  }

  _revealDeathleaper(e) {
    const wasHidden = Boolean(e.isStealthed);
    e.revealTimer = 3.0; // Exact 3.0 seconds visibility after attacking or dashing!
    e.isStealthed = false;
    if (wasHidden) {
      this._spawnParticles(e.x, e.y, '#eb8cff', 10, 82);
      this._spawnParticles(e.x, e.y, '#ff475c', 8, 72);
    }
  }

  _deathleaperWideSlash(e) {
    const s = this.state;
    const p = s.player;
    const angle = Math.atan2(p.y - e.y, p.x - e.x);
    const range = 88;          // Wide sweeping mantis-scythe boss slash!
    const arcHalfAngle = 1.72; // ~197° ultra-wide slash arc!

    this._revealDeathleaper(e);
    e.meleeCooldown = 1.25;
    s.shake = Math.max(s.shake, 4.4);
    this.audio.deathleaperSlash();
    s.slashes.push({
      x: e.x,
      y: e.y,
      angle,
      range,
      arcHalfAngle,
      isDeathleaperSlash: true,
      dir: (Math.floor(s.time * 5) & 1) === 0 ? 1 : -1,
      life: 0.22,
      maxLife: 0.22,
    });
    this._spawnParticles(e.x + Math.cos(angle) * 28, e.y + Math.sin(angle) * 28, '#eb8cff', 12, 96);
    this._spawnParticles(e.x + Math.cos(angle) * 28, e.y + Math.sin(angle) * 28, '#ff475c', 10, 88);

    const dx = p.x - e.x;
    const dy = p.y - e.y;
    const dist = Math.hypot(dx, dy);
    if (dist <= range + p.radius) {
      let diff = Math.atan2(dy, dx) - angle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      if (Math.abs(diff) <= arcHalfAngle) {
        this._damagePlayer(Math.round(52 * (e.damageScale || 1)), e);
      }
    }
  }

  _updateDeathleaperBoss(e, dt, dx, dy, dist) {
    const s = this.state;
    const p = s.player;
    e.meleeCooldown = Math.max(0, (e.meleeCooldown || 0) - dt);
    e.deathDashCooldown = Math.max(0, (e.deathDashCooldown || 0) - dt);
    e.facingLeft = dx < 0;

    // Stays completely invisible for the entire battle EXCEPT for 3 seconds after attacking or dashing!
    if ((e.revealTimer || 0) > 0) {
      e.revealTimer = Math.max(0, e.revealTimer - dt);
      e.isStealthed = e.revealTimer <= 0;
      if (e.isStealthed) {
        this._spawnParticles(e.x, e.y, '#5e1f85', 6, 48);
      }
    } else {
      e.isStealthed = true;
    }

    // 1. Active Shadow Dash -> visible & leaves afterimages, chains into Wide Slash on arrival!
    if ((e.deathDashTimer || 0) > 0) {
      this._revealDeathleaper(e);
      e.deathDashTimer -= dt;
      e.x += e.deathDashVx * dt;
      e.y += e.deathDashVy * dt;
      this._constrainEntity(e);

      e.deathDashGhostTimer = (e.deathDashGhostTimer || 0) - dt;
      if (e.deathDashGhostTimer <= 0) {
        e.deathDashGhostTimer = 0.032;
        s.dashGhosts.push({
          x: e.x,
          y: e.y,
          enemyKind: 'deathleaper',
          flip: e.facingLeft,
          alpha: 0.85,
        });
      }

      const curDist = Math.hypot(p.x - e.x, p.y - e.y);
      if (curDist <= 68 || e.deathDashTimer <= 0) {
        e.deathDashTimer = 0;
        if (curDist <= 96 && e.meleeCooldown <= 0) {
          this._deathleaperWideSlash(e);
        }
      }
      return;
    }

    // 2. Quick predatory stalking movement with flanking weave & bunker avoidance
    const dirX = dx / dist;
    const dirY = dy / dist;
    const perpX = -dirY * (e.weaveSign || 1);
    const perpY = dirX * (e.weaveSign || 1);
    const strafe = dist > 55 ? Math.sin(s.time * 4.5 + e.animOffset) * 0.48 : 0;
    let moveX = dirX + perpX * strafe;
    let moveY = dirY + perpY * strafe;
    const aheadBlocked = this._lineBlockedByObstacles(e.x, e.y, e.x + dirX * 28, e.y + dirY * 28);
    if (aheadBlocked && dist > 55) {
      moveX = dirX * 0.35 + perpX * 0.94;
      moveY = dirY * 0.35 + perpY * 0.94;
    }
    const mLen = Math.hypot(moveX, moveY) || 1;
    const moveScale = dist < 42 ? 0.35 : 1.0;
    e.x += ((moveX / mLen) * e.speed * moveScale + e.vx) * dt;
    e.y += ((moveY / mLen) * e.speed * moveScale + e.vy) * dt;
    e.vx *= Math.pow(0.02, dt);
    e.vy *= Math.pow(0.02, dt);
    this._constrainEntity(e);

    const postDist = Math.hypot(p.x - e.x, p.y - e.y);

    // 3. Wide Slash when close (reveals for exact 3 seconds!)
    if (postDist <= 84 && e.meleeCooldown <= 0) {
      this._deathleaperWideSlash(e);
      return;
    }

    // 4. High-Speed Shadow Dash to close gap (reveals for exact 3 seconds!)
    if (postDist >= 78 && postDist <= 280 && e.deathDashCooldown <= 0) {
      const ddx = p.x - e.x;
      const ddy = p.y - e.y;
      const dLen = Math.hypot(ddx, ddy) || 1;
      const dashSpd = 385;
      e.deathDashVx = (ddx / dLen) * dashSpd;
      e.deathDashVy = (ddy / dLen) * dashSpd;
      e.deathDashTimer = 0.36;
      e.deathDashCooldown = 3.2;
      e.deathDashGhostTimer = 0;
      this._revealDeathleaper(e);
      this.audio.deathleaperDash();
      this._spawnPopup(e.x, e.y - 22, 'DEATHLEAPER!', '#eb8cff');
      return;
    }

    // 5. Contact strike also reveals for 3 seconds!
    if (postDist <= e.radius + p.radius + 2.5) {
      this._revealDeathleaper(e);
      this._damagePlayer(e.contactDamage, e);
    }
  }

  _updateEnemies(dt) {
    const s = this.state;
    const p = s.player;

    for (let i = 0; i < s.enemies.length; i++) {
      const e = s.enemies[i];
      e.hitFlash = Math.max(0, e.hitFlash - dt);

      // Judiciar Tempormortis parry stun freezes enemy movement & attacks for 0.3s!
      if ((e.stunTimer || 0) > 0) {
        e.stunTimer = Math.max(0, e.stunTimer - dt);
        e.x += e.vx * dt;
        e.y += e.vy * dt;
        e.vx *= Math.pow(0.02, dt);
        e.vy *= Math.pow(0.02, dt);
        this._constrainEntity(e);
        continue;
      }

      let dx = p.x - e.x;
      let dy = p.y - e.y;
      let dist = Math.hypot(dx, dy) || 1;

      if (e.kind === 'carnifex') {
        this._updateCarnifexBoss(e, dt, dx, dy, dist);
        continue;
      }
      if (e.kind === 'deathleaper') {
        this._updateDeathleaperBoss(e, dt, dx, dy, dist);
        continue;
      }
      if (e.kind === 'doomstalker') {
        this._updateDoomstalkerBoss(e, dt, dx, dy, dist);
        continue;
      }
      if (e.kind === 'daemon_prince') {
        this._updateDaemonPrinceBoss(e, dt, dx, dy, dist);
        continue;
      }

      // Von Ryan's Leaper: spawns completely invisible until it attacks or dashes (mantis pounce)!
      if (e.kind === 'von_ryans_leaper') {
        e.leapCooldown = Math.max(0, (e.leapCooldown || 0) - dt);
        e.facingLeft = dx < 0;

        if ((e.leapWindup || 0) > 0) {
          e.leapWindup -= dt;
          if (e.leapWindup <= 0) {
            e.leapWindup = 0;
            if (e.isStealthed) {
              e.isStealthed = false;
              this._spawnPopup(e.x, e.y - 14, 'AMBUSH!', '#eb8cff');
            }
            const pounceSpd = Math.min(285, 235 * (e.speed / 84));
            e.leapVx = (dx / dist) * pounceSpd;
            e.leapVy = (dy / dist) * pounceSpd;
            e.leapTimer = 0.24;
            e.leapCooldown = 3.2;
            e.leapGhostTimer = 0;
            this.audio.leaperPounce();
            this._spawnParticles(e.x, e.y, '#eb8cff', 8, 76);
          }
          e.x += e.vx * dt;
          e.y += e.vy * dt;
          e.vx *= Math.pow(0.02, dt);
          e.vy *= Math.pow(0.02, dt);
          this._constrainEntity(e);
          continue;
        }

        if ((e.leapTimer || 0) > 0) {
          e.isStealthed = false;
          e.leapTimer -= dt;
          e.x += e.leapVx * dt;
          e.y += e.leapVy * dt;
          this._constrainEntity(e);
          e.leapGhostTimer = (e.leapGhostTimer || 0) - dt;
          if (e.leapGhostTimer <= 0) {
            e.leapGhostTimer = 0.04;
            s.dashGhosts.push({
              x: e.x,
              y: e.y,
              enemyKind: 'von_ryans_leaper',
              flip: e.facingLeft,
              alpha: 0.72,
            });
          }
          if (Math.hypot(p.x - e.x, p.y - e.y) <= e.radius + p.radius + 3) {
            e.leapTimer = 0;
            this._damagePlayer(e.contactDamage, e);
          }
          continue;
        }

        if (dist >= 58 && dist <= 135 && e.leapCooldown <= 0 && !this._lineBlockedByObstacles(e.x, e.y, p.x, p.y)) {
          e.leapWindup = 0.22;
          if (!e.isStealthed) {
            this._spawnParticles(e.x, e.y, '#ff475c', 4, 52);
          }
          continue;
        }
      }

      // Nearby summoned Reivers can draw local Tyranid aggro
      for (let ai = 0; ai < s.allies.length; ai++) {
        const ally = s.allies[ai];
        const adx = ally.x - e.x;
        const ady = ally.y - e.y;
        const adist = Math.hypot(adx, ady) || 1;
        if (adist < 92 && adist < dist * 0.85) {
          dx = adx;
          dy = ady;
          dist = adist;
        }
      }

      let dirX = dx / dist;
      let dirY = dy / dist;
      e.facingLeft = dx < 0;

      let moveScale = 1;
      if (e.kind === 'termagant') {
        if (dist < 76) moveScale = -0.55;
        else if (dist < 118) moveScale = 0.15;
      } else if (e.kind === 'barbgaunt') {
        // Slow lumbering bio-artillery plants itself at medium-long range to fire heavy bio-barbs
        if (dist < 110) moveScale = 0;
        else if (dist < 155) moveScale = 0.3;
      } else if (e.kind === 'necron_warrior') {
        // Implacable slow Necron silver tide march
        if (dist < 92) moveScale = 0.25;
        else moveScale = 0.85;
      } else if (e.kind === 'immortal' || e.kind === 'chaos_marine') {
        if (dist < 104) moveScale = 0.25;
        else moveScale = 0.82;
      } else if (
        (e.kind === 'genestealer' || e.kind === 'von_ryans_leaper' || e.kind === 'flayed_one' || e.kind === 'skorpekh_destroyer' || e.kind === 'bloodletter' || e.kind === 'flesh_hound' || e.kind === 'berzerker') &&
        dist > 34
      ) {
        // Agile Space Hulk / Khorne Daemon flanking weave!
        const strafe = Math.sin(s.time * 5.5 + e.animOffset) * 0.55 * e.weaveSign;
        const px = -dirY * strafe;
        const py = dirX * strafe;
        const nLen = Math.hypot(dirX + px, dirY + py) || 1;
        dirX = (dirX + px) / nLen;
        dirY = (dirY + py) / nLen;
      }

      // Soft swarm separation
      let sepX = 0;
      let sepY = 0;
      for (let j = 0; j < s.enemies.length; j++) {
        if (i === j) continue;
        const other = s.enemies[j];
        const sx = e.x - other.x;
        const sy = e.y - other.y;
        const minD = e.radius + other.radius + 2;
        const dSq = sx * sx + sy * sy;
        if (dSq > 0.01 && dSq < minD * minD) {
          const d = Math.sqrt(dSq);
          sepX += (sx / d) * (minD - d) * 3.8;
          sepY += (sy / d) * (minD - d) * 3.8;
        }
      }

      e.x += (dirX * e.speed * moveScale + sepX + e.vx) * dt;
      e.y += (dirY * e.speed * moveScale + sepY + e.vy) * dt;
      e.vx *= Math.pow(0.02, dt);
      e.vy *= Math.pow(0.02, dt);

      this._constrainEntity(e);

      // Ranged bio-attacks, Necron Gauss weaponry & Chaos Bolters / Khorne Warpfire
      if (
        e.kind === 'termagant' ||
        e.kind === 'warrior' ||
        e.kind === 'barbgaunt' ||
        e.kind === 'necron_warrior' ||
        e.kind === 'immortal' ||
        e.kind === 'cryptek' ||
        e.kind === 'chaos_marine' ||
        e.kind === 'bloodthirster'
      ) {
        e.shootCooldown -= dt;
        const fireRange = e.kind === 'barbgaunt'
          ? 260
          : (e.kind === 'immortal' || e.kind === 'cryptek' || e.kind === 'chaos_marine' || e.kind === 'bloodthirster')
            ? 245
            : 215;
        if (e.shootCooldown <= 0 && dist < fireRange) {
          const baseAngle = Math.atan2(dy, dx);
          if (e.kind === 'termagant') {
            this._fireAcid(e.x, e.y, baseAngle, 132, e.rangedDamage || 13, 'acid', e);
            e.shootCooldown = 1.85 + Math.random() * 0.6;
            this.audio.acidSpit();
          } else if (e.kind === 'barbgaunt') {
            this._fireAcid(e.x, e.y, baseAngle, 116, e.rangedDamage || 36, 'barb', e);
            e.shootCooldown = 2.9 + Math.random() * 0.6;
            this.audio.barbShot();
          } else if (e.kind === 'necron_warrior') {
            this._fireAcid(e.x, e.y, baseAngle, 185, e.rangedDamage || 16, 'gauss', e);
            e.shootCooldown = 1.75 + Math.random() * 0.55;
            this.audio.gaussFire();
          } else if (e.kind === 'immortal') {
            // Twin-barrel Gauss Blaster burst!
            this._fireAcid(e.x, e.y, baseAngle - 0.08, 195, e.rangedDamage || 20, 'gauss', e);
            this._fireAcid(e.x, e.y, baseAngle + 0.08, 195, e.rangedDamage || 20, 'gauss', e);
            e.shootCooldown = 2.05 + Math.random() * 0.55;
            this.audio.gaussHeavy();
          } else if (e.kind === 'cryptek') {
            // Triple Necron Cryptek Eldritch / Gauss Orb salvo!
            const oDmg = e.rangedDamage || 24;
            this._fireAcid(e.x, e.y, baseAngle - 0.22, 145, oDmg, 'gauss_orb', e);
            this._fireAcid(e.x, e.y, baseAngle, 150, oDmg, 'gauss_orb', e);
            this._fireAcid(e.x, e.y, baseAngle + 0.22, 145, oDmg, 'gauss_orb', e);
            e.shootCooldown = 2.35 + Math.random() * 0.55;
            this.audio.gaussHeavy();
          } else if (e.kind === 'chaos_marine') {
            // Heavy twin Heretic Bolter burst!
            const cDmg = e.rangedDamage || 22;
            this._fireAcid(e.x, e.y, baseAngle - 0.06, 195, cDmg, 'chaos_bolt', e);
            this._fireAcid(e.x, e.y, baseAngle + 0.06, 195, cDmg, 'chaos_bolt', e);
            e.shootCooldown = 1.85 + Math.random() * 0.5;
            this.audio.chaosBolter();
          } else if (e.kind === 'bloodthirster') {
            // Triple Khorne Bloodthirster Warpfire Orb blast!
            const bDmg = e.rangedDamage || 32;
            this._fireAcid(e.x, e.y, baseAngle - 0.24, 140, bDmg, 'warpfire', e);
            this._fireAcid(e.x, e.y, baseAngle, 148, bDmg, 'warpfire', e);
            this._fireAcid(e.x, e.y, baseAngle + 0.24, 140, bDmg, 'warpfire', e);
            e.shootCooldown = 2.4 + Math.random() * 0.55;
            this.audio.warpfire();
          } else {
            const wDmg = e.rangedDamage || 16;
            this._fireAcid(e.x, e.y, baseAngle - 0.16, 148, wDmg, 'acid', e);
            this._fireAcid(e.x, e.y, baseAngle, 152, wDmg, 'acid', e);
            this._fireAcid(e.x, e.y, baseAngle + 0.16, 148, wDmg, 'acid', e);
            e.shootCooldown = 2.35 + Math.random() * 0.6;
            this.audio.acidSpit();
          }
        }
      }

      // Skorpekh Destroyer: fast, heavy-hitting Hyperphase Thresher melee-only cleave!
      if (e.kind === 'skorpekh_destroyer') {
        e.meleeCooldown = Math.max(0, (e.meleeCooldown || 0) - dt);
        const pDist = Math.hypot(p.x - e.x, p.y - e.y);
        if (pDist <= 40 && e.meleeCooldown <= 0) {
          const swingAngle = Math.atan2(p.y - e.y, p.x - e.x);
          e.meleeCooldown = 1.05;
          this.audio.skorpekhSlash();
          s.slashes.push({
            x: e.x,
            y: e.y,
            angle: swingAngle,
            range: 42,
            arcHalfAngle: 1.35,
            isSkorpekhSlash: true,
            dir: (Math.floor(s.time * 6) & 1) === 0 ? 1 : -1,
            life: 0.16,
            maxLife: 0.16,
          });
          this._spawnParticles(e.x + Math.cos(swingAngle) * 16, e.y + Math.sin(swingAngle) * 16, '#3df57d', 7, 78);
          this._damagePlayer(e.contactDamage, e);
        }
      }

      // Melee strike when right at personal contact distance
      if (Math.hypot(p.x - e.x, p.y - e.y) <= e.radius + p.radius + 2.5) {
        if (e.isStealthed) {
          e.isStealthed = false;
          this._spawnParticles(e.x, e.y, '#eb8cff', 8, 72);
          this._spawnPopup(e.x, e.y - 14, 'AMBUSH!', '#eb8cff');
        }
        const hitLanded = this._damagePlayer(e.contactDamage, e);
        if (hitLanded) {
          const pushDist = Math.hypot(e.x - p.x, e.y - p.y) || 1;
          e.vx += ((e.x - p.x) / pushDist) * 85;
          e.vy += ((e.y - p.y) / pushDist) * 85;
        }
      }
    }
  }

  _updateAllies(dt) {
    const s = this.state;
    const p = s.player;

    if (s.allies.length === 0) {
      if (p.summonCooldown > 0) {
        p.summonCooldown = Math.max(0, p.summonCooldown - dt);
      }
      return;
    }

    for (let i = s.allies.length - 1; i >= 0; i--) {
      const a = s.allies[i];
      a.life -= dt;
      a.fireCooldown = Math.max(0, a.fireCooldown - dt);
      a.meleeCooldown = Math.max(0, a.meleeCooldown - dt);
      a.muzzleTimer = Math.max(0, a.muzzleTimer - dt);
      a.hitFlash = Math.max(0, a.hitFlash - dt);
      a.invulnTimer = Math.max(0, a.invulnTimer - dt);

      if (a.life <= 0 || a.hp <= 0) {
        const fallen = a.hp <= 0;
        const isTac = a.kind === 'tacticus';
        this._spawnParticles(a.x, a.y, fallen ? '#ff475c' : (isTac ? '#ffd447' : '#8cc4ff'), 10, 62);
        if (fallen) {
          this._spawnPopup(a.x, a.y - 12, isTac ? 'TACTICUS DOWN' : 'REIVER DOWN', '#ff475c');
        }
        s.allies.splice(i, 1);
        if (s.allies.length === 0) {
          p.summonCooldown = p.summonCooldownMax;
          if (!fallen) {
            this._spawnPopup(
              p.x,
              p.y - 16,
              isTac ? 'TACTICUS EXTRACTED' : 'REIVERS EXTRACTED',
              isTac ? '#ffd447' : '#8cc4ff'
            );
          }
        }
        continue;
      }

      // Pick nearest Tyranid (2nd Reiver prefers 2nd-closest if close, so the squad fans out!)
      let firstIdx = -1;
      let firstDist = Infinity;
      let secondIdx = -1;
      let secondDist = Infinity;
      for (let j = 0; j < s.enemies.length; j++) {
        const e = s.enemies[j];
        const d = Math.hypot(e.x - a.x, e.y - a.y);
        if (d < firstDist) {
          secondIdx = firstIdx;
          secondDist = firstDist;
          firstIdx = j;
          firstDist = d;
        } else if (d < secondDist) {
          secondIdx = j;
          secondDist = d;
        }
      }

      let targetIdx = firstIdx;
      if (a.slotOffset > 0 && secondIdx >= 0 && secondDist <= firstDist + 52) {
        targetIdx = secondIdx;
      }

      let moveX = 0;
      let moveY = 0;
      if (targetIdx >= 0) {
        const target = s.enemies[targetIdx];
        const dx = target.x - a.x;
        const dy = target.y - a.y;
        const dist = Math.hypot(dx, dy) || 1;
        a.aimAngle = Math.atan2(dy, dx);

        if (dist > 44) {
          moveX = dx / dist;
          moveY = dy / dist;
        } else if (dist < 22) {
          moveX = (-dy / dist) * 0.6 * a.slotOffset;
          moveY = (dx / dist) * 0.6 * a.slotOffset;
        } else {
          moveX = (dx / dist) * 0.25 + (-dy / dist) * 0.35 * a.slotOffset;
          moveY = (dy / dist) * 0.25 + (dx / dist) * 0.35 * a.slotOffset;
        }

        const blocked = this._lineBlockedByObstacles(a.x, a.y, target.x, target.y);

        // Close-quarters melee cleave (Reiver Combat Knife / Tacticus Chainsword bash)!
        if (dist <= 30 + target.radius && a.meleeCooldown <= 0 && !blocked) {
          a.meleeCooldown = 0.45;
          this._applyDamageToEnemy(target, a.meleeDamage || 32, { antiArmor: false });
          target.hitFlash = 0.09;
          const kbScale = (target.kind === 'warrior' || target.kind === 'cryptek') ? 0.45 : 1;
          target.vx += (dx / dist) * 110 * kbScale;
          target.vy += (dy / dist) * 110 * kbScale;
          s.slashes.push({
            x: a.x,
            y: a.y,
            angle: a.aimAngle,
            range: 30,
            arcHalfAngle: 1.0,
            isDual: a.kind === 'tacticus',
            dir: a.slotOffset,
            life: 0.13,
            maxLife: 0.13,
          });
          this._spawnParticles(target.x, target.y, a.kind === 'tacticus' ? '#ffd447' : '#8cc4ff', 5, 65);
          this.audio.knifeSlash(false);
          if (target.hp <= 0) {
            this._killEnemy(targetIdx);
          } else {
            this.audio.xenosHit();
          }
        } else if (dist <= (a.fireRange || 185) && a.fireCooldown <= 0 && !blocked) {
          // Mid-range Reiver Bolt Carbine / Tacticus Bolt Rifle burst!
          a.fireCooldown = a.boltCooldown || 0.36;
          a.muzzleTimer = 0.055;
          const spread = (Math.random() - 0.5) * 0.05;
          const shotAngle = a.aimAngle + spread;
          s.bullets.push({
            x: a.x + Math.cos(shotAngle) * 10,
            y: a.y + Math.sin(shotAngle) * 10,
            vx: Math.cos(shotAngle) * 295,
            vy: Math.sin(shotAngle) * 295,
            damage: a.boltDamage || 20,
            knockback: a.kind === 'tacticus' ? 60 : 50,
            pierce: 1,
            hitIds: new Set(),
            kind: 'bolt',
            fromPlayer: true,
            life: 1.2,
            maxLife: 1.2,
          });
          this.audio.bolter();
        }
      } else {
        // Escort Lieutenant in flanking formation between waves
        const goalX = p.x + a.slotOffset * 22;
        const goalY = p.y + 8;
        const dx = goalX - a.x;
        const dy = goalY - a.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 6) {
          moveX = dx / dist;
          moveY = dy / dist;
          a.aimAngle = Math.atan2(dy, dx);
        } else {
          a.aimAngle = p.aimAngle;
        }
      }

      // Soft separation from Lieutenant & sibling Reiver
      let sepX = 0;
      let sepY = 0;
      const pdx = a.x - p.x;
      const pdy = a.y - p.y;
      const pDist = Math.hypot(pdx, pdy);
      if (pDist > 0.01 && pDist < 17) {
        sepX += (pdx / pDist) * (17 - pDist) * 4;
        sepY += (pdy / pDist) * (17 - pDist) * 4;
      }
      for (let oi = 0; oi < s.allies.length; oi++) {
        if (oi === i) continue;
        const other = s.allies[oi];
        const odx = a.x - other.x;
        const ody = a.y - other.y;
        const oDist = Math.hypot(odx, ody);
        if (oDist > 0.01 && oDist < 18) {
          sepX += (odx / oDist) * (18 - oDist) * 4.5;
          sepY += (ody / oDist) * (18 - oDist) * 4.5;
        }
      }

      a.moving = Math.hypot(moveX, moveY) > 0.1;
      a.x += (moveX * a.speed + sepX + a.vx) * dt;
      a.y += (moveY * a.speed + sepY + a.vy) * dt;
      a.vx *= Math.pow(0.02, dt);
      a.vy *= Math.pow(0.02, dt);
      this._constrainEntity(a);

      const octant = ((Math.round(a.aimAngle / (Math.PI / 4)) % 8) + 8) % 8;
      a.facing = octant === 6 ? 'up' : octant === 2 ? 'down' : 'side';
      a.flip = octant === 3 || octant === 4 || octant === 5;

      // Enemy contact damage against allied Marine (Reiver -25% / Tacticus -30%)
      if (a.invulnTimer <= 0) {
        for (let ei = 0; ei < s.enemies.length; ei++) {
          const e = s.enemies[ei];
          const cd = Math.hypot(a.x - e.x, a.y - e.y);
          if (cd <= a.radius + e.radius + 2.5) {
            if (e.isStealthed) {
              e.isStealthed = false;
              this._spawnParticles(e.x, e.y, '#eb8cff', 8, 72);
              this._spawnPopup(e.x, e.y - 14, 'AMBUSH!', '#eb8cff');
            }
            const dmg = Math.max(1, Math.round(e.contactDamage * (a.armourScale || 0.75)));
            a.hp = Math.max(0, a.hp - dmg);
            a.hitFlash = 0.12;
            a.invulnTimer = 0.55;
            this._spawnParticles(a.x, a.y, a.kind === 'tacticus' ? '#ffd447' : '#8cc4ff', 5, 55);
            const pushD = cd || 1;
            e.vx += ((e.x - a.x) / pushD) * 70;
            e.vy += ((e.y - a.y) / pushD) * 70;
            break;
          }
        }
      }
    }
  }

  _resolveActorCollisions() {
    const s = this.state;
    const p = s.player;
    const enemies = s.enemies;
    const allies = s.allies;

    // Two solver passes prevent crowded swarms from ever pushing an enemy inside the player or allies
    for (let pass = 0; pass < 2; pass++) {
      // 1. Solid enemy-vs-enemy separation
      for (let i = 0; i < enemies.length; i++) {
        const a = enemies[i];
        for (let j = i + 1; j < enemies.length; j++) {
          const b = enemies[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const minD = a.radius + b.radius;
          const dSq = dx * dx + dy * dy;
          if (dSq < minD * minD) {
            const d = Math.sqrt(dSq);
            const nx = d > 0.001 ? dx / d : Math.cos(a.animOffset);
            const ny = d > 0.001 ? dy / d : Math.sin(a.animOffset);
            const halfPush = (minD - d) * 0.5;
            a.x -= nx * halfPush;
            a.y -= ny * halfPush;
            b.x += nx * halfPush;
            b.y += ny * halfPush;
            this._constrainEntity(a);
            this._constrainEntity(b);
          }
        }
      }

      // 2. Solid enemy-vs-allied-Reiver separation
      for (let ai = 0; ai < allies.length; ai++) {
        const ally = allies[ai];
        for (let i = 0; i < enemies.length; i++) {
          const e = enemies[i];
          const minD = e.radius + ally.radius + 1.5;
          const dx = e.x - ally.x;
          const dy = e.y - ally.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < minD * minD) {
            const d = Math.sqrt(dSq);
            const nx = d > 0.001 ? dx / d : Math.cos(e.animOffset);
            const ny = d > 0.001 ? dy / d : Math.sin(e.animOffset);
            const overlap = minD - d;
            e.x += nx * overlap * 0.7;
            e.y += ny * overlap * 0.7;
            ally.x -= nx * overlap * 0.3;
            ally.y -= ny * overlap * 0.3;
            this._constrainEntity(e);
            this._constrainEntity(ally);
          }
        }
      }

      // 3. Solid enemy-vs-player non-overlap (dash allows brief tactical slip-through)
      if (p.dashTimer <= 0) {
        for (let i = 0; i < enemies.length; i++) {
          const e = enemies[i];
          const minD = e.radius + p.radius + 2;
          let dx = e.x - p.x;
          let dy = e.y - p.y;
          let dSq = dx * dx + dy * dy;
          if (dSq < minD * minD) {
            let d = Math.sqrt(dSq);
            const nx = d > 0.001 ? dx / d : Math.cos(e.animOffset);
            const ny = d > 0.001 ? dy / d : Math.sin(e.animOffset);
            const overlap = minD - d;

            // Push enemy cleanly outside player space first
            e.x += nx * overlap;
            e.y += ny * overlap;
            this._constrainEntity(e);

            // If enemy was pinned against a wall/crate, push player out of remaining overlap
            dx = e.x - p.x;
            dy = e.y - p.y;
            d = Math.hypot(dx, dy);
            if (d < minD) {
              const rem = minD - d;
              const rnx = d > 0.001 ? dx / d : nx;
              const rny = d > 0.001 ? dy / d : ny;
              p.x -= rnx * rem;
              p.y -= rny * rem;
              this._constrainEntity(p);
            }
          }
        }
      }
    }
  }

  _fireAcid(x, y, angle, speed, damage, kind = 'acid', owner = null) {
    this.state.bullets.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      damage,
      kind,
      owner,
      fromPlayer: false,
      life: (kind === 'barb' || kind === 'gauss_orb' || kind === 'warpfire') ? 2.9 : 2.3,
    });
  }

  _updateBullets(dt) {
    const s = this.state;
    const p = s.player;

    for (let i = s.bullets.length - 1; i >= 0; i--) {
      const b = s.bullets[i];
      if (b.kind === 'flame') {
        b.vx *= Math.pow(0.18, dt);
        b.vy *= Math.pow(0.18, dt);
      }
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.life -= dt;

      if (
        b.life <= 0 ||
        b.x < WALL_PAD ||
        b.x > (s.worldW || WORLD_W) - WALL_PAD ||
        b.y < WALL_PAD ||
        b.y > (s.worldH || WORLD_H) - WALL_PAD
      ) {
        if (b.isExplosive) {
          const ex = clamp(b.x, WALL_PAD + 4, (s.worldW || WORLD_W) - WALL_PAD - 4);
          const ey = clamp(b.y, WALL_PAD + 4, (s.worldH || WORLD_H) - WALL_PAD - 4);
          s.bullets.splice(i, 1);
          this._detonateEnemyExplosive(ex, ey, b.blastRadius || 46, b.damage || 38, b.owner || null);
          continue;
        }
        if (b.kind !== 'flame') {
          const isHeavyEnemy = b.kind === 'barb' || b.kind === 'gauss_orb' || b.kind === 'warpfire';
          const wallColor = b.fromPlayer
            ? '#ffd447'
            : b.kind === 'devourer'
              ? '#eb8cff'
              : (b.kind === 'barb' || b.kind === 'chaos_bolt' || b.kind === 'warpfire')
                ? '#ff511c'
                : (b.kind === 'gauss' || b.kind === 'gauss_orb' || b.kind === 'tesla')
                  ? '#3df57d'
                  : '#a8ff33';
          this._spawnParticles(b.x, b.y, wallColor, isHeavyEnemy ? 7 : 4, isHeavyEnemy ? 68 : 48);
        }
        s.bullets.splice(i, 1);
        continue;
      }

      let hitWall = false;
      for (const obs of this.obstacles) {
        if (circleIntersectsRect(b.x, b.y, (b.kind === 'barb' || b.kind === 'gauss_orb' || b.kind === 'warpfire' || b.kind === 'infernal_shell') ? 2.6 : 1.8, obs)) {
          hitWall = true;
          break;
        }
      }
      if (hitWall) {
        if (b.isExplosive) {
          const ex = b.x;
          const ey = b.y;
          s.bullets.splice(i, 1);
          this._detonateEnemyExplosive(ex, ey, b.blastRadius || 46, b.damage || 38, b.owner || null);
          continue;
        }
        if (b.kind === 'flame') {
          if (Math.random() < 0.35) this._spawnParticles(b.x, b.y, '#ff511c', 2, 28);
        } else {
          const isHeavyEnemy = b.kind === 'barb' || b.kind === 'gauss_orb' || b.kind === 'warpfire';
          const hitColor = b.fromPlayer
            ? '#ffd447'
            : b.kind === 'devourer'
              ? '#eb8cff'
              : (b.kind === 'barb' || b.kind === 'chaos_bolt' || b.kind === 'warpfire')
                ? '#ff511c'
                : (b.kind === 'gauss' || b.kind === 'gauss_orb' || b.kind === 'tesla')
                  ? '#3df57d'
                  : '#a8ff33';
          this._spawnParticles(b.x, b.y, hitColor, isHeavyEnemy ? 8 : 5, isHeavyEnemy ? 72 : 55);
          this._spawnExplosion(b.x, b.y, isHeavyEnemy ? 0.24 : 0.16, isHeavyEnemy ? 1.05 : 0.65);
        }
        s.bullets.splice(i, 1);
        continue;
      }

      // Check explosive Promethium barrels!
      if (b.fromPlayer) {
        let hitBarrel = false;
        for (let bi = s.barrels.length - 1; bi >= 0; bi--) {
          const barrel = s.barrels[bi];
          if (Math.hypot(b.x - barrel.x, b.y - barrel.y) <= barrel.radius + 2.5) {
            barrel.hp -= b.damage;
            barrel.hitFlash = 0.08;
            this._spawnParticles(b.x, b.y, '#ff511c', 5, 65);
            hitBarrel = true;
            if (barrel.hp <= 0) {
              this._detonateBarrel(bi);
            } else {
              this.audio.xenosHit();
            }
            break;
          }
        }
        if (hitBarrel) {
          s.bullets.splice(i, 1);
          continue;
        }

        // Player shots vs Tyranids (supports Sniper multi-pierce & Flamer cone!)
        let removeBullet = false;
        const hitPad = b.kind === 'flame' ? 5.5 : 3;
        for (let j = s.enemies.length - 1; j >= 0; j--) {
          const e = s.enemies[j];
          if (b.hitIds.has(e.id)) continue;
          if (Math.hypot(b.x - e.x, b.y - e.y) <= e.radius + hitPad) {
            b.hitIds.add(e.id);
            const isCrit = b.kind === 'sniper' && (
              e.kind === 'carnifex' ||
              e.kind === 'deathleaper' ||
              e.kind === 'doomstalker' ||
              e.kind === 'daemon_prince' ||
              e.kind === 'von_ryans_leaper' ||
              e.kind === 'warrior' ||
              e.kind === 'barbgaunt' ||
              e.kind === 'immortal' ||
              e.kind === 'skorpekh_destroyer' ||
              e.kind === 'cryptek' ||
              e.kind === 'chaos_marine' ||
              e.kind === 'berzerker' ||
              e.kind === 'bloodthirster'
            );
            const dmg = isCrit ? Math.round(b.damage * 1.35) : b.damage;
            this._applyDamageToEnemy(e, dmg, { isTorrent: b.kind === 'flame', antiArmor: b.kind === 'sniper' });
            e.hitFlash = 0.08;

            const len = Math.hypot(b.vx, b.vy) || 1;
            const kbScale = (e.kind === 'carnifex' || e.kind === 'deathleaper' || e.kind === 'doomstalker' || e.kind === 'daemon_prince')
              ? 0.18
              : (e.kind === 'warrior' || e.kind === 'cryptek' || e.kind === 'bloodthirster')
                ? 0.30
                : (e.kind === 'barbgaunt' || e.kind === 'immortal' || e.kind === 'skorpekh_destroyer' || e.kind === 'chaos_marine' || e.kind === 'berzerker')
                  ? 0.50
                  : 1;
            e.vx += (b.vx / len) * (b.knockback || 60) * kbScale;
            e.vy += (b.vy / len) * (b.knockback || 60) * kbScale;

            const isNecronEnemy =
              e.kind === 'scarab' ||
              e.kind === 'necron_warrior' ||
              e.kind === 'flayed_one' ||
              e.kind === 'immortal' ||
              e.kind === 'skorpekh_destroyer' ||
              e.kind === 'cryptek' ||
              e.kind === 'doomstalker';
            const isChaosEnemy =
              e.kind === 'bloodletter' ||
              e.kind === 'flesh_hound' ||
              e.kind === 'chaos_marine' ||
              e.kind === 'berzerker' ||
              e.kind === 'bloodthirster' ||
              e.kind === 'daemon_prince';
            const sparkColor = b.kind === 'flame'
              ? '#ff8a24'
              : isNecronEnemy
                ? '#3df57d'
                : isChaosEnemy
                  ? '#ff475c'
                  : e.kind === 'genestealer'
                    ? '#6284f0'
                    : e.kind === 'von_ryans_leaper'
                      ? '#ff475c'
                      : e.kind === 'barbgaunt'
                      ? '#ff511c'
                      : '#eb8cff';
            this._spawnParticles(b.x, b.y, sparkColor, b.kind === 'flame' ? 2 : 5, b.kind === 'flame' ? 35 : 65);
            if (isCrit) {
              this._spawnPopup(e.x, e.y - 14, 'CRIT!', '#8fff24');
            } else if (b.kind === 'sniper' && b.hitIds.size >= 2) {
              this._spawnPopup(e.x, e.y - 14, 'PIERCE!', '#3df57d');
            }

            if (e.hp <= 0) {
              this._killEnemy(j);
            } else {
              this.audio.xenosHit();
            }

            b.pierce -= 1;
            if (b.pierce <= 0) {
              removeBullet = true;
              break;
            }
          }
        }
        if (removeBullet) {
          s.bullets.splice(i, 1);
        }
      } else {
        const isBarb = b.kind === 'barb';
        const isWarpfire = b.kind === 'warpfire';
        const isChaosBolt = b.kind === 'chaos_bolt';
        const isGaussOrb = b.kind === 'gauss_orb';
        const isGauss = b.kind === 'gauss' || isGaussOrb || b.kind === 'tesla';
        const isInfernal = b.kind === 'infernal_shell';
        const isHeavyShot = isBarb || isGaussOrb || isWarpfire || isInfernal;
        const hitR = isHeavyShot ? 3.5 : 2.5;
        const hitCol = b.kind === 'devourer'
          ? '#eb8cff'
          : (isBarb || isWarpfire || isChaosBolt || isInfernal)
            ? '#ff511c'
            : isGauss
              ? '#3df57d'
              : '#a8ff33';
        if (Math.hypot(b.x - p.x, b.y - p.y) <= p.radius + hitR) {
          if (b.isExplosive) {
            const ex = b.x;
            const ey = b.y;
            s.bullets.splice(i, 1);
            this._detonateEnemyExplosive(ex, ey, b.blastRadius || 46, b.damage || 38, b.owner || null);
            continue;
          }
          this._damagePlayer(b.damage, b.owner || null);
          this._spawnParticles(b.x, b.y, hitCol, isHeavyShot ? 10 : 6, isHeavyShot ? 78 : 55);
          this._spawnExplosion(b.x, b.y, isHeavyShot ? 0.25 : 0.18, isHeavyShot ? 1.15 : 0.75);
          s.bullets.splice(i, 1);
          continue;
        }
        for (let ai = 0; ai < s.allies.length; ai++) {
          const ally = s.allies[ai];
          if (Math.hypot(b.x - ally.x, b.y - ally.y) <= ally.radius + hitR) {
            if (ally.invulnTimer <= 0) {
              ally.hp = Math.max(0, ally.hp - Math.max(1, Math.round(b.damage * (ally.armourScale || 0.75))));
              ally.hitFlash = 0.12;
              ally.invulnTimer = 0.35;
            }
            this._spawnParticles(b.x, b.y, hitCol, isHeavyShot ? 10 : 6, isHeavyShot ? 75 : 55);
            this._spawnExplosion(b.x, b.y, isHeavyShot ? 0.24 : 0.18, isHeavyShot ? 1.1 : 0.75);
            s.bullets.splice(i, 1);
            break;
          }
        }
      }
    }
  }

  _updateGrenades(dt) {
    const s = this.state;
    for (let i = s.grenades.length - 1; i >= 0; i--) {
      const g = s.grenades[i];
      g.fuse -= dt;
      g.x += g.vx * dt;
      g.y += g.vy * dt;
      g.vz -= 290 * dt;
      g.z += g.vz * dt;

      if (g.z <= 0) {
        g.z = 0;
        g.vz = Math.abs(g.vz) * 0.42;
        g.vx *= 0.62;
        g.vy *= 0.62;
      }

      // Bounce cleanly off walls & crates
      const maxGX = (s.worldW || WORLD_W) - WALL_PAD - 3;
      const maxGY = (s.worldH || WORLD_H) - WALL_PAD - 3;
      if (g.x < WALL_PAD + 3 || g.x > maxGX) {
        g.x = clamp(g.x, WALL_PAD + 3, maxGX);
        g.vx *= -0.5;
      }
      if (g.y < WALL_PAD + 3 || g.y > maxGY) {
        g.y = clamp(g.y, WALL_PAD + 3, maxGY);
        g.vy *= -0.5;
      }
      for (const obs of this.obstacles) {
        if (circleIntersectsRect(g.x, g.y, 3, obs)) {
          g.vx *= -0.5;
          g.vy *= -0.5;
        }
      }

      if (g.fuse <= 0) {
        const gx = g.x;
        const gy = g.y;
        s.grenades.splice(i, 1);
        this._detonateAoE(
          gx,
          gy,
          56,
          Math.round(95 * (s.player.damageMult || 1) * (s.player.litanyTimer > 0 ? 1.30 : 1)) + (s.player.flatDamageBonus || 0),
          'FRAG!'
        );
      }
    }
  }

  _detonateBarrel(barrelOrIndex) {
    const barrels = this.state.barrels;
    const index = typeof barrelOrIndex === 'number'
      ? barrelOrIndex
      : barrels.indexOf(barrelOrIndex);
    if (index < 0 || index >= barrels.length) return;
    const barrel = barrels[index];
    if (!barrel) return;
    barrels.splice(index, 1);
    this._detonateAoE(barrel.x, barrel.y, 64, 120, 'BOOM!');
  }

  _detonateAoE(x, y, radius, damage, label) {
    const s = this.state;
    this.audio.explosion();
    this.renderer.stampScorch(x, y, Math.round(radius * 0.28));
    this._spawnExplosion(x, y, 0.36, 2.2);
    this._spawnExplosion(x - 10, y - 6, 0.28, 1.3);
    this._spawnExplosion(x + 10, y + 6, 0.3, 1.3);
    this._spawnParticles(x, y, '#ffd447', 16, 120);
    this._spawnParticles(x, y, '#ff511c', 14, 95);
    this._spawnPopup(x, y - 14, label, '#ffd447');
    s.shake = Math.max(s.shake, 5.5);

    // Damage all enemies inside blast radius
    for (let j = s.enemies.length - 1; j >= 0; j--) {
      const e = s.enemies[j];
      if (!e) continue;
      const d = Math.hypot(e.x - x, e.y - y);
      if (d <= radius + e.radius) {
        const falloff = 1 - (d / (radius + e.radius)) * 0.45;
        this._applyDamageToEnemy(e, Math.round(damage * falloff), { antiArmor: true });
        e.hitFlash = 0.12;
        const push = Math.max(1, d);
        const kbMult = (e.kind === 'carnifex' || e.kind === 'deathleaper' || e.kind === 'doomstalker' || e.kind === 'daemon_prince') ? 0.25 : 1;
        e.vx += ((e.x - x) / push) * 140 * kbMult;
        e.vy += ((e.y - y) / push) * 140 * kbMult;
        if (e.hp <= 0) {
          this._killEnemy(j);
        }
      }
    }

    // Chain-reaction nearby Promethium barrels safely (snapshot prevents mutation-index crashes!)
    for (const b of [...s.barrels]) {
      if (!s.barrels.includes(b)) continue;
      if (Math.hypot(b.x - x, b.y - y) <= radius + 8) {
        this._detonateBarrel(b);
      }
    }
  }

  _killEnemy(index) {
    const s = this.state;
    const e = s.enemies[index];
    if (!e) return;

    // Iconic Necron Reanimation Protocols (20% chance for Necron Warriors & Immortals to reassemble once!)
    if (e.canReanimate && !e.reanimated && Math.random() < 0.20) {
      e.reanimated = true;
      e.hp = Math.max(12, Math.round(e.maxHp * 0.35));
      e.hitFlash = 0.22;
      this._spawnParticles(e.x, e.y, '#3df57d', 12, 72);
      this._spawnParticles(e.x, e.y, '#b8ffd2', 6, 48);
      this._spawnPopup(e.x, e.y - 14, 'REANIMATED!', '#3df57d');
      this.audio.reanimate();
      return;
    }

    s.enemies.splice(index, 1);

    // Update combo streak!
    if (s.comboTimer > 0) {
      s.combo = Math.min(5, s.combo + 1);
    } else {
      s.combo = 1;
    }
    s.comboTimer = s.comboMaxTime;

    const isChaos =
      e.kind === 'bloodletter' ||
      e.kind === 'flesh_hound' ||
      e.kind === 'chaos_marine' ||
      e.kind === 'berzerker' ||
      e.kind === 'bloodthirster' ||
      e.kind === 'daemon_prince';
    const isNecron =
      e.kind === 'scarab' ||
      e.kind === 'necron_warrior' ||
      e.kind === 'flayed_one' ||
      e.kind === 'immortal' ||
      e.kind === 'skorpekh_destroyer' ||
      e.kind === 'cryptek' ||
      e.kind === 'doomstalker';

    const gained = e.score * s.combo;
    const creditReward = e.isWaveBoss ? 250 : isChaos ? 40 : 20;
    s.kills += 1;
    s.credits += creditReward;
    this.profile.credits = s.credits;
    saveProfile(this.profile);
    s.score += gained;
    if (s.score > s.bestScore) {
      s.bestScore = s.score;
      saveHighScore(s.bestScore);
    }

    const ichorColors = {
      hormagaunt: ['#5e1f85', '#b955eb'],
      termagant: ['#2d7a10', '#a8ff33'],
      genestealer: ['#1c2b66', '#6284f0'],
      von_ryans_leaper: ['#5e1f85', '#ff475c'],
      barbgaunt: ['#6e1022', '#ff511c'],
      warrior: ['#6b1448', '#ff475c'],
      carnifex: ['#6b1448', '#a8ff33'],
      deathleaper: ['#5e1f85', '#ff475c'],
      scarab: ['#103b24', '#3df57d'],
      necron_warrior: ['#103b24', '#3df57d'],
      flayed_one: ['#6e1022', '#3df57d'],
      immortal: ['#165934', '#b8ffd2'],
      skorpekh_destroyer: ['#165934', '#3df57d'],
      cryptek: ['#165934', '#ffd447'],
      doomstalker: ['#103b24', '#3df57d'],
      bloodletter: ['#6e1022', '#ff475c'],
      flesh_hound: ['#6e1022', '#ff511c'],
      chaos_marine: ['#6e1022', '#ffd447'],
      berzerker: ['#851224', '#ff475c'],
      bloodthirster: ['#6e1022', '#ffd447'],
      daemon_prince: ['#6e1022', '#ffd447'],
    };
    const [ichorMain, ichorHi] = ichorColors[e.kind] || ichorColors.hormagaunt;

    const isBoss = e.kind === 'carnifex' || e.kind === 'deathleaper' || e.kind === 'doomstalker' || e.kind === 'daemon_prince' || e.kind === 'warrior' || e.kind === 'cryptek' || e.kind === 'bloodthirster';
    const isElite = e.kind === 'barbgaunt' || e.kind === 'immortal' || e.kind === 'skorpekh_destroyer' || e.kind === 'chaos_marine' || e.kind === 'berzerker';
    const isHeavy = isBoss || isElite;
    this.renderer.stampIchor(e.x, e.y, ichorMain, ichorHi, e.isWaveBoss ? 22 : isBoss ? 15 : isElite ? 11 : 8);
    this._spawnExplosion(e.x, e.y, e.isWaveBoss ? 0.5 : isBoss ? 0.36 : isElite ? 0.28 : 0.24, e.isWaveBoss ? 2.6 : isBoss ? 1.8 : isElite ? 1.25 : 1.0);
    if (e.isWaveBoss) {
      this._spawnExplosion(e.x - 14, e.y - 10, 0.38, 1.5);
      this._spawnExplosion(e.x + 14, e.y + 8, 0.42, 1.5);
      // Dissolve remaining boss spore bombs cleanly upon boss defeat
      if (s.enemyBombs && s.enemyBombs.length > 0) {
        for (const bomb of s.enemyBombs) {
          this._spawnParticles(bomb.x, bomb.y, '#a8ff33', 6, 65);
        }
        s.enemyBombs = [];
      }
    }
    this._spawnParticles(e.x, e.y, ichorHi, e.isWaveBoss ? 24 : isHeavy ? 14 : 8, e.isWaveBoss ? 115 : 85);

    const scoreLabel = s.combo >= 3 ? `+${gained} X${s.combo}` : `+${gained}`;
    this._spawnPopup(e.x, e.y - 12, scoreLabel, s.combo >= 3 || isHeavy ? '#ffd447' : '#f4f8ff');
    this._spawnPopup(e.x, e.y - 4, `+${creditReward}CR`, '#f5c747');
    s.shake = Math.max(s.shake, e.isWaveBoss ? 7.5 : isBoss ? 4.4 : isElite ? 2.8 : 2.0);
    this.audio.xenosDie();

    const isTacticus = s.player.armour === 'tacticus';

    // Tyranids drop Skulls & Necrons drop Gauss Cores (40% base, 55% Tacticus);
    // Chaos enemies drop Demon Horns (55%: 2x on Chaos Marines, 4x on Bloodthirsters, 1x on others);
    // Wave 8 Bosses guarantee a celebratory trophy burst!
    const trophyChance = e.isWaveBoss ? 1.0 : (isChaos ? 0.55 : (isTacticus ? 0.55 : 0.40));
    const droppedTrophy = Math.random() < trophyChance;
    if (droppedTrophy) {
      const trophyType = isChaos ? 'demon_horn' : (isNecron ? 'gauss_core' : 'skull');
      const trophyCount = (e.kind === 'carnifex' || e.kind === 'deathleaper' || e.kind === 'daemon_prince')
        ? 5
        : (e.isWaveBoss && isNecron)
          ? 5
          : e.kind === 'bloodthirster'
            ? 4
            : e.kind === 'chaos_marine'
              ? 2
              : 1;
      const baseAngle = Math.random() * Math.PI * 2;
      for (let t = 0; t < trophyCount; t++) {
        let ox = (Math.random() - 0.5) * 6;
        let oy = (Math.random() - 0.5) * 6;
        if (trophyCount > 1) {
          const ang = baseAngle + (t / trophyCount) * Math.PI * 2;
          const rad = trophyCount >= 4 ? 10 : 7;
          ox = Math.cos(ang) * rad;
          oy = Math.sin(ang) * rad;
        }
        const sx = clamp(e.x + ox, WALL_PAD + 8, (s.worldW || WORLD_W) - WALL_PAD - 8);
        const sy = clamp(e.y + oy, WALL_PAD + 8, (s.worldH || WORLD_H) - WALL_PAD - 8);
        s.pickups.push({ x: sx, y: sy, type: trophyType, life: 20 });
      }
    }

    // Healing Med-Stim & Ammo Crate drops (Tacticus Armour adds +5% heal chance; tough Chaos elites drop more!)
    const lowHp = s.player.hp < (s.isVehicleMission ? 500 : 130);
    const bonusHeal = (!s.isVehicleMission && isTacticus) ? 0.05 : 0;
    let pickupType = null;
    if (isBoss) {
      const medChance = (lowHp ? 0.72 : 0.50) + bonusHeal;
      pickupType = Math.random() < medChance ? 'medkit' : 'ammo';
    } else if (isChaos) {
      const medChance = (lowHp ? 0.32 : 0.18) + bonusHeal;
      const ammoChance = 0.22;
      const roll = Math.random();
      if (roll < medChance) pickupType = 'medkit';
      else if (roll < medChance + ammoChance) pickupType = 'ammo';
    } else {
      const medChance = (lowHp ? 0.17 : 0.08) + bonusHeal;
      const ammoChance = lowHp ? 0.09 : 0.10;
      const roll = Math.random();
      if (roll < medChance) pickupType = 'medkit';
      else if (roll < medChance + ammoChance) pickupType = 'ammo';
    }

    if (pickupType) {
      const ox = droppedTrophy ? 8 : 0;
      s.pickups.push({
        x: clamp(e.x + ox, WALL_PAD + 8, (s.worldW || WORLD_W) - WALL_PAD - 8),
        y: clamp(e.y, WALL_PAD + 8, (s.worldH || WORLD_H) - WALL_PAD - 8),
        type: pickupType,
        life: 13,
      });
    }
  }

  _damagePlayer(amount, attacker = null) {
    const s = this.state;
    const p = s.player;
    if (p.invulnTimer > 0 || s.mode !== 'playing') return false;

    // Judiciar Tempormortis Parry: 15% chance to block & stun 0.3s (disabled in Razorback Vehicle — classes do nothing!)
    if (!p.isVehicle && p.rank === 'judiciar' && Math.random() < 0.15) {
      p.invulnTimer = 0.25;
      s.shake = Math.max(s.shake, 2.2);
      this.audio.judiciarBlock();
      this._spawnParticles(p.x, p.y, '#ffd447', 10, 82);
      this._spawnParticles(p.x, p.y, '#f4f8ff', 6, 58);
      this._spawnPopup(p.x, p.y - 16, 'BLOCKED!', '#ffd447');
      if (attacker && s.enemies.includes(attacker)) {
        attacker.stunTimer = Math.max(attacker.stunTimer || 0, 0.3);
        attacker.hitFlash = 0.14;
        const dx = attacker.x - p.x;
        const dy = attacker.y - p.y;
        const d = Math.hypot(dx, dy) || 1;
        attacker.vx += (dx / d) * 105;
        attacker.vy += (dy / d) * 105;
        this._spawnParticles(attacker.x, attacker.y, '#8cc4ff', 8, 62);
        this._spawnPopup(attacker.x, attacker.y - 14, 'STUNNED!', '#8cc4ff');
      }
      return false;
    }

    // Razorback: 10% less damage taken (0.90x, classes/armours ignored); Tacticus: -30%; Reiver: -25%
    const dmgScale = p.isVehicle
      ? (p.damageTakenScale ?? 0.90)
      : p.armour === 'tacticus'
        ? 0.70
        : p.armour === 'reiver'
          ? 0.75
          : 1;
    const finalDamage = Math.max(1, Math.round(amount * dmgScale));
    p.hp = Math.max(0, p.hp - finalDamage);
    p.hitFlash = 0.14;
    p.invulnTimer = 0.55;
    s.combo = 1;
    s.comboTimer = 0;
    s.shake = Math.max(s.shake, 4.5);

    this.audio.playerHit();
    this.hooks.onPlayerHit();
    this._spawnParticles(p.x, p.y, '#ff475c', 10, 72);

    if (p.hp <= 0) {
      s.mode = 'gameover';
      this.audio.setBattleBgm(false);
      this.hooks.onHudUpdate(s);
      this.hooks.onModeChange('gameover');
    }
    return true;
  }

  _updatePickups(dt) {
    const s = this.state;
    const p = s.player;

    for (let i = s.pickups.length - 1; i >= 0; i--) {
      const item = s.pickups[i];
      item.life -= dt;
      if (item.life <= 0) {
        s.pickups.splice(i, 1);
        continue;
      }

      const dx = p.x - item.x;
      const dy = p.y - item.y;
      const dist = Math.hypot(dx, dy);

      // Med-stims and ammo lightly magnetize when nearby; Skulls, Gauss Cores & Demon Horns must be walked over directly
      const isTrophy = item.type === 'skull' || item.type === 'gauss_core' || item.type === 'demon_horn';
      if (!isTrophy && dist < 34 && dist > 0.1) {
        item.x += (dx / dist) * 95 * dt;
        item.y += (dy / dist) * 95 * dt;
      }

      const collectRadius = isTrophy ? p.radius + 6 : p.radius + 7;
      if (dist < collectRadius) {
        if (item.type === 'medkit') {
          const healGain = p.isVehicle ? 120 : 50;
          p.hp = Math.min(p.maxHp, p.hp + healGain);
          this._spawnParticles(p.x, p.y, '#3df57d', 8, 55);
          this._spawnPopup(p.x, p.y - 14, `+${healGain}HP`, '#3df57d');
          this.audio.pickup();
        } else if (item.type === 'skull') {
          s.skulls += 1;
          this.profile.skulls = s.skulls;
          saveProfile(this.profile);
          this._spawnParticles(p.x, p.y, '#f2e4c4', 8, 55);
          this._spawnParticles(p.x, p.y, '#eb8cff', 4, 42);
          this._spawnPopup(p.x, p.y - 14, '+1 SKULL!', '#f2e4c4');
          this.audio.skullPickup();
        } else if (item.type === 'gauss_core') {
          s.gaussCores += 1;
          this.profile.gaussCores = s.gaussCores;
          saveProfile(this.profile);
          this._spawnParticles(p.x, p.y, '#3df57d', 8, 55);
          this._spawnParticles(p.x, p.y, '#b8ffd2', 5, 42);
          this._spawnPopup(p.x, p.y - 14, '+1 GAUSS CORE!', '#3df57d');
          this.audio.gaussCorePickup();
        } else if (item.type === 'demon_horn') {
          s.demonHorns += 1;
          this.profile.demonHorns = s.demonHorns;
          saveProfile(this.profile);
          this._spawnParticles(p.x, p.y, '#ff475c', 8, 55);
          this._spawnParticles(p.x, p.y, '#ffd447', 5, 42);
          this._spawnPopup(p.x, p.y - 14, '+1 DEMON HORN!', '#ff475c');
          this.audio.demonHornPickup();
        } else {
          p.arsenal.bolter.mag = p.arsenal.bolter.maxMag;
          p.arsenal.absolvor.mag = p.arsenal.absolvor.maxMag;
          p.arsenal.stormBolter.mag = p.arsenal.stormBolter.maxMag;
          p.arsenal.flamestorm.mag = p.arsenal.flamestorm.maxMag;
          p.arsenal.shotgun.reserve = Math.min(48, p.arsenal.shotgun.reserve + 12);
          p.arsenal.sniper.reserve = Math.min(36, p.arsenal.sniper.reserve + 8);
          p.arsenal.flamer.reserve = Math.min(400, p.arsenal.flamer.reserve + 100);
          p.reloadTimer = 0;
          s.score += 100;
          this._spawnParticles(p.x, p.y, '#ffd447', 8, 55);
          this._spawnPopup(p.x, p.y - 14, 'RESUPPLY!', '#ffd447');
          this.audio.pickup();
        }
        s.pickups.splice(i, 1);
      }
    }
  }

  _updateEffects(dt) {
    const s = this.state;

    for (let i = s.particles.length - 1; i >= 0; i--) {
      const pt = s.particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vx *= Math.pow(0.08, dt);
      pt.vy *= Math.pow(0.08, dt);
      pt.life -= dt;
      if (pt.life <= 0) s.particles.splice(i, 1);
    }

    for (let i = s.explosions.length - 1; i >= 0; i--) {
      s.explosions[i].life -= dt;
      if (s.explosions[i].life <= 0) s.explosions.splice(i, 1);
    }

    for (let i = s.slashes.length - 1; i >= 0; i--) {
      s.slashes[i].life -= dt;
      if (s.slashes[i].life <= 0) s.slashes.splice(i, 1);
    }

    for (let i = (s.lasBeams || []).length - 1; i >= 0; i--) {
      s.lasBeams[i].life -= dt;
      if (s.lasBeams[i].life <= 0) s.lasBeams.splice(i, 1);
    }

    for (let i = s.popups.length - 1; i >= 0; i--) {
      const pop = s.popups[i];
      pop.y -= 20 * dt;
      pop.life -= dt;
      if (pop.life <= 0) s.popups.splice(i, 1);
    }

    for (let i = s.dashGhosts.length - 1; i >= 0; i--) {
      const g = s.dashGhosts[i];
      g.alpha -= dt * 5;
      if (g.alpha <= 0) s.dashGhosts.splice(i, 1);
    }
  }

  _spawnExplosion(x, y, duration = 0.25, scale = 1.0) {
    if (this.state.explosions.length > 80) {
      this.state.explosions.shift();
    }
    this.state.explosions.push({ x, y, life: duration, maxLife: duration, scale });
  }

  _spawnPopup(x, y, text, color = '#f4f8ff') {
    if (this.state.popups.length > 60) {
      this.state.popups.shift();
    }
    this.state.popups.push({ x, y, text, color, life: 0.72 });
  }

  _spawnParticles(x, y, color, count, speed) {
    for (let i = 0; i < count; i++) {
      if (this.state.particles.length > 420) {
        this.state.particles.shift();
      }
      const ang = Math.random() * Math.PI * 2;
      const spd = speed * (0.35 + Math.random() * 0.75);
      this.state.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        color,
        size: Math.random() > 0.5 ? 2 : 1,
        life: 0.18 + Math.random() * 0.24,
      });
    }
  }

  _constrainEntity(entity) {
    const worldW = this.state?.worldW || WORLD_W;
    const worldH = this.state?.worldH || WORLD_H;
    entity.x = clamp(entity.x, WALL_PAD + entity.radius, worldW - WALL_PAD - entity.radius);
    entity.y = clamp(entity.y, WALL_PAD + entity.radius, worldH - WALL_PAD - entity.radius);
    for (const obs of this.obstacles) {
      resolveCircleRect(entity, obs);
    }
    for (const barrel of this.state.barrels) {
      const dx = entity.x - barrel.x;
      const dy = entity.y - barrel.y;
      const minD = entity.radius + barrel.radius;
      const dSq = dx * dx + dy * dy;
      if (dSq > 0.001 && dSq < minD * minD) {
        const d = Math.sqrt(dSq);
        const push = minD - d;
        entity.x += (dx / d) * push;
        entity.y += (dy / d) * push;
      }
    }
  }
}
