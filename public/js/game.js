import { WORLD_W, WORLD_H, WALL_PAD, SHIP_W, SHIP_H } from './renderer.js';

const HIGH_SCORE_KEY = '40k_scout_perimeter_best';
const SAVE_PROFILE_KEY = '40k_scout_gloria_profile_v1';

// 4 symmetrical 32x22 armored Munitorum crates on the 384x216 (16x9 x 24px tile) deck
const OBSTACLES = [
  { x: 76, y: 50, w: 32, h: 22 },
  { x: 276, y: 50, w: 32, h: 22 },
  { x: 76, y: 144, w: 32, h: 22 },
  { x: 276, y: 144, w: 32, h: 22 },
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
    victoryKicker: 'DECK 09 SECURED // HIVE FLEET PURGED',
    victoryTitle: 'TYRANIDS VANQUISHED!',
    clearPopup: 'TYRANIDS PURGED!',
  },
  {
    id: 'necron_incursion',
    code: 'MISSION 02',
    name: 'NECRON INCURSION',
    subtitle: 'AWAKENED TOMB VAULT // SECTOR 04',
    desc: 'Crush 5 waves of Canoptek Scarabs, Gauss Warriors, Flayed Ones, Immortals & Tomb Overlords.',
    waves: 5,
    preview: 'overlord',
    accent: 'necron',
    victoryKicker: 'TOMB VAULT SILENCED // DYNASTY SHATTERED',
    victoryTitle: 'NECRONS PURGED!',
    clearPopup: 'TOMB SILENCED!',
  },
  {
    id: 'chaos_incursion',
    code: 'MISSION 03',
    name: 'CHAOS INCURSION',
    subtitle: 'CHAOS MARINES & DAEMONS OF KHORNE // WARP RIFT 08',
    desc: 'Fewer, far tougher elites: Chaos Space Marines, Bloodletters, Flesh Hounds, Khorne Berzerkers & Bloodthirsters.',
    waves: 5,
    preview: 'bloodthirster',
    accent: 'chaos',
    victoryKicker: 'WARP RIFT SEALED // KHORNE HOST BANISHED',
    victoryTitle: 'CHAOS BANISHED!',
    clearPopup: 'WARP RIFT SEALED!',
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

// 4 cardinal 24x24 bio-breach pits flush against inner perimeter
function createSpawnVents() {
  return [
    { x: 192, y: 36, pulse: 0 },
    { x: 192, y: 180, pulse: 0 },
    { x: 36, y: 108, pulse: 0 },
    { x: 348, y: 108, pulse: 0 },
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
};

export const WEAPON_ORDER = ['bolter', 'absolvor', 'shotgun', 'sniper', 'flamer', 'knife', 'dualKnife', 'relicBlade', 'crozius'];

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
    completedMissions: { tyranid_outbreach: false, necron_incursion: false, chaos_incursion: false },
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

  _createInitialState(missionId = 'tyranid_outbreach') {
    const validMission = MISSION_DEFS.some((m) => m.id === missionId) ? missionId : 'tyranid_outbreach';
    return {
      mode: 'title', // 'title' | 'ship' | 'playing' | 'paused' | 'gameover' | 'victory'
      shipModal: null, // null | 'armoury' | 'employment' | 'missions'
      missionId: validMission,
      completedMissions: { ...this.profile.completedMissions },
      cameraX: (SHIP_W - WORLD_W) / 2,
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
      spawnVents: createSpawnVents(),
      mouse: { x: WORLD_W / 2 + 32, y: WORLD_H / 2, down: false },
      keys: new Set(),
      player: this._createPlayer(),
      allies: [],
      enemies: [],
      barrels: this._createBarrels(),
      grenades: [],
      bullets: [],
      slashes: [],
      flamerTorrent: { active: false, x: 0, y: 0, angle: 0, range: 50 },
      particles: [],
      explosions: [],
      popups: [],
      pickups: [],
      dashGhosts: [],
    };
  }

  _createBarrels() {
    return BARREL_SLOTS.map((slot) => ({
      x: slot.x,
      y: slot.y,
      radius: 7,
      hp: 30,
      maxHp: 30,
      hitFlash: 0,
    }));
  }

  _createPlayer() {
    const up = this.profile.upgrades;
    const munitionsMult = 1 + up.munitions * 0.5;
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
    const arsenal = {};
    for (const id of WEAPON_ORDER) {
      const def = WEAPON_DEFS[id];
      arsenal[id] = {
        mag: def.magSize,
        maxMag: def.magSize,
        reserve: def.startReserve === Infinity ? Infinity : Math.round(def.startReserve * munitionsMult),
      };
    }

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
    const prevMission = this.state.missionId;

    this.state = this._createInitialState(prevMission);
    this.state.bestScore = best;
    this.state.keys = keys;
    this.state.mouse = mouse;
    this.state.mode = 'ship';
    this.state.shipModal = null;
    this.state.player.x = SHIP_W / 2;
    this.state.player.y = 134;
    this.state.player.lastFacing = 'up';
    this.state.cameraX = (SHIP_W - WORLD_W) / 2;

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
    const isJudiciar = this.profile.rank === 'judiciar';
    const isChaplain = this.profile.rank === 'chaplain';
    const usesAbsolvor = isJudiciar || isChaplain;
    return WEAPON_ORDER.filter((id) => {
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

    this.renderer.bakeArena(this.obstacles, chosenMission);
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

  triggerGrenade() {
    if (this.state.mode !== 'playing') return;
    const s = this.state;
    const p = s.player;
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
    if (p.rank !== 'chaplain') return false;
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
      dx = Math.cos(p.aimAngle);
      dy = Math.sin(p.aimAngle);
    }
    const len = Math.hypot(dx, dy) || 1;
    p.dashVx = (dx / len) * 265;
    p.dashVy = (dy / len) * 265;
    p.dashTimer = 0.14;
    p.dashCharges = Math.max(0, p.dashCharges - 1);
    if (p.dashCharges === 0) {
      p.dashRecharge = 0;
    }
    p.dashCooldown = Math.max(0, p.dashCooldownMax - p.dashRecharge);
    p.invulnTimer = Math.max(p.invulnTimer, 0.25);
    p.dashGhostTimer = 0;

    this.audio.dash();
    this._spawnParticles(p.x, p.y + 4, p.rank === 'captain' ? '#ffd447' : '#8cc4ff', 8, 52);
    return true;
  }

  _startWave(waveNum) {
    const s = this.state;
    s.wave = waveNum;

    // Restock missing Promethium barrels at the start of every new wave!
    if (waveNum > 1) {
      for (const slot of BARREL_SLOTS) {
        const occupied =
          s.barrels.some((b) => Math.hypot(b.x - slot.x, b.y - slot.y) < 12) ||
          Math.hypot(s.player.x - slot.x, s.player.y - slot.y) < 20;
        if (!occupied && Math.random() < 0.7) {
          s.barrels.push({ x: slot.x, y: slot.y, radius: 7, hp: 30, maxHp: 30, hitFlash: 0 });
        }
      }
      // Resupply special ammo between waves (Frag Grenades require Gauss Cores in the Armoury!)
      s.player.arsenal.shotgun.reserve = Math.min(48, s.player.arsenal.shotgun.reserve + 8);
      s.player.arsenal.sniper.reserve = Math.min(36, s.player.arsenal.sniper.reserve + 6);
      s.player.arsenal.flamer.reserve = Math.min(400, s.player.arsenal.flamer.reserve + 80);
    }

    const mission = this.getMissionDef();
    const isNecron = mission.id === 'necron_incursion';
    const isChaos = mission.id === 'chaos_incursion';
    const queue = [];

    if (isChaos) {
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
        // 5 Scarabs, 5 Necron Warriors, 3 Flayed Ones, 5 Immortals, 2 Tomb Overlords
        queue.push(
          'scarab', 'necron_warrior', 'immortal', 'scarab', 'necron_warrior',
          'flayed_one', 'immortal', 'overlord', 'scarab', 'necron_warrior',
          'immortal', 'flayed_one', 'scarab', 'necron_warrior', 'immortal',
          'overlord', 'scarab', 'flayed_one', 'necron_warrior', 'immortal'
        );
      } else {
        const total = 7 + waveNum * 3;
        for (let i = 0; i < total; i++) {
          if (waveNum >= 4 && i === total - 2) {
            queue.push('overlord');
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

    s.spawnQueue = queue;
    s.spawnTimer = isChaos ? 0.65 : 0.45;
    this.audio.waveStart();
    this.hooks.onWaveStart(waveNum, mission.id);
    const isFinalWave = waveNum >= mission.waves;
    this._spawnPopup(
      WORLD_W / 2,
      WORLD_H / 2 - 22,
      isFinalWave ? `FINAL WAVE ${waveNum}!` : `WAVE ${waveNum}!`,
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

    this._updatePlayer(dt);
    this._updateSpawning(dt);
    this._updateEnemies(dt);
    this._updateAllies(dt);
    this._resolveActorCollisions();
    this._updateBullets(dt);
    this._updateGrenades(dt);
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

    if (p.reloadTimer > 0) {
      p.reloadTimer -= dt * (p.litanyTimer > 0 ? 1.35 : 1);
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

    p.aimAngle = Math.atan2(s.mouse.y - p.y, s.mouse.x - p.x);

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
        const litanySpeedMult = p.litanyTimer > 0 ? 1.25 : 1;
        p.x += (ix / len) * p.speed * litanySpeedMult * dt;
        p.y += (iy / len) * p.speed * litanySpeedMult * dt;
      }
    }

    this._constrainEntity(p);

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

    // Fire active weapon (Hand Flamer = 90-degree torrent cone; Combat/Dual Knife & Relic Blade = melee cleave!)
    s.flamerTorrent.active = false;
    if (p.weapon === 'flamer') {
      this._updateFlamerTorrent(dt);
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
        // Out of special ammo: auto-switch back to faithful Bolter or Absolvor!
        this.selectWeapon((p.rank === 'judiciar' || p.rank === 'chaplain') ? 'absolvor' : 'bolter');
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

      e.hp -= dmg;
      e.hitFlash = (def.isRelicBlade || def.isCrozius) ? 0.12 : 0.09;
      const nx = dist > 0.01 ? dx / dist : Math.cos(p.aimAngle);
      const ny = dist > 0.01 ? dy / dist : Math.sin(p.aimAngle);
      const kbScale = (e.kind === 'warrior' || e.kind === 'overlord' || e.kind === 'bloodthirster') ? 0.45 : 1;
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

  _updateFlamerTorrent(dt) {
    const s = this.state;
    const p = s.player;
    const def = WEAPON_DEFS.flamer;
    const slot = p.arsenal.flamer;

    if (!s.mouse.down || p.reloadTimer > 0) return;

    if (slot.mag <= 0) {
      if (slot.reserve > 0) this.triggerReload();
      else this.selectWeapon((p.rank === 'judiciar' || p.rank === 'chaplain') ? 'absolvor' : 'bolter');
      return;
    }

    const cos = Math.cos(p.aimAngle);
    const sin = Math.sin(p.aimAngle);
    const tx = p.x + cos * 11;
    const ty = p.y + sin * 11;

    s.flamerTorrent = {
      active: true,
      x: tx,
      y: ty,
      angle: p.aimAngle,
      range: def.range,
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
    this.audio.flamer();

    // Occasional rising fiery embers within the 1-for-1 torrent cone
    if ((p.flamerFrameCount & 1) === 0) {
      const fwd = 6 + Math.random() * (def.range - 6);
      const lat = (Math.random() * 2 - 1) * fwd * def.spreadPerPx;
      const px = tx + cos * fwd - sin * lat;
      const py = ty + sin * fwd + cos * lat;
      if (!this._lineBlockedByObstacles(tx, ty, px, py)) {
        this._spawnParticles(px, py, Math.random() > 0.45 ? '#ffd447' : '#ff511c', 1, 24);
      }
    }

    // Apply exact 1 damage per frame to every enemy inside the 50px 1-for-1 torrent cone!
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
        !this._lineBlockedByObstacles(tx, ty, e.x, e.y)
      ) {
        e.hp -= def.damagePerFrame;
        if ((p.flamerFrameCount % 4) === 0) {
          e.hitFlash = 0.04;
          this._spawnParticles(e.x, e.y, '#ff8a24', 1, 32);
        }
        const kbScale = e.kind === 'warrior' ? 0.25 : 1;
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
        !this._lineBlockedByObstacles(tx, ty, barrel.x, barrel.y)
      ) {
        barrel.hp -= def.damagePerFrame;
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

    const muzzleX = p.x + Math.cos(p.aimAngle) * 12;
    const muzzleY = p.y + Math.sin(p.aimAngle) * 12;

    for (let i = 0; i < def.pellets; i++) {
      let angleOffset = (Math.random() - 0.5) * def.spread;
      if (def.pellets > 1 && def.bulletKind !== 'flame') {
        const frac = i / (def.pellets - 1) - 0.5;
        angleOffset = frac * def.spread + (Math.random() - 0.5) * 0.04;
      }
      const angle = p.aimAngle + angleOffset;
      const spd = def.bulletKind === 'flame' ? def.speed * (0.85 + Math.random() * 0.3) : def.speed;
      const maxLife = def.life || 1.5;
      const litanyDmgMult = p.litanyTimer > 0 ? 1.30 : 1;
      s.bullets.push({
        x: muzzleX,
        y: muzzleY,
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
    p.fireCooldown = def.fireRate * (p.litanyTimer > 0 ? 0.68 : 1);
    p.muzzleTimer = def.bulletKind === 'flame' ? 0.08 : 0.055;
    s.shake = Math.max(s.shake, def.shake);

    if (p.weapon === 'shotgun') this.audio.shotgun();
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
      if (s.spawnTimer <= 0 && s.enemies.length < 26) {
        const kind = s.spawnQueue.shift();
        this._spawnEnemy(kind);
        const isChaos = s.missionId === 'chaos_incursion';
        s.spawnTimer = isChaos ? Math.max(0.75, 1.35 - s.wave * 0.08) : Math.max(0.3, 1.05 - s.wave * 0.07);
      }
    } else if (s.enemies.length === 0) {
      const mission = this.getMissionDef();
      if (s.wave >= mission.waves) {
        if (s.waveClearTimer <= 0) {
          s.waveClearTimer = 2.2;
          this.profile.completedMissions[mission.id] = true;
          saveProfile(this.profile);
          s.completedMissions = { ...this.profile.completedMissions };
          this.audio.victory();
          this._spawnPopup(WORLD_W / 2, WORLD_H / 2 - 20, mission.clearPopup, '#ffd447');
        } else {
          s.waveClearTimer -= dt;
          if (s.waveClearTimer <= 0) {
            s.mode = 'victory';
            this.audio.setBattleBgm(false);
            this.hooks.onHudUpdate(s);
            this.hooks.onModeChange('victory');
          }
        }
      } else if (s.waveClearTimer <= 0) {
        s.waveClearTimer = 2.0;
        const healed = Math.min(40, s.player.maxHp - s.player.hp);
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

    const candidates = s.spawnVents.filter((v) => Math.hypot(v.x - p.x, v.y - p.y) > 72);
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
      overlord: {
        hp: 195 + wave * 22,
        speed: 34 + Math.min(12, wave * 1.1),
        radius: 10,
        contactDamage: 34,
        rangedDamage: 24,
        score: 700,
        animSpeed: 6,
        shootCooldown: 2.0,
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
    };

    const cfg = templates[kind];
    s.enemies.push({
      id: Math.random().toString(36).slice(2),
      kind,
      x: vent.x + (Math.random() - 0.5) * 6,
      y: vent.y + (Math.random() - 0.5) * 6,
      vx: 0,
      vy: 0,
      hp: cfg.hp,
      maxHp: cfg.hp,
      speed: cfg.speed,
      radius: cfg.radius,
      contactDamage: cfg.contactDamage,
      rangedDamage: cfg.rangedDamage || 0,
      score: cfg.score,
      animSpeed: cfg.animSpeed,
      animOffset: Math.random() * 10,
      shootCooldown: cfg.shootCooldown || 0,
      weaveSign: cfg.weaveSign || 1,
      canReanimate: Boolean(cfg.canReanimate),
      reanimated: false,
      hitFlash: 0,
      stunTimer: 0,
      facingLeft: vent.x > p.x,
    });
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
        (e.kind === 'genestealer' || e.kind === 'flayed_one' || e.kind === 'bloodletter' || e.kind === 'flesh_hound' || e.kind === 'berzerker') &&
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
        e.kind === 'overlord' ||
        e.kind === 'chaos_marine' ||
        e.kind === 'bloodthirster'
      ) {
        e.shootCooldown -= dt;
        const fireRange = e.kind === 'barbgaunt'
          ? 260
          : (e.kind === 'immortal' || e.kind === 'overlord' || e.kind === 'chaos_marine' || e.kind === 'bloodthirster')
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
          } else if (e.kind === 'overlord') {
            // Triple Necron Overlord Gauss/Tachyon Orb salvo!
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

      // Melee strike when right at personal contact distance
      if (Math.hypot(p.x - e.x, p.y - e.y) <= e.radius + p.radius + 2.5) {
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
          target.hp -= a.meleeDamage || 32;
          target.hitFlash = 0.09;
          const kbScale = (target.kind === 'warrior' || target.kind === 'overlord') ? 0.45 : 1;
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
        b.x > WORLD_W - WALL_PAD ||
        b.y < WALL_PAD ||
        b.y > WORLD_H - WALL_PAD
      ) {
        if (b.kind !== 'flame') {
          const isHeavyEnemy = b.kind === 'barb' || b.kind === 'gauss_orb' || b.kind === 'warpfire';
          const wallColor = b.fromPlayer
            ? '#ffd447'
            : (b.kind === 'barb' || b.kind === 'chaos_bolt' || b.kind === 'warpfire')
              ? '#ff511c'
              : (b.kind === 'gauss' || b.kind === 'gauss_orb')
                ? '#3df57d'
                : '#a8ff33';
          this._spawnParticles(b.x, b.y, wallColor, isHeavyEnemy ? 7 : 4, isHeavyEnemy ? 68 : 48);
        }
        s.bullets.splice(i, 1);
        continue;
      }

      let hitWall = false;
      for (const obs of this.obstacles) {
        if (circleIntersectsRect(b.x, b.y, (b.kind === 'barb' || b.kind === 'gauss_orb' || b.kind === 'warpfire') ? 2.6 : 1.8, obs)) {
          hitWall = true;
          break;
        }
      }
      if (hitWall) {
        if (b.kind === 'flame') {
          if (Math.random() < 0.35) this._spawnParticles(b.x, b.y, '#ff511c', 2, 28);
        } else {
          const isHeavyEnemy = b.kind === 'barb' || b.kind === 'gauss_orb' || b.kind === 'warpfire';
          const hitColor = b.fromPlayer
            ? '#ffd447'
            : (b.kind === 'barb' || b.kind === 'chaos_bolt' || b.kind === 'warpfire')
              ? '#ff511c'
              : (b.kind === 'gauss' || b.kind === 'gauss_orb')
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
              e.kind === 'warrior' ||
              e.kind === 'barbgaunt' ||
              e.kind === 'immortal' ||
              e.kind === 'overlord' ||
              e.kind === 'chaos_marine' ||
              e.kind === 'berzerker' ||
              e.kind === 'bloodthirster'
            );
            const dmg = isCrit ? Math.round(b.damage * 1.35) : b.damage;
            e.hp -= dmg;
            e.hitFlash = 0.08;

            const len = Math.hypot(b.vx, b.vy) || 1;
            const kbScale = (e.kind === 'warrior' || e.kind === 'overlord' || e.kind === 'bloodthirster')
              ? 0.30
              : (e.kind === 'barbgaunt' || e.kind === 'immortal' || e.kind === 'chaos_marine' || e.kind === 'berzerker')
                ? 0.50
                : 1;
            e.vx += (b.vx / len) * (b.knockback || 60) * kbScale;
            e.vy += (b.vy / len) * (b.knockback || 60) * kbScale;

            const isNecronEnemy =
              e.kind === 'scarab' ||
              e.kind === 'necron_warrior' ||
              e.kind === 'flayed_one' ||
              e.kind === 'immortal' ||
              e.kind === 'overlord';
            const isChaosEnemy =
              e.kind === 'bloodletter' ||
              e.kind === 'flesh_hound' ||
              e.kind === 'chaos_marine' ||
              e.kind === 'berzerker' ||
              e.kind === 'bloodthirster';
            const sparkColor = b.kind === 'flame'
              ? '#ff8a24'
              : isNecronEnemy
                ? '#3df57d'
                : isChaosEnemy
                  ? '#ff475c'
                  : e.kind === 'genestealer'
                    ? '#6284f0'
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
        const isGauss = b.kind === 'gauss' || isGaussOrb;
        const isHeavyShot = isBarb || isGaussOrb || isWarpfire;
        const hitR = isHeavyShot ? 3.5 : 2.5;
        const hitCol = (isBarb || isWarpfire || isChaosBolt) ? '#ff511c' : isGauss ? '#3df57d' : '#a8ff33';
        if (Math.hypot(b.x - p.x, b.y - p.y) <= p.radius + hitR) {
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
      if (g.x < WALL_PAD + 3 || g.x > WORLD_W - WALL_PAD - 3) {
        g.x = clamp(g.x, WALL_PAD + 3, WORLD_W - WALL_PAD - 3);
        g.vx *= -0.5;
      }
      if (g.y < WALL_PAD + 3 || g.y > WORLD_H - WALL_PAD - 3) {
        g.y = clamp(g.y, WALL_PAD + 3, WORLD_H - WALL_PAD - 3);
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
        e.hp -= Math.round(damage * falloff);
        e.hitFlash = 0.12;
        const push = Math.max(1, d);
        e.vx += ((e.x - x) / push) * 140;
        e.vy += ((e.y - y) / push) * 140;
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
      e.kind === 'bloodthirster';
    const isNecron =
      e.kind === 'scarab' ||
      e.kind === 'necron_warrior' ||
      e.kind === 'flayed_one' ||
      e.kind === 'immortal' ||
      e.kind === 'overlord';

    const gained = e.score * s.combo;
    const creditReward = isChaos ? 40 : 20;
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
      barbgaunt: ['#6e1022', '#ff511c'],
      warrior: ['#6b1448', '#ff475c'],
      scarab: ['#103b24', '#3df57d'],
      necron_warrior: ['#103b24', '#3df57d'],
      flayed_one: ['#6e1022', '#3df57d'],
      immortal: ['#165934', '#b8ffd2'],
      overlord: ['#165934', '#ffd447'],
      bloodletter: ['#6e1022', '#ff475c'],
      flesh_hound: ['#6e1022', '#ff511c'],
      chaos_marine: ['#6e1022', '#ffd447'],
      berzerker: ['#851224', '#ff475c'],
      bloodthirster: ['#6e1022', '#ffd447'],
    };
    const [ichorMain, ichorHi] = ichorColors[e.kind] || ichorColors.hormagaunt;

    const isBoss = e.kind === 'warrior' || e.kind === 'overlord' || e.kind === 'bloodthirster';
    const isElite = e.kind === 'barbgaunt' || e.kind === 'immortal' || e.kind === 'chaos_marine' || e.kind === 'berzerker';
    const isHeavy = isBoss || isElite;
    this.renderer.stampIchor(e.x, e.y, ichorMain, ichorHi, isBoss ? 15 : isElite ? 11 : 8);
    this._spawnExplosion(e.x, e.y, isBoss ? 0.36 : isElite ? 0.28 : 0.24, isBoss ? 1.8 : isElite ? 1.25 : 1.0);
    this._spawnParticles(e.x, e.y, ichorHi, isHeavy ? 14 : 8, 85);

    const scoreLabel = s.combo >= 3 ? `+${gained} X${s.combo}` : `+${gained}`;
    this._spawnPopup(e.x, e.y - 12, scoreLabel, s.combo >= 3 || isHeavy ? '#ffd447' : '#f4f8ff');
    this._spawnPopup(e.x, e.y - 4, `+${creditReward}CR`, '#f5c747');
    s.shake = Math.max(s.shake, isBoss ? 4.4 : isElite ? 2.8 : 2.0);
    this.audio.xenosDie();

    const isTacticus = s.player.armour === 'tacticus';

    // Tyranids drop Skulls & Necrons drop Gauss Cores (40% base, 55% Tacticus);
    // Chaos enemies drop Demon Horns (55%: 2x on Chaos Marines, 4x on Bloodthirsters, 1x on others)!
    const trophyChance = isChaos ? 0.55 : (isTacticus ? 0.55 : 0.40);
    const droppedTrophy = Math.random() < trophyChance;
    if (droppedTrophy) {
      const trophyType = isChaos ? 'demon_horn' : (isNecron ? 'gauss_core' : 'skull');
      const trophyCount = e.kind === 'bloodthirster' ? 4 : e.kind === 'chaos_marine' ? 2 : 1;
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
        const sx = clamp(e.x + ox, WALL_PAD + 8, WORLD_W - WALL_PAD - 8);
        const sy = clamp(e.y + oy, WALL_PAD + 8, WORLD_H - WALL_PAD - 8);
        s.pickups.push({ x: sx, y: sy, type: trophyType, life: 20 });
      }
    }

    // Healing Med-Stim & Ammo Crate drops (Tacticus Armour adds +5% heal chance; tough Chaos elites drop more!)
    const lowHp = s.player.hp < 130;
    const bonusHeal = isTacticus ? 0.05 : 0;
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
        x: clamp(e.x + ox, WALL_PAD + 8, WORLD_W - WALL_PAD - 8),
        y: clamp(e.y, WALL_PAD + 8, WORLD_H - WALL_PAD - 8),
        type: pickupType,
        life: 13,
      });
    }
  }

  _damagePlayer(amount, attacker = null) {
    const s = this.state;
    const p = s.player;
    if (p.invulnTimer > 0 || s.mode !== 'playing') return false;

    // Judiciar Tempormortis Parry: 15% chance to block an attack and stun the attacker for 0.3 seconds!
    if (p.rank === 'judiciar' && Math.random() < 0.15) {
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

    // Tacticus Armour reduces enemy damage by 30%; Reiver Armour reduces enemy damage by 25%
    const dmgScale = p.armour === 'tacticus' ? 0.70 : p.armour === 'reiver' ? 0.75 : 1;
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
          p.hp = Math.min(p.maxHp, p.hp + 50);
          this._spawnParticles(p.x, p.y, '#3df57d', 8, 55);
          this._spawnPopup(p.x, p.y - 14, '+50HP', '#3df57d');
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
    entity.x = clamp(entity.x, WALL_PAD + entity.radius, WORLD_W - WALL_PAD - entity.radius);
    entity.y = clamp(entity.y, WALL_PAD + entity.radius, WORLD_H - WALL_PAD - entity.radius);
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
