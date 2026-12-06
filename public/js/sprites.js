export const PALETTE = {
  // Deep outlines & shadows
  K: '#090a14', // Ink-black 8-bit outline
  d: '#14192b', // Deep indigo shadow

  // Space Marine Scout (Ultramarine blue + olive camo + gold + auspex green)
  B: '#2b67d9', // Cobalt carapace armor
  b: '#1a3d8a', // Dark carapace shade
  L: '#6cb0ff', // Bright sky highlight
  C: '#4d7338', // Camo cloak olive
  c: '#2a4220', // Camo cloak dark fold
  h: '#7eb056', // Camo cloak highlight
  S: '#f5c79b', // Warm 8-bit skin
  s: '#c48658', // Shaded skin
  Y: '#ffd54a', // Imperium gold
  y: '#b57b1f', // Tarnished gold shade
  V: '#4dff88', // Glowing emerald auspex visor
  G: '#788ba8', // Gunmetal steel
  g: '#3f4c63', // Dark gunmetal
  W: '#f7f9fc', // Pure 8-bit white specular

  // Tyranids (Hive Fleet Leviathan: ivory bone + violet chitin + crimson + toxic lime)
  P: '#8c33bd', // Chitin violet
  p: '#491769', // Dark chitin shadow
  M: '#e070ff', // Bright magenta ridge highlight
  N: '#f5e8c6', // Ivory bone flesh
  n: '#ba9f74', // Shaded bone
  R: '#ff334b', // Vivid crimson scything talon
  r: '#9e172c', // Dark crimson muscle
  A: '#8fff24', // Bright bio-acid lime
  a: '#389c14', // Dark bio-acid green
  E: '#fff24d', // Piercing yellow predator eye
  O: '#ff8a24', // Fiery orange / explosion mid

  // 8-bit Space Hulk / Outpost tileset
  '0': '#121724', // Deck recess dark
  '1': '#1c2438', // Deck base plate
  '2': '#26314a', // Deck mid steel
  '3': '#39486b', // Deck bevel / rivet
  '4': '#5d7299', // Bright steel rim
  '5': '#0a0d16', // Deep abyss grate gap
  '6': '#7d3a1c', // Industrial rust pipe
  '7': '#e07228', // Warm reactor glow under grate
  '8': '#f2be38', // Hazard stripe yellow
  '9': '#351747', // Bio-hive creep purple
};

function makeOffscreen(width, height) {
  if (typeof OffscreenCanvas !== 'undefined') {
    return new OffscreenCanvas(width, height);
  }
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

export function bakeSprite(rows, tintColor = null) {
  const height = rows.length;
  const width = rows[0].length;
  const canvas = makeOffscreen(width, height);
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  for (let y = 0; y < height; y++) {
    const row = rows[y];
    for (let x = 0; x < width; x++) {
      const ch = row[x];
      if (ch === '.' || ch === ' ') continue;
      ctx.fillStyle = tintColor || PALETTE[ch] || '#ff00ff';
      ctx.fillRect(x, y, 1, 1);
    }
  }
  return canvas;
}

function bakeAnim(frameA, frameB) {
  return {
    frames: [bakeSprite(frameA), bakeSprite(frameB)],
    flash: [bakeSprite(frameA, '#fff7e0'), bakeSprite(frameB, '#fff7e0')],
  };
}

// =========================================================================
// SPACE MARINE SCOUT (16x16) — Side, Down, Up (2 walk frames each)
// =========================================================================
const SCOUT_SIDE_0 = [
  '.....KKKKKK.....',
  '....KhhCCccK....',
  '...KhCCSSVWK....',
  '...KCCSsSSSK....',
  '..KcKLLBBBKK....',
  '.KchKLBBYBBK....',
  '.KcCKBBBBbBK....',
  '.KccKBBbBbbK....',
  '..KKKbbBBbBK....',
  '....KBBK.KBBK...',
  '....KBBK.KbbK...',
  '....KbbK.KbbK...',
  '...KgGGK.KgGGK..',
  '...KKKK...KKKK..',
  '................',
  '................',
];

const SCOUT_SIDE_1 = [
  '.....KKKKKK.....',
  '....KhhCCccK....',
  '...KhCCSSVWK....',
  '...KCCSsSSSK....',
  '..KcKLLBBBKK....',
  '.KchKLBBYBBK....',
  'KccCKBBBBbBK....',
  'KccKKBBbBbbK....',
  '.KK.KbbBBbBK....',
  '...KBBK...KBBK..',
  '...KbbK...KbbK..',
  '..KgGGK...KgGGK.',
  '..KKKK.....KKKK.',
  '................',
  '................',
  '................',
];

const SCOUT_DOWN_0 = [
  '....KKKKKKKK....',
  '...KhhCCCCccK...',
  '...KCSSVVSScK...',
  '...KCSSsSSScK...',
  '..KLLBYYYYBLLK..',
  '.KLBBBByyBBBBLK.',
  '.KBBBBBBBBBBBBK.',
  '.KcKbbBBBBbbKcK.',
  '..KKKbbKKbbKKK..',
  '....KBBKKBBK....',
  '....KBBKKbbK....',
  '....KbbKKbbK....',
  '...KgGGKKgGGK...',
  '...KKKKKKKKKK...',
  '................',
  '................',
];

const SCOUT_DOWN_1 = [
  '....KKKKKKKK....',
  '...KhhCCCCccK...',
  '...KCSSVVSScK...',
  '...KCSSsSSScK...',
  '..KLLBYYYYBLLK..',
  '.KLBBBByyBBBBLK.',
  '.KBBBBBBBBBBBBK.',
  '.KcKbbBBBBbbKcK.',
  '..KKKbbKKbbKKK..',
  '...KBBK..KBBK...',
  '...KbbK..KbbK...',
  '...KgGK..KgGK...',
  '...KKKK..KKKK...',
  '................',
  '................',
  '................',
];

const SCOUT_UP_0 = [
  '....KKKKKKKK....',
  '...KhhCCCCccK...',
  '...KhCCCCCCcK...',
  '..KLLCCCCCCLLK..',
  '.KLBChCCCCChBLK.',
  '.KBBChCCCCChBBK.',
  '.KBBChCccCChBBK.',
  '.KbbChCccCChbbK.',
  '..KKKCCCCCCKKK..',
  '....KccCCccK....',
  '....KBBKKBBK....',
  '....KbbKKbbK....',
  '...KgGGKKgGGK...',
  '...KKKKKKKKKK...',
  '................',
  '................',
];

const SCOUT_UP_1 = [
  '....KKKKKKKK....',
  '...KhhCCCCccK...',
  '...KhCCCCCCcK...',
  '..KLLCCCCCCLLK..',
  '.KLBChCCCCChBLK.',
  '.KBBChCCCCChBBK.',
  '.KBBChCccCChBBK.',
  '.KbbChCccCChbbK.',
  '..KKKCCCCCCKKK..',
  '....KccCCccK....',
  '...KBBK..KBBK...',
  '...KbbK..KbbK...',
  '...KgGK..KgGK...',
  '...KKKK..KKKK...',
  '................',
  '................',
];

// =========================================================================
// 8-DIRECTIONAL PIXEL BOLTER SPRITES (no blurry canvas rotation!)
// =========================================================================
const BOLTER_E = [
  '..........',
  '.KKKKKKKK.',
  'KGGYGGGGWK',
  'KgGGGGGGgK',
  '.KKgGKKKK.',
  '...KgK....',
  '...KKK....',
  '..........',
];

const BOLTER_NE = [
  '......KKKK',
  '.....KGGWK',
  '....KGGgGK',
  '...KGYGGK.',
  '..KGGGGK..',
  '.KgGgKK...',
  '.KKKK.....',
  '..........',
];

const BOLTER_SE = [
  '..........',
  '.KKKK.....',
  '.KgGgKK...',
  '..KGGGGK..',
  '...KGYGGK.',
  '....KGGgGK',
  '.....KGGWK',
  '......KKKK',
];

const BOLTER_N = [
  '...KKKK...',
  '...KGWK...',
  '...KGGK...',
  '..KGYGGK..',
  '..KGGGGK..',
  '..KgGGgK..',
  '...KKKK...',
  '..........',
];

const BOLTER_S = [
  '..........',
  '...KKKK...',
  '..KgGGgK..',
  '..KGGGGK..',
  '..KGYGGK..',
  '...KGGK...',
  '...KGWK...',
  '...KKKK...',
];

// =========================================================================
// TYRANID HORMAGAUNT (16x16) — Fast melee scythe rusher (facing right)
// =========================================================================
const GAUNT_0 = [
  '.......KKKKK....',
  '......KMMPPpK...',
  '....KKMPpPPpK...',
  '...KMPpNNEPK....',
  '..KMpPNNnNKK....',
  '.KPPpPNNnnNRKK..',
  'KppPPNNnNNKRRK..',
  '.KKpKNNnnK.KrRK.',
  '....KNNnK...KK..',
  '...KNNK.KNK.....',
  '..KnnK...KnK....',
  '.KRRK.....KRK...',
  '.KKK.......KK...',
  '................',
  '................',
  '................',
];

const GAUNT_1 = [
  '................',
  '.......KKKKK....',
  '......KMMPPpK...',
  '....KKMPpPPpK...',
  '...KMPpNNEPK....',
  '..KMpPNNnNKK....',
  '.KPPpPNNnnNKK...',
  'KppPPNNnNNKRRK..',
  '.KKpKNNnnK.KRRK.',
  '....KNNnK...KrK.',
  '..KNNK..KNK..KK.',
  '.KnnK....KnK....',
  '.KRK......KRK...',
  '.KK........KK...',
  '................',
  '................',
];

// =========================================================================
// TYRANID TERMAGANT (16x16) — Acid fleshborer spitter (facing right)
// =========================================================================
const TERMAGANT_0 = [
  '......KKKKKK....',
  '.....KMMPPPpK...',
  '....KMPpPNEPK...',
  '...KMPAApNNKK...',
  '..KPPaaPNNnKK...',
  '.KppPPNNnnKAAK..',
  '.KKpKNNnNNKAWAK.',
  '....KNNnnK.KaaK.',
  '....KNNK.K..KK..',
  '...KnnK..KNK....',
  '..KRRK....KnK...',
  '..KKK......KRK..',
  '...........KK...',
  '................',
  '................',
  '................',
];

const TERMAGANT_1 = [
  '......KKKKKK....',
  '.....KMMPPPpK...',
  '....KMPpPNEPK...',
  '...KMPaApNNKK...',
  '..KPPAApNNnKK...',
  '.KppPPNNnnKAWK..',
  '.KKpKNNnNNKAAAK.',
  '....KNNnnK.KaaK.',
  '...KNNK..K..KK..',
  '..KnnK....KNK...',
  '..KRK......KnK..',
  '..KK.......KRK..',
  '...........KK...',
  '................',
  '................',
  '................',
];

// =========================================================================
// TYRANID WARRIOR (20x20) — Heavy synapse beast (horned crest + boneswords)
// =========================================================================
const WARRIOR_0 = [
  '....KKK......KKK....',
  '...KMMMK....KMMMK...',
  '...KMPpMK..KMpPMK...',
  '....KPPpKKKKpPPK....',
  '...KMPpPNNNNPpPMK...',
  '...KPPNENnnNENPPK...',
  '..KMPpPNNWWNNPpPMK..',
  '.KRRKPPpNNNNpPPKRRK.',
  'KWRrKppPNNNNPppKrRWK',
  'KWRK.KKPNNNNPKK.KRWK',
  'KrK..KAAKnnKAAK..KrK',
  '.K..KAWAKnnKAWAK..K.',
  '....KaaK.KK.KaaK....',
  '.....KKKNNNNKKK.....',
  '......KNNKKNNK......',
  '.....KnnK..KnnK.....',
  '....KRRK....KRRK....',
  '....KKK......KKK....',
  '....................',
  '....................',
];

const WARRIOR_1 = [
  '....................',
  '....KKK......KKK....',
  '...KMMMK....KMMMK...',
  '...KMPpMK..KMpPMK...',
  '....KPPpKKKKpPPK....',
  '...KMPpPNNNNPpPMK...',
  '...KPPNENnnNENPPK...',
  '..KMPpPNNWWNNPpPMK..',
  '.KRRKPPpNNNNpPPKRRK.',
  'KrRWKppPNNNNPppKWRrK',
  '.KRWK.KPNNNNPK.KWRK.',
  '..KrK.KaAKnKAaK.KrK.',
  '...K.KAAAKnKAAAK.K..',
  '.....KaaK..KaaK.....',
  '......KKKNNNKK......',
  '.....KNNK..KNNK.....',
  '....KnnK....KnnK....',
  '...KRRK......KRRK...',
  '...KKK........KKK...',
  '....................',
];

// =========================================================================
// 8-BIT PICKUPS, PROJECTILES, MUZZLE FLASH & 3-FRAME PIXEL EXPLOSION
// =========================================================================
const MEDKIT = [
  '..KKKKKKK..',
  '.KWWWWWWWK.',
  'KWWWWRWWWWK',
  'KWWWWRWWWWK',
  'KWWRRRRRWWK',
  'KWWWWRWWWWK',
  'KWWWWRWWWWK',
  'KGGGGGGGGGK',
  '.KKKKKKKKK.',
  '...........',
  '...........',
];

const AMMO_CRATE = [
  '..KKKKKKK..',
  '.KhhhhhhhK.',
  'KhCCCCCCCcK',
  'KhCYYYYYCcK',
  'KhCYyYyYCcK',
  'KhCYYYYYCcK',
  'KcCCCCCCCcK',
  'KcccccccccK',
  '.KKKKKKKKK.',
  '...........',
  '...........',
];

const MUZZLE_FLASH = [
  '..YY..',
  '.YWWY.',
  'YWWWWY',
  'OYYYYO',
  '.YWWY.',
  '..OO..',
];

const ACID_0 = [
  '.KKK.',
  'KAAAK',
  'KAWAK',
  'KaAaK',
  '.KKK.',
];

const ACID_1 = [
  '.KKK.',
  'KaAaK',
  'KAAWK',
  'KAAaK',
  '.KKK.',
];

const BOOM_0 = [
  '...WW...',
  '..WWWW..',
  '.WWYYWW.',
  'WWYWWYWW',
  'WWYWWYWW',
  '.WWYYWW.',
  '..WWWW..',
  '...WW...',
];

const BOOM_1 = [
  '.O.YY.O.',
  'O.YWWY.O',
  '.YW..WY.',
  'YW....WY',
  'YW....WY',
  '.YW..WY.',
  'O.YWWY.O',
  '.O.YY.O.',
];

const BOOM_2 = [
  '.O....O.',
  '........',
  '..O..O..',
  '........',
  '........',
  '..O..O..',
  '........',
  '.O....O.',
];

// =========================================================================
// 16x16 8-BIT SPACE HULK / OUTPOST TILE SET
// =========================================================================
const TILE_FLOOR_A = [
  '0000000000000000',
  '0222222222222221',
  '0231111111111321',
  '0211111111111121',
  '0211111111111121',
  '0211111221111121',
  '0211111221111121',
  '0211111111111121',
  '0211111111111121',
  '0211111111111121',
  '0211111111111121',
  '0211111111111121',
  '0211111111111121',
  '0231111111111321',
  '0211111111111111',
  '0111111111111111',
];

const TILE_FLOOR_B = [
  '0000000000000000',
  '0222222222222221',
  '0231111111111321',
  '0211121111211121',
  '0211211112111121',
  '0211111111111121',
  '0211111111111121',
  '0211111111111121',
  '0211111111111121',
  '0211111211111121',
  '0211112111111121',
  '0211111111111121',
  '0211111111111121',
  '0231111111111321',
  '0211111111111111',
  '0111111111111111',
];

const TILE_GRATE = [
  '0000000000000000',
  '0333333333333330',
  '0355677655677630',
  '0322222222222230',
  '0355677655677630',
  '0322222222222230',
  '0355555555555530',
  '0322222222222230',
  '0355677655677630',
  '0322222222222230',
  '0355677655677630',
  '0322222222222230',
  '0355555555555530',
  '0333333333333330',
  '0222222222222220',
  '0000000000000000',
];

const TILE_WALL_TOP = [
  '5555555555555555',
  '3444444444444443',
  '3222222222222223',
  '3233333333333323',
  '3231111111111323',
  '3231411111141323',
  '3231111111111323',
  '3231111111111323',
  '3231411111141323',
  '3231111111111323',
  '3222222222222223',
  '0000000000000000',
  '8885558885558885',
  '8855588855588855',
  '0000000000000000',
  '5555555555555555',
];

const TILE_WALL_SIDE = [
  '5342222222222435',
  '5321111111111235',
  '5321411111141235',
  '5321111111111235',
  '5322222222222235',
  '5000000000000005',
  '5342222222222435',
  '5321111111111235',
  '5321111111111235',
  '5321411111141235',
  '5322222222222235',
  '5000000000000005',
  '5342222222222435',
  '5321111111111235',
  '5321111111111235',
  '5000000000000005',
];

const TILE_WALL_BOTTOM = [
  '5555555555555555',
  '0000000000000000',
  '8885558885558885',
  '8855588855588855',
  '0000000000000000',
  '3444444444444443',
  '3222222222222223',
  '3233333333333323',
  '3231411111141323',
  '3231111111111323',
  '3231111111111323',
  '3231411111141323',
  '3233333333333323',
  '3222222222222223',
  '0000000000000000',
  '5555555555555555',
];

const TILE_VENT_0 = [
  'KKKKKKKKKKKKKKKK',
  'K33339999993333K',
  'K399pP5555Pp993K',
  'K39p555PP555p93K',
  'K9p55P5555P55p9K',
  'K955555AA555559K',
  'K955P5AAAA5P559K',
  'K95555A55A55559K',
  'K95555A55A55559K',
  'K955P5AAAA5P559K',
  'K955555AA555559K',
  'K9p55P5555P55p9K',
  'K39p555PP555p93K',
  'K399pP5555Pp993K',
  'K33339999993333K',
  'KKKKKKKKKKKKKKKK',
];

const TILE_VENT_1 = [
  'KKKKKKKKKKKKKKKK',
  'K33339999993333K',
  'K399pM5555Mp993K',
  'K39p555MM555p93K',
  'K9p55M5AA5M55p9K',
  'K95555AWWA55559K',
  'K955M5WAAW5M559K',
  'K9555A5555A5559K',
  'K9555A5555A5559K',
  'K955M5WAAW5M559K',
  'K95555AWWA55559K',
  'K9p55M5AA5M55p9K',
  'K39p555MM555p93K',
  'K399pM5555Mp993K',
  'K33339999993333K',
  'KKKKKKKKKKKKKKKK',
];

// 24x16 Armored Munitorum Cover Crate
const CRATE_SPRITE = [
  'KKKKKKKKKKKKKKKKKKKKKKKK',
  'K4444444444444444444444K',
  'K4Y333333333333333333Y4K',
  'K4322222222222222222234K',
  'K432111111Y11Y111111234K',
  'K43211111Y1111Y11111234K',
  'K432111111YYYY111111234K',
  'K4322222222222222222234K',
  'K4Y333333333333333333Y4K',
  'K3333333333333333333333K',
  'K2222222222222222222222K',
  'K2188811888118881188812K',
  'K2118881188811888118812K',
  'K1111111111111111111111K',
  'K0000000000000000000000K',
  'KKKKKKKKKKKKKKKKKKKKKKKK',
];

export const RAW_SPRITES = {
  SCOUT_SIDE_0, SCOUT_SIDE_1,
  SCOUT_DOWN_0, SCOUT_DOWN_1,
  SCOUT_UP_0, SCOUT_UP_1,
  BOLTER_E, BOLTER_NE, BOLTER_SE, BOLTER_N, BOLTER_S,
  GAUNT_0, GAUNT_1,
  TERMAGANT_0, TERMAGANT_1,
  WARRIOR_0, WARRIOR_1,
  MEDKIT, AMMO_CRATE,
  MUZZLE_FLASH, ACID_0, ACID_1,
  BOOM_0, BOOM_1, BOOM_2,
  TILE_FLOOR_A, TILE_FLOOR_B, TILE_GRATE,
  TILE_WALL_TOP, TILE_WALL_SIDE, TILE_WALL_BOTTOM,
  TILE_VENT_0, TILE_VENT_1,
  CRATE_SPRITE,
};

export function createSpriteSheet() {
  return {
    scout: {
      side: bakeAnim(SCOUT_SIDE_0, SCOUT_SIDE_1),
      down: bakeAnim(SCOUT_DOWN_0, SCOUT_DOWN_1),
      up: bakeAnim(SCOUT_UP_0, SCOUT_UP_1),
    },
    bolter: {
      e: bakeSprite(BOLTER_E),
      ne: bakeSprite(BOLTER_NE),
      se: bakeSprite(BOLTER_SE),
      n: bakeSprite(BOLTER_N),
      s: bakeSprite(BOLTER_S),
    },
    hormagaunt: bakeAnim(GAUNT_0, GAUNT_1),
    termagant: bakeAnim(TERMAGANT_0, TERMAGANT_1),
    warrior: bakeAnim(WARRIOR_0, WARRIOR_1),
    medkit: bakeSprite(MEDKIT),
    ammo: bakeSprite(AMMO_CRATE),
    muzzle: bakeSprite(MUZZLE_FLASH),
    acid: [bakeSprite(ACID_0), bakeSprite(ACID_1)],
    boom: [bakeSprite(BOOM_0), bakeSprite(BOOM_1), bakeSprite(BOOM_2)],
    tiles: {
      floorA: bakeSprite(TILE_FLOOR_A),
      floorB: bakeSprite(TILE_FLOOR_B),
      grate: bakeSprite(TILE_GRATE),
      wallTop: bakeSprite(TILE_WALL_TOP),
      wallSide: bakeSprite(TILE_WALL_SIDE),
      wallBottom: bakeSprite(TILE_WALL_BOTTOM),
      vent: [bakeSprite(TILE_VENT_0), bakeSprite(TILE_VENT_1)],
      crate: bakeSprite(CRATE_SPRITE),
    },
  };
}
