// 16-Bit Multi-Tone Grimdark Palette (SNES / Sega Genesis / Amiga Alien Breed style)
export const PALETTE = {
  // Outlines & deep shadows
  K: '#080910', // Ink outline
  D: '#121624', // Deep shadow slate

  // Space Marine Scout — 4-shade Ultramarine cobalt + 4-shade camo cloak + 4-shade gold
  b: '#11285c', // Cobalt deep shadow
  B: '#224fa8', // Cobalt base
  u: '#3d7cf0', // Cobalt lit mid
  L: '#8cc4ff', // Specular blue highlight
  W: '#f4f8ff', // Crisp white specular

  c: '#1f3018', // Camo deep fold
  C: '#39542b', // Camo olive mid
  h: '#5f8243', // Camo lit ridge
  H: '#91b565', // Camo highlight speck

  s: '#9c6443', // Skin shadow
  S: '#d99c72', // Skin mid
  f: '#f7c9a6', // Skin highlight

  y: '#734a14', // Gold deep shadow
  Y: '#c28625', // Gold mid
  I: '#f5c747', // Gold bright
  i: '#fff4a3', // Gold specular

  v: '#167a42', // Visor dark
  V: '#3df57d', // Visor glow
  e: '#b8ffd2', // Visor bright glint

  // Gunmetal & Steel (5-shade ramp)
  '0': '#0d111a', // Abyss / recess
  '1': '#182030', // Steel dark
  '2': '#263247', // Steel base
  '3': '#3a4b66', // Steel mid
  '4': '#5a6f91', // Steel highlight
  '5': '#8fa6c9', // Chrome specular

  // Hazard, Fire & Industrial Pipes
  '6': '#5c2614', // Rust dark
  '7': '#a8441e', // Copper pipe mid
  '8': '#eb7d2d', // Reactor / fire orange
  '9': '#ffd447', // Hazard yellow / fire core
  o: '#ff511c', // Hot ember red-orange

  // Tyranids — Hive Fleet Leviathan + Space Hulk Genestealer indigo/magenta
  p: '#381252', // Chitin deep purple
  P: '#6b2496', // Chitin mid violet
  m: '#a845db', // Chitin bright violet
  M: '#eb8cff', // Chitin specular lavender

  n: '#8c7554', // Bone shadow
  N: '#ccb58d', // Bone mid
  q: '#f2e4c4', // Bone highlight

  r: '#6e1022', // Crimson deep
  R: '#c92039', // Crimson mid
  t: '#ff475c', // Crimson bright
  T: '#ff9ca6', // Talon specular edge

  a: '#21690d', // Bio-acid dark
  A: '#55c71a', // Bio-acid mid
  g: '#a8ff33', // Bio-acid bright
  G: '#e8ff99', // Bio-acid core

  j: '#1c2b66', // Genestealer chitin dark indigo
  J: '#3552b8', // Genestealer chitin mid blue
  x: '#6284f0', // Genestealer chitin highlight
  X: '#a6c0ff', // Genestealer specular

  E: '#fff042', // Predator eye yellow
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

function bakeAnim(frames) {
  return {
    frames: frames.map((f) => bakeSprite(f)),
    flash: frames.map((f) => bakeSprite(f, '#fff8e6')),
  };
}

// =========================================================================
// 16-BIT SPACE MARINE SCOUT (20x20) — Multi-shade cobalt carapace + camo cloak
// =========================================================================
const SCOUT_SIDE_0 = [
  '......KKKKKKKK......',
  '.....KHHhCCccCK.....',
  '....KhHCCCcSSfK.....',
  '....KhCCCSvVeWK.....',
  '....KCCcCssSSfK.....',
  '...KcCKKLLuuBBKK....',
  '..KcChKLLuuIBBBK....',
  '..KcChKLuuBiIBbK....',
  '..KccCKuBBBIuBbK....',
  '..KccCKBBBBBBbbK....',
  '...KccKbbBBbbKK.....',
  '....KKK33yy33K......',
  '.....KuuBK.KuuK.....',
  '.....KBBbK.KBBbK....',
  '.....KbbK...KbbK....',
  '....K344K...K344K...',
  '....K122K...K122K...',
  '....KKKK.....KKKK...',
  '....................',
  '....................',
];

const SCOUT_SIDE_1 = [
  '....................',
  '......KKKKKKKK......',
  '.....KHHhCCccCK.....',
  '....KhHCCCcSSfK.....',
  '....KhCCCSvVeWK.....',
  '....KCCcCssSSfK.....',
  '...KcCKKLLuuBBKK....',
  '..KcChKLLuuIBBBK....',
  '.KccChKLuuBiIBbK....',
  '.KccCCKuBBBIuBbK....',
  '..KccCKBBBBBBbbK....',
  '...KK.K33yy33K......',
  '....KuuBK...KuuK....',
  '....KbbK.....KbbK...',
  '...K344K.....K344K..',
  '...K122K.....K122K..',
  '...KKKK.......KKKK..',
  '....................',
  '....................',
  '....................',
];

const SCOUT_DOWN_0 = [
  '.....KKKKKKKKKK.....',
  '....KHHhCCCCccCK....',
  '....KhCCSSSSfCCK....',
  '....KCCSvVeVvCCK....',
  '....KCCsSSSSsCCK....',
  '...KLLuBYYYYBuLLK...',
  '..KLLuuBIiiIBuuLLK..',
  '..KLuuBBIyyIBBuuLK..',
  '..KuuBBBBBBBBBBuuK..',
  '..KcKbbBBBBBBbbKcK..',
  '...KKK333yy333KKK...',
  '.....KuuBKKBuuK.....',
  '.....KBBbKKbBBK.....',
  '.....KbbBKKBbbK.....',
  '.....KbbK..KbbK.....',
  '....K344K..K443K....',
  '....K122K..K221K....',
  '....KKKK....KKKK....',
  '....................',
  '....................',
];

const SCOUT_DOWN_1 = [
  '....................',
  '.....KKKKKKKKKK.....',
  '....KHHhCCCCccCK....',
  '....KhCCSSSSfCCK....',
  '....KCCSvVeVvCCK....',
  '....KCCsSSSSsCCK....',
  '...KLLuBYYYYBuLLK...',
  '..KLLuuBIiiIBuuLLK..',
  '..KLuuBBIyyIBBuuLK..',
  '..KuuBBBBBBBBBBuuK..',
  '..KcKbbBBBBBBbbKcK..',
  '...KKK333yy333KKK...',
  '....KuuBK..KBuuK....',
  '....KBBbK..KbBBK....',
  '....K344K..K443K....',
  '....K122K..K221K....',
  '....KKKK....KKKK....',
  '....................',
  '....................',
  '....................',
];

const SCOUT_UP_0 = [
  '.....KKKKKKKKKK.....',
  '....KHHhCCCCccCK....',
  '....KhHhCCCCcccK....',
  '...KLLChCCCCChLLK...',
  '..KLLuChhCCChhuLLK..',
  '..KLuuChH33HhCuuLK..',
  '..KuuBCh3443hCBuuK..',
  '..KBBbCh3223hCbBBK..',
  '..KbbKChhCCChhKbbK..',
  '...KKKChCCCCChKKK...',
  '....KcCccCCccCcK....',
  '.....KccCCCCccK.....',
  '.....KBBbKKbBBK.....',
  '.....KbbK..KbbK.....',
  '....K344K..K443K....',
  '....K122K..K221K....',
  '....KKKK....KKKK....',
  '....................',
  '....................',
  '....................',
];

const SCOUT_UP_1 = [
  '....................',
  '.....KKKKKKKKKK.....',
  '....KHHhCCCCccCK....',
  '....KhHhCCCCcccK....',
  '...KLLChCCCCChLLK...',
  '..KLLuChhCCChhuLLK..',
  '..KLuuChH33HhCuuLK..',
  '..KuuBCh3443hCBuuK..',
  '..KBBbCh3223hCbBBK..',
  '..KbbKChhCCChhKbbK..',
  '...KKKChCCCCChKKK...',
  '....KcCccCCccCcK....',
  '....KBBbK..KbBBK....',
  '....K344K..K443K....',
  '....K122K..K221K....',
  '....KKKK....KKKK....',
  '....................',
  '....................',
  '....................',
  '....................',
];

// =========================================================================
// 16-BIT PRIMARIS REIVER PHOBOS ARMOUR (20x20) — Skull Mask Helmet + Stealth Phobos Plate
// =========================================================================
const REIVER_SIDE_0 = [
  '......KKKKKKKK......',
  '.....K12344321K.....',
  '....K123qqqqq21K....',
  '....K12qKVeqKq1K....',
  '....K12qqqKqKq1K....',
  '...K45KKLLuuBBKK....',
  '..K453KLLuuIBBBK....',
  '..K321KLuB2211bK....',
  '..K121KuB23421bK....',
  '..KKKKKB123211bK....',
  '.....K12bb12bbKK....',
  '.....KK33yy33KK.....',
  '.....K12BK.K12K.....',
  '.....KBBbK.KBBbK....',
  '.....K12K...K12K....',
  '....K344K...K344K...',
  '....K122K...K122K...',
  '....KKKK.....KKKK...',
  '....................',
  '....................',
];

const REIVER_SIDE_1 = [
  '....................',
  '......KKKKKKKK......',
  '.....K12344321K.....',
  '....K123qqqqq21K....',
  '....K12qKVeqKq1K....',
  '....K12qqqKqKq1K....',
  '...K45KKLLuuBBKK....',
  '..K453KLLuuIBBBK....',
  '..K321KLuB2211bK....',
  '..K121KuB23421bK....',
  '..KKKKKB123211bK....',
  '.....KK33yy33KK.....',
  '....K12BK...K12K....',
  '....K12K.....K12K...',
  '...K344K.....K344K..',
  '...K122K.....K122K..',
  '...KKKK.......KKKK..',
  '....................',
  '....................',
  '....................',
];

const REIVER_DOWN_0 = [
  '.....KKKKKKKKKK.....',
  '....K1234444321K....',
  '....K12qqqqqq21K....',
  '....K1qKVeVeKq1K....',
  '....K1qqqKKqqq1K....',
  '...KLLu1qKqKq1uLLK..',
  '..KLLuuB2II2BuuLLK..',
  '..KLuuB12yy21BuuLK..',
  '..KuuB12344321BuuK..',
  '..K12K12211221K21K..',
  '...KKK333II333KKK...',
  '.....K12BKKB21K.....',
  '.....KBBbKKbBBK.....',
  '.....K12BKKB21K.....',
  '.....K12K..K21K.....',
  '....K344K..K443K....',
  '....K122K..K221K....',
  '....KKKK....KKKK....',
  '....................',
  '....................',
];

const REIVER_DOWN_1 = [
  '....................',
  '.....KKKKKKKKKK.....',
  '....K1234444321K....',
  '....K12qqqqqq21K....',
  '....K1qKVeVeKq1K....',
  '....K1qqqKKqqq1K....',
  '...KLLu1qKqKq1uLLK..',
  '..KLLuuB2II2BuuLLK..',
  '..KLuuB12yy21BuuLK..',
  '..KuuB12344321BuuK..',
  '..K12K12211221K21K..',
  '...KKK333II333KKK...',
  '....K12BK..KB21K....',
  '....KBBbK..KbBBK....',
  '....K344K..K443K....',
  '....K122K..K221K....',
  '....KKKK....KKKK....',
  '....................',
  '....................',
  '....................',
];

const REIVER_UP_0 = [
  '.....KKKKKKKKKK.....',
  '....K1234444321K....',
  '....K1233333321K....',
  '..KKLL12344321LLKK..',
  '.K54LLu345543uLL45K.',
  '.K43Luu342243uuL34K.',
  '..KKuuB345543BuuKK..',
  '..KBBb13222231bBBK..',
  '..K12K12344321K21K..',
  '...KKK12211221KKK...',
  '.....K333yy333K.....',
  '.....K12BKKB21K.....',
  '.....KBBbKKbBBK.....',
  '.....K12K..K21K.....',
  '....K344K..K443K....',
  '....K122K..K221K....',
  '....KKKK....KKKK....',
  '....................',
  '....................',
  '....................',
];

const REIVER_UP_1 = [
  '....................',
  '.....KKKKKKKKKK.....',
  '....K1234444321K....',
  '....K1233333321K....',
  '..KKLL12344321LLKK..',
  '.K54LLu345543uLL45K.',
  '.K43Luu342243uuL34K.',
  '..KKuuB345543BuuKK..',
  '..KBBb13222231bBBK..',
  '..K12K12344321K21K..',
  '...KKK12211221KKK...',
  '.....K333yy333K.....',
  '....K12BK..KB21K....',
  '....K344K..K443K....',
  '....K122K..K221K....',
  '....KKKK....KKKK....',
  '....................',
  '....................',
  '....................',
  '....................',
];

// =========================================================================
// 16-BIT PRIMARIS MK-X TACTICUS POWER ARMOUR (20x20)
// Iconic cobalt helmet, fiery crimson lenses, gold-trimmed pauldrons & power pack!
// =========================================================================
const TACTICUS_SIDE_0 = [
  '......KKKKKKKK......',
  '.....KLLuuBBBBK.....',
  '....KLuuBBb55BK.....',
  '....KuuBBtT45WK.....',
  '....KBBbbB343BK.....',
  '..K45KKIILLuuIIK....',
  '.K453KILuuBBuuIK....',
  '.K342KIuuBIIBuIK....',
  '.K232KuuBBiiBBbK....',
  '..KKKBBBBBBBBbbK....',
  '.....KbbBIIbbbKK....',
  '.....KKB3II3BKK.....',
  '.....KLuBK.KLuK.....',
  '.....KBBbK.KBBbK....',
  '.....KbbK...KbbK....',
  '....KuBBK...KuBBK...',
  '....KbbBK...KbbBK...',
  '....KKKK.....KKKK...',
  '....................',
  '....................',
];

const TACTICUS_SIDE_1 = [
  '....................',
  '......KKKKKKKK......',
  '.....KLLuuBBBBK.....',
  '....KLuuBBb55BK.....',
  '....KuuBBtT45WK.....',
  '....KBBbbB343BK.....',
  '..K45KKIILLuuIIK....',
  '.K453KILuuBBuuIK....',
  '.K342KIuuBIIBuIK....',
  '.K232KuuBBiiBBbK....',
  '..KKKBBBBBBBBbbK....',
  '.....KKB3II3BKK.....',
  '....KLuBK...KLuK....',
  '....KbbK.....KbbK...',
  '...KuBBK.....KuBBK..',
  '...KbbBK.....KbbBK..',
  '...KKKK.......KKKK..',
  '....................',
  '....................',
  '....................',
];

const TACTICUS_DOWN_0 = [
  '.....KKKKKKKKKK.....',
  '....KLLuuuuuuBBK....',
  '....KLuuBBBBuuBK....',
  '....KuKtTBBTtKuK....',
  '....KBB455554BBK....',
  '..KKIIuB3443BuIIKK..',
  '.KIILuuBIiiIBuuLIIK.',
  '.KILuuBBIyyIBBuuLIK.',
  '.KIuuBBBBBBBBBBuuIK.',
  '..KIIKbbBBBBbbKIIK..',
  '...KKKB33II33BKKK...',
  '.....KLuBKKBuLK.....',
  '.....KBBbKKbBBK.....',
  '.....KuuBKKBuuK.....',
  '.....KbbK..KbbK.....',
  '....KuBBK..KBBuK....',
  '....KbbBK..KBbbK....',
  '....KKKK....KKKK....',
  '....................',
  '....................',
];

const TACTICUS_DOWN_1 = [
  '....................',
  '.....KKKKKKKKKK.....',
  '....KLLuuuuuuBBK....',
  '....KLuuBBBBuuBK....',
  '....KuKtTBBTtKuK....',
  '....KBB455554BBK....',
  '..KKIIuB3443BuIIKK..',
  '.KIILuuBIiiIBuuLIIK.',
  '.KILuuBBIyyIBBuuLIK.',
  '.KIuuBBBBBBBBBBuuIK.',
  '..KIIKbbBBBBbbKIIK..',
  '...KKKB33II33BKKK...',
  '....KLuBK..KBuLK....',
  '....KBBbK..KbBBK....',
  '....KuBBK..KBBuK....',
  '....KbbBK..KBbbK....',
  '....KKKK....KKKK....',
  '....................',
  '....................',
  '....................',
];

const TACTICUS_UP_0 = [
  '.....KKKKKKKKKK.....',
  '....KLLuuuuuuBBK....',
  '....KLuuBBBBuuBK....',
  '.KKKIIuBBBBBBuIIKKK.',
  'K54KIILu34543uLIIK45',
  'K43KILuB34243BuLIK34',
  '.KKKIuuB34543BuuIKKK',
  '..KIIBBb32223bBBIIK.',
  '..KbbKBB34443BBKbbK.',
  '...KKKbbBBBBbbKKK...',
  '.....KB33II33BK.....',
  '.....KLuBKKBuLK.....',
  '.....KBBbKKbBBK.....',
  '.....KbbK..KbbK.....',
  '....KuBBK..KBBuK....',
  '....KbbBK..KBbbK....',
  '....KKKK....KKKK....',
  '....................',
  '....................',
  '....................',
];

const TACTICUS_UP_1 = [
  '....................',
  '.....KKKKKKKKKK.....',
  '....KLLuuuuuuBBK....',
  '....KLuuBBBBuuBK....',
  '.KKKIIuBBBBBBuIIKKK.',
  'K54KIILu34543uLIIK45',
  'K43KILuB34243BuLIK34',
  '.KKKIuuB34543BuuIKKK',
  '..KIIBBb32223bBBIIK.',
  '..KbbKBB34443BBKbbK.',
  '...KKKbbBBBBbbKKK...',
  '.....KB33II33BK.....',
  '....KLuBK..KBuLK....',
  '....KuBBK..KBBuK....',
  '....KbbBK..KBbbK....',
  '....KKKK....KKKK....',
  '....................',
  '....................',
  '....................',
  '....................',
];

// =========================================================================
// 16-BIT WEAPON SPRITES (Bolter, Astartes Shotgun, Stalker Sniper)
// =========================================================================
const BOLTER_E = [
  '............',
  '.KKKKKKKKKK.',
  'K345II4445WK',
  'K2343333344K',
  'K1222344221K',
  '.KKK23KKKKK.',
  '....K12K....',
  '....KKKK....',
];
const BOLTER_NE = [
  '.......KKKK.',
  '......K45WK.',
  '.....K3444K.',
  '....K4II3K..',
  '...K3443K...',
  '..K2322K....',
  '.K121KK.....',
  '.KKKK.......',
];
const BOLTER_SE = [
  '.KKKK.......',
  '.K121KK.....',
  '..K2322K....',
  '...K3443K...',
  '....K4II3K..',
  '.....K3444K.',
  '......K45WK.',
  '.......KKKK.',
];
const BOLTER_N = [
  '....KKKK....',
  '....K4WK....',
  '...K3443K...',
  '...K4II4K...',
  '...K3443K...',
  '...K2332K...',
  '...K1221K...',
  '....KKKK....',
];
const BOLTER_S = [
  '....KKKK....',
  '...K1221K...',
  '...K2332K...',
  '...K3443K...',
  '...K4II4K...',
  '...K3443K...',
  '....K4WK....',
  '....KKKK....',
];

// Astartes Shotgun (chunkier pump barrel + crimson grip stripe)
const SHOTGUN_E = [
  '............',
  '.KKKKKKKKKKK',
  'K455444455WK',
  'K3RR3333444K',
  'K2rr2677622K',
  '.KKKK6776KK.',
  '.....KKKK...',
  '............',
];
const SHOTGUN_NE = [
  '.......KKKKK',
  '......K455WK',
  '.....K4444K.',
  '....K3367K..',
  '...K3RR6K...',
  '..K2rr2K....',
  '.K12KKK.....',
  '.KKKK.......',
];
const SHOTGUN_SE = [
  '.KKKK.......',
  '.K12KKK.....',
  '..K2rr2K....',
  '...K3RR6K...',
  '....K3367K..',
  '.....K4444K.',
  '......K455WK',
  '.......KKKKK',
];
const SHOTGUN_N = [
  '...KKKKKK...',
  '...K455WK...',
  '...K3443K...',
  '...K6776K...',
  '...K3RR3K...',
  '...K2rr2K...',
  '....KKKK....',
  '............',
];
const SHOTGUN_S = [
  '............',
  '....KKKK....',
  '...K2rr2K...',
  '...K3RR3K...',
  '...K6776K...',
  '...K3443K...',
  '...K455WK...',
  '...KKKKKK...',
];

// Stalker Sniper Rifle (long sleek barrel + glowing emerald scope)
const SNIPER_E = [
  '....KKKK........',
  '...K3VV4K.......',
  '.KKKKKKKKKKKKKKK',
  'K2344444444555WK',
  'K12233333322222K',
  '.KKKK12KKKKKKKKK',
  '.....KK.........',
  '................',
];
const SNIPER_NE = [
  '..........KK',
  '.........K5W',
  '........K45K',
  '.....KKK44K.',
  '....KVV34K..',
  '...K3443K...',
  '..K232KK....',
  '.K12KK......',
  '.KKK........',
  '............',
];
const SNIPER_SE = [
  '............',
  '.KKK........',
  '.K12KK......',
  '..K232KK....',
  '...K3443K...',
  '....KVV34K..',
  '.....KKK44K.',
  '........K45K',
  '.........K5W',
  '..........KK',
];
const SNIPER_N = [
  '...KK...',
  '...KWK..',
  '...K5K..',
  '...K4K..',
  '..K44K..',
  '.KV34K..',
  '.KV34K..',
  '..K23K..',
  '..K12K..',
  '...KK...',
];
const SNIPER_S = [
  '...KK...',
  '..K12K..',
  '..K23K..',
  '.KV34K..',
  '.KV34K..',
  '..K44K..',
  '...K4K..',
  '...K5K..',
  '...KWK..',
  '...KK...',
];

// 16-Bit Hand Flamer (compact gunmetal frame + crimson Promethium canister + glowing pilot flame!)
const FLAMER_E = [
  '............',
  '.KKKKKKKKK..',
  'K234444549oK',
  'K123334438KK',
  '.KKKRttRKK..',
  '...KRRrRK...',
  '...KKKKKK...',
  '............',
];
const FLAMER_NE = [
  '......KKKK..',
  '.....K459oK.',
  '....K3448K..',
  '...K234KK...',
  '..K123RttK..',
  '.KKK2KRRrK..',
  '....KKKKKK..',
  '............',
];
const FLAMER_SE = [
  '............',
  '....KKKKKK..',
  '.KKK2KRRrK..',
  '..K123RttK..',
  '...K234KK...',
  '....K3448K..',
  '.....K459oK.',
  '......KKKK..',
];
const FLAMER_N = [
  '....KKK.....',
  '...Ko94K....',
  '...K854K....',
  '...K443KK...',
  '..K343KRtK..',
  '..K232KRrK..',
  '...K12KKK...',
  '....KK......',
];
const FLAMER_S = [
  '....KK......',
  '...K12KKK...',
  '..K232KRrK..',
  '..K343KRtK..',
  '...K443KK...',
  '...K854K....',
  '...Ko94K....',
  '....KKK.....',
];

// 16-Bit Astartes Combat Knife (heavy mono-edged steel blade + golden crossguard + black grip)
const KNIFE_E = [
  '............',
  '....KKKKKKKK',
  '.KKKIK5555WK',
  'K122IK4445WK',
  '.KKKIK333KK.',
  '....KKKKK...',
  '............',
  '............',
];
const KNIFE_NE = [
  '........KKKK',
  '.......K55WK',
  '......K455K.',
  '.....K344K..',
  '...KKI33K...',
  '..K22IKK....',
  '.K12KK......',
  '.KKK........',
];
const KNIFE_SE = [
  '.KKK........',
  '.K12KK......',
  '..K22IKK....',
  '...KKI33K...',
  '.....K344K..',
  '......K455K.',
  '.......K55WK',
  '........KKKK',
];
const KNIFE_N = [
  '....KK......',
  '...KWWK.....',
  '...K55K.....',
  '...K45K.....',
  '...K34K.....',
  '..KIIIIK....',
  '...K22K.....',
  '...K11K.....',
  '....KK......',
];
const KNIFE_S = [
  '....KK......',
  '...K11K.....',
  '...K22K.....',
  '..KIIIIK....',
  '...K34K.....',
  '...K45K.....',
  '...K55K.....',
  '...KWWK.....',
  '....KK......',
];

// 16-Bit Dual Combat Knives (twin staggered mono-edged blades + crossed icon for HUD/Armoury)
const DUAL_KNIFE_E = [
  '...KKKKKKKK.',
  'KKKIK55555WK',
  'K12IK4445WKK',
  '.KKKIK333KK.',
  '...KKKKKKKK.',
  'KKKIK55555WK',
  'K12IK4445WKK',
  '.KKKIK333KK.',
];
const DUAL_KNIFE_NE = [
  '......KKKK..',
  '.....K555WK.',
  '....K455WKKK',
  '...KI34K55WK',
  '..K2IKK455K.',
  '.K12KKI34K..',
  '.KKK.K2IK...',
  '.....K12K...',
  '.....KKK....',
];
const DUAL_KNIFE_SE = [
  '.....KKK....',
  '.....K12K...',
  '.KKK.K2IK...',
  '.K12KKI34K..',
  '..K2IKK455K.',
  '...KI34K55WK',
  '....K455WKKK',
  '.....K555WK.',
  '......KKKK..',
];
const DUAL_KNIFE_N = [
  '..KK....KK..',
  '.KWWK..KWWK.',
  '.K55K..K55K.',
  '.K45K..K45K.',
  '.K34K..K34K.',
  'KIIIIKKIIIIK',
  '.K22K..K22K.',
  '.K11K..K11K.',
  '..KK....KK..',
];
const DUAL_KNIFE_S = [
  '..KK....KK..',
  '.K11K..K11K.',
  '.K22K..K22K.',
  'KIIIIKKIIIIK',
  '.K34K..K34K.',
  '.K45K..K45K.',
  '.K55K..K55K.',
  '.KWWK..KWWK.',
  '..KK....KK..',
];
const DUAL_KNIFE_ICON = [
  'KKK......KKK',
  'KW5K....K5WK',
  '.K54K..K45K.',
  '..K43KK34K..',
  '...KI55IK...',
  '..K2IKKI2K..',
  '.K12K..K21K.',
  '.KKK....KKK.',
];

// =========================================================================
// 16-BIT TYRANIDS (Hormagaunt 18x18, Termagant 18x18, Genestealer 20x20, Warrior 26x26)
// =========================================================================
const GAUNT_0 = [
  '.......KKKKKK.....',
  '......KMMmPPpK....',
  '.....KMmPPppPK....',
  '....KMPpPqqEPK....',
  '...KMPpPqqNNKK....',
  '..KmPPpqNNNnnKTKK.',
  '.KPPppqNNnNNKttRK.',
  'KppPpKNNnnNK.KtRRK',
  '.KKp.KNNnNK...KrRK',
  '.....KNNNK.....KK.',
  '....KqqNK.KNK.....',
  '...KNNnK...KnK....',
  '..KnnK......KnK...',
  '..KRRK......KRRK..',
  '.KttK........KttK.',
  '.KKK..........KKK.',
  '..................',
  '..................',
];

const GAUNT_1 = [
  '..................',
  '.......KKKKKK.....',
  '......KMMmPPpK....',
  '.....KMmPPppPK....',
  '....KMPpPqqEPK....',
  '...KMPpPqqNNKK....',
  '..KmPPpqNNNnnKKK..',
  '.KPPppqNNnNNKTtRK.',
  'KppPpKNNnnNK.KttRK',
  '.KKp.KNNnNK...KtRK',
  '....KqqNK..KNK.KK.',
  '...KNNnK....KnK...',
  '..KnnK.......KRK..',
  '.KttK........KttK.',
  '.KKK..........KKK.',
  '..................',
  '..................',
  '..................',
];

const TERMAGANT_0 = [
  '......KKKKKKK.....',
  '.....KMMmPPPpK....',
  '....KMmPppqEPK....',
  '...KMPpgAgqNNK....',
  '..KPPpaAApqNnKK...',
  '.KppPPqNNnnKAAgK..',
  '.KKpPKNNnNNKAGgGK.',
  '....KNNnnNK.KaaAK.',
  '....KqqNK.K..KKK..',
  '...KNNnK..KNK.....',
  '..KnnK.....KnK....',
  '..KRRK......KRK...',
  '..KKK.......KKK...',
  '..................',
  '..................',
  '..................',
  '..................',
  '..................',
];

const TERMAGANT_1 = [
  '..................',
  '......KKKKKKK.....',
  '.....KMMmPPPpK....',
  '....KMmPppqEPK....',
  '...KMPpAgAqNNK....',
  '..KPPpgGGpqNnKK...',
  '.KppPPqNNnnKAGgK..',
  '.KKpPKNNnNNKAggGK.',
  '....KNNnnNK.KaaAK.',
  '...KqqNK..K..KKK..',
  '..KNNnK....KNK....',
  '..KRRK......KnK...',
  '..KKK.......KRK...',
  '............KKK...',
  '..................',
  '..................',
  '..................',
  '..................',
];

// Iconic Space Hulk Genestealer (20x20) — Ribbed magenta cranium + royal blue chitin + 4 rending claws!
const STEALER_0 = [
  '......KKKKKKKK......',
  '.....KMMmmPmmMK.....',
  '....KMmPmmPmmPMK....',
  '...KMPppMMmPppPMK...',
  '...KPPmEmPmmEmPPK...',
  '..KxxJJmPPmJJxxK....',
  '.KXXJJjJMMJjJJXXK...',
  'KTtKKJjjJJjjJKKtTK..',
  'KtRK.KJJjjJJK.KRtK..',
  '.KK.KTtKJJKTtK.KK...',
  '...KtRKJjjJKRtK.....',
  '....KK.KJJJK.KK.....',
  '......KJJjJJK.......',
  '.....KJJj.jJJK......',
  '....KjjK...KjjK.....',
  '...KRRK.....KRRK....',
  '...KttK.....KttK....',
  '...KKK.......KKK....',
  '....................',
  '....................',
];

const STEALER_1 = [
  '....................',
  '......KKKKKKKK......',
  '.....KMMmmPmmMK.....',
  '....KMmPmmPmmPMK....',
  '...KMPppMMmPppPMK...',
  '...KPPmEmPmmEmPPK...',
  '..KxxJJmPPmJJxxK....',
  '.KXXJJjJMMJjJJXXK...',
  'KRtKKJjjJJjjJKKtRK..',
  '.KTtKKJJjjJJKKtTK...',
  '..KKKTtKJJKTtKKK....',
  '....KRtKJjjJtRK.....',
  '.....KKKJJJKKK......',
  '......KJJ.JJK.......',
  '.....KjjK.KjjK......',
  '....KRRK...KRRK.....',
  '...KttK.....KttK....',
  '...KKK.......KKK....',
  '....................',
  '....................',
];

// Towering 26x26 16-Bit Tyranid Warrior — Horned Leviathan crest + boneswords + venom cannons
const WARRIOR_0 = [
  '.....KKKK........KKKK.....',
  '....KMMmMK......KMmMMK....',
  '....KMmPpMK....KMpPmMK....',
  '.....KPPppKKKKKKppPPK.....',
  '....KMMpPPqqqqqqPPpMMK....',
  '...KMmPPpqNqqqqNqpPPmMK...',
  '...KPPppqNEKnnKENqppPPK...',
  '..KMMpPPqqNNWWNNqqPPpMMK..',
  '.KTTKPPppqNNNNNNqppPPKTTK.',
  'KTttKppPPqqNNNNqqPPppKttTK',
  'KtRRK.KKPPqNNNNqPPKK.KRRtK',
  'KrRK...KPPpNNNNpPPK...KRrK',
  '.KK...KAAgKnnnnKgAAK...KK.',
  '.....KAGggKnnnnKggGAK.....',
  '.....KaaAAKnnnnKAAaaK.....',
  '......KKKKqqNNqqKKKK......',
  '........KqqNNNNqqK........',
  '.......KqqNKKKKNqqK.......',
  '......KNNnK....KnNNK......',
  '.....KnnNK......KNnnK.....',
  '.....KRRK........KRRK.....',
  '....KttRK........KRttK....',
  '....KKKK..........KKKK....',
  '..........................',
  '..........................',
  '..........................',
];

const WARRIOR_1 = [
  '..........................',
  '.....KKKK........KKKK.....',
  '....KMMmMK......KMmMMK....',
  '....KMmPpMK....KMpPmMK....',
  '.....KPPppKKKKKKppPPK.....',
  '....KMMpPPqqqqqqPPpMMK....',
  '...KMmPPpqNqqqqNqpPPmMK...',
  '...KPPppqNEKnnKENqppPPK...',
  '..KMMpPPqqNNWWNNqqPPpMMK..',
  '.KttKPPppqNNNNNNqppPPKttK.',
  'KRttKppPPqqNNNNqqPPppKttRK',
  '.KRRtKKKPPqNNNNqPPKKKtRRK.',
  '..KrRK.KPPpNNNNpPPK.KRrK..',
  '...KK..KaAKnnnnKAaK..KK...',
  '......KAGgKnnnnKgGAK......',
  '......KaaAKnnnnKAaaK......',
  '.......KKKqqNNqqKKK.......',
  '........KqqNNNNqqK........',
  '.......KNNnKKKKnNNK.......',
  '......KnnNK....KNnnK......',
  '.....KRRK........KRRK.....',
  '....KttRK........KRttK....',
  '....KKKK..........KKKK....',
  '..........................',
  '..........................',
  '..........................',
];

// Heavy 22x20 16-Bit Barbgaunt — Hunched Leviathan bio-artillery organism with massive Barblauncher cannon
const BARBGAUNT_0 = [
  '......................',
  '.....KKKKKKKKK........',
  '....KMMmmPPppPK.......',
  '...KMmPppPrrRtPK......',
  '..KPPppPPtR9oRtKK.....',
  '.KppPPpPPtRo9RRttKKKK.',
  '.KPKPPqqqKRRttto99tRK.',
  '..KKKqqNEKppPPtttRRtK.',
  '...KqqNNnKPPPppPPrrKK.',
  '..KqqNNnnKKKKKKKppK...',
  '..KqNNnnNqqqNNnK.KK...',
  '..KnnNNnnNNnnnK.......',
  '...KnnNKKKnnNK........',
  '...KnnK...KnnK........',
  '..KRRK.....KRRK.......',
  '..KrRK.....KRrK.......',
  '..KKK.......KKK.......',
  '......................',
  '......................',
  '......................',
];

const BARBGAUNT_1 = [
  '......................',
  '......................',
  '.....KKKKKKKKK........',
  '....KMMmmPPppPK.......',
  '...KMmPppPrrtRPK......',
  '..KPPppPPtRo9RtKK.....',
  '.KppPPpPPtR9oRRttKKKK.',
  '.KPKPPqqqKRRttot99tRK.',
  '..KKKqqNEKppPPtttRRtK.',
  '...KqqNNnKPPPppPPrrKK.',
  '..KqqNNnnKKKKKKKppK...',
  '..KqNNnnNqqqNNnK.KK...',
  '..KnnNNnnNNnnnK.......',
  '...KnnNKKKnnNK........',
  '....KnnK.KnnK.........',
  '....KRRK.KRRK.........',
  '....KrRK.KRrK.........',
  '....KKK...KKK.........',
  '......................',
  '......................',
];

// =========================================================================
// 16-BIT PICKUPS, PROMETHIUM BARREL, GRENADE, PROJECTILES & 5-FRAME EXPLOSION
// =========================================================================
const MEDKIT = [
  '..KKKKKKKKK..',
  '.KWWWWWWWWWK.',
  'KW555555555WK',
  'KW555Rt5555WK',
  'KW555Rt5555WK',
  'KW5RRRRtt55WK',
  'KW555Rr5555WK',
  'KW555Rr5555WK',
  'K44444444444K',
  'K22222222222K',
  '.KKKKKKKKKKK.',
];

const AMMO_CRATE = [
  '..KKKKKKKKK..',
  '.KHHHHHHHHHK.',
  'KHCCCCCCCCcHK',
  'KHCIIIIIiIcHK',
  'KHCIIyIyIIcHK',
  'KHCIYYYYYIcHK',
  'KhCCCCCCCCcHK',
  'KccCCCCCCCccK',
  'K11111111111K',
  '.KKKKKKKKKKK.',
];

// 11x11 Collectable Tyranid Xenos Skull (violet chitin crest, ivory skull, hollow sockets, fangs)
const TYRANID_SKULL = [
  '...KKKKK...',
  '..KMmPmMK..',
  '.KPqqqqqPK.',
  '.KqqqqqqqK.',
  '.KqKKqKKqK.',
  '.KqqqKqqqK.',
  '..KqqNqqK..',
  '..KqKqKqK..',
  '...KqNqK...',
  '....KKK....',
  '...........',
];

// 14x18 Explosive Promethium Fuel Barrel (shoot to detonate!)
const BARREL = [
  '...KKKKKKKK...',
  '..K45544443K..',
  '.K3333333332K.',
  '.K1111111111K.',
  '.KRttRRRRRRrK.',
  '.KRttRRRRRRrK.',
  '.K1111111111K.',
  '.KRt991199RrK.',
  '.KRt199119RrK.',
  '.KRttRRRRRRrK.',
  '.K1111111111K.',
  '.KRttRRRRRRrK.',
  '.KRttRRRRRRrK.',
  '.K1111111111K.',
  '.K2222222221K.',
  '..K11111111K..',
  '...KKKKKKKK...',
  '..............',
];

const GRENADE = [
  '..KKK..',
  '.K393K.',
  'KChhhCK',
  'KCcCcCK',
  'KChhhCK',
  '.KcccK.',
  '..KKK..',
];

const MUZZLE_FLASH = [
  '...99...',
  '..9WW9..',
  '.9WWWW9.',
  '89WWWW98',
  '889WW988',
  '.899998.',
  '..8oo8..',
  '...oo...',
];

const ACID_0 = [
  '.KKKK.',
  'KAAgAK',
  'KAGWGK',
  'KaAgAK',
  'KaaAAK',
  '.KKKK.',
];

const ACID_1 = [
  '.KKKK.',
  'KaAAaK',
  'KAgGGK',
  'KAGWAK',
  'KAAgaK',
  '.KKKK.',
];

// Heavy 8x8 Barbgaunt bio-artillery shell (pulsing crimson-amber spore barb)
const BARB_0 = [
  '..KKKK..',
  '.KRttRK.',
  'KRto9tRK',
  'Kto9W9tK',
  'KRt9o9RK',
  'KrRttRrK',
  '.KrrrrK.',
  '..KKKK..',
];

const BARB_1 = [
  '..KKKK..',
  '.KrrrrK.',
  'KrRtoRrK',
  'KRt9o9RK',
  'Kto9W9tK',
  'KRto9tRK',
  '.KRttRK.',
  '..KKKK..',
];

// 5-frame 16-bit fiery fireball explosion (16x16)
const BOOM_0 = [
  '......WWWW......',
  '....WWWWWWWW....',
  '...WW999999WW...',
  '..WW9WWWWWW9WW..',
  '.WW9WWWWWWWW9WW.',
  '.W9WWWWWWWWWW9W.',
  'WW9WWWWWWWWWW9WW',
  'WW9WWWWWWWWWW9WW',
  'WW9WWWWWWWWWW9WW',
  'WW9WWWWWWWWWW9WW',
  '.W9WWWWWWWWWW9W.',
  '.WW9WWWWWWWW9WW.',
  '..WW9WWWWWW9WW..',
  '...WW999999WW...',
  '....WWWWWWWW....',
  '......WWWW......',
];

const BOOM_1 = [
  '....oo8888oo....',
  '..oo89999998oo..',
  '.o8999WWWW9998o.',
  '.o89WWWWWWWW98o.',
  'o89WW99WW99WW98o',
  'o89W99WWWW99W98o',
  '89WW9WWWWWW9WW98',
  '89WWWWWWWWWWWW98',
  '89WWWWWWWWWWWW98',
  '89WW9WWWWWW9WW98',
  'o89W99WWWW99W98o',
  'o89WW99WW99WW98o',
  '.o89WWWWWWWW98o.',
  '.o8999WWWW9998o.',
  '..oo89999998oo..',
  '....oo8888oo....',
];

const BOOM_2 = [
  '...rroo88oorr...',
  '..ro89988998or..',
  '.ro8998oo8998or.',
  'ro898o....o898or',
  'o898o..99..o898o',
  'o88o..9WW9..o88o',
  '88o...W99W...o88',
  '88o...9oo9...o88',
  '88o...9oo9...o88',
  '88o...W99W...o88',
  'o88o..9WW9..o88o',
  'o898o..99..o898o',
  'ro898o....o898or',
  '.ro8998oo8998or.',
  '..ro89988998or..',
  '...rroo88oorr...',
];

const BOOM_3 = [
  '..22..rrrr..22..',
  '.232.rroorr.232.',
  '.22.ro8888or.22.',
  '...ro8o..o8or...',
  '..ro8o....o8or..',
  '.rro........orr.',
  '.ro..23..32..or.',
  '.ro..32..23..or.',
  '.ro..32..23..or.',
  '.ro..23..32..or.',
  '.rro........orr.',
  '..ro8o....o8or..',
  '...ro8o..o8or...',
  '.22.ro8888or.22.',
  '.232.rroorr.232.',
  '..22..rrrr..22..',
];

const BOOM_4 = [
  '..11........11..',
  '.1221..11..1221.',
  '..11..1221..11..',
  '.......11.......',
  '..11........11..',
  '.121........121.',
  '................',
  '................',
  '................',
  '................',
  '.121........121.',
  '..11........11..',
  '.......11.......',
  '..11..1221..11..',
  '.1221..11..1221.',
  '..11........11..',
];

// =========================================================================
// 24x24 16-BIT SPACE HULK / IMPERIUM OUTPOST TILESET (Multi-shade beveled metal!)
// =========================================================================
const TILE_FLOOR_A = [
  '000000000000000000000000',
  '033333333333333333333320',
  '034222222222222222222420',
  '032421111111111111124220',
  '032211111111111111112220',
  '032111112222222211111220',
  '032111121111111121111220',
  '032111121111111121111220',
  '032111121122221121111220',
  '032111121121121121111220',
  '032111121121121121111220',
  '032111121122221121111220',
  '032111121111111121111220',
  '032111121111111121111220',
  '032111112222222211111220',
  '032211111111111111112220',
  '032421111111111111124220',
  '032222222222222222222220',
  '032221111111111111122220',
  '032221111111111111122220',
  '032421111111111111124220',
  '032222222222222222222210',
  '021111111111111111111110',
  '000000000000000000000000',
];

const TILE_FLOOR_B = [
  '000000000000000000000000',
  '033333333333333333333320',
  '034222222222222222222420',
  '032421111111111111124220',
  '032211121111112111112220',
  '032111211111121111111220',
  '032111111111111111111220',
  '032111111111111111111220',
  '032111111111111121111220',
  '032111111111111211111220',
  '032111111111111111111220',
  '032111111111111111111220',
  '032111111111111111111220',
  '032111121111111111111220',
  '032111211111111111111220',
  '032211111111111111112220',
  '032421111111111111124220',
  '032222222222222222222220',
  '032221111111111111122220',
  '032221111111111111122220',
  '032421111111111111124220',
  '032222222222222222222210',
  '021111111111111111111110',
  '000000000000000000000000',
];

const TILE_GRATE = [
  '000000000000000000000000',
  '044444444444444444444430',
  '043222222222222222222330',
  '042006788760067887600230',
  '042006789860067898600230',
  '042333333333333333333230',
  '042111111111111111111230',
  '042006788760067887600230',
  '042006789860067898600230',
  '042333333333333333333230',
  '042111111111111111111230',
  '042000000000000000000230',
  '042006788760067887600230',
  '042333333333333333333230',
  '042111111111111111111230',
  '042006789860067898600230',
  '042006788760067887600230',
  '042333333333333333333230',
  '042111111111111111111230',
  '042000000000000000000230',
  '043222222222222222222330',
  '033333333333333333333320',
  '022222222222222222222210',
  '000000000000000000000000',
];

const TILE_WALL_TOP = [
  '000000000000000000000000',
  '455555555555555555555554',
  '433333333333333333333334',
  '434444444444444444444434',
  '434222222222222222222434',
  '434252111111111111252434',
  '434221111222222111122434',
  '434211112333333211112434',
  '434211112311113211112434',
  '434211112311113211112434',
  '434211112222222211112434',
  '434221111111111111122434',
  '434252111111111111252434',
  '434222222222222222222434',
  '433333333333333333333334',
  '222222222222222222222222',
  '000000000000000000000000',
  '999900009999000099990000',
  '999000099990000999900009',
  '990000999900009999000099',
  '000000000000000000000000',
  '111111111111111111111111',
  '000000000000000000000000',
  '000000000000000000000000',
];

const TILE_WALL_BOTTOM = [
  '000000000000000000000000',
  '000000000000000000000000',
  '999900009999000099990000',
  '999000099990000999900009',
  '990000999900009999000099',
  '000000000000000000000000',
  '455555555555555555555554',
  '433333333333333333333334',
  '434444444444444444444434',
  '434222222222222222222434',
  '434252111111111111252434',
  '434221111222222111122434',
  '434211112333333211112434',
  '434211112311113211112434',
  '434211112222222211112434',
  '434221111111111111122434',
  '434252111111111111252434',
  '434222222222222222222434',
  '433333333333333333333334',
  '222222222222222222222222',
  '111111111111111111111111',
  '111111111111111111111111',
  '000000000000000000000000',
  '000000000000000000000000',
];

const TILE_WALL_SIDE = [
  '045322222222222222223540',
  '043211111111111111112340',
  '043215211111111112512340',
  '043211111222222111112340',
  '043211111211112111112340',
  '043222222222222222222340',
  '022222222222222222222220',
  '000000000000000000000000',
  '045322222222222222223540',
  '043211111111111111112340',
  '043215211111111112512340',
  '043211111222222111112340',
  '043211111211112111112340',
  '043222222222222222222340',
  '022222222222222222222220',
  '000000000000000000000000',
  '045322222222222222223540',
  '043211111111111111112340',
  '043215211111111112512340',
  '043211111222222111112340',
  '043211111211112111112340',
  '043222222222222222222340',
  '022222222222222222222220',
  '000000000000000000000000',
];

// 24x24 Animated Organic Tyranid Bio-Breach Pit
const TILE_VENT_0 = [
  'KKKKKKKKKKKKKKKKKKKKKKKK',
  'K444333ppPPPPPpp3334444K',
  'K4332ppPPm000mPPpp23334K',
  'K33ppPP0000P0000PPpp333K',
  'K3pPP000pP000Pp000PPp33K',
  'KpPP000P00aaa00P000PPp2K',
  'KpP00p00aaAAAaa00p00Pp2K',
  'KP00000aAAgAgAAa00000P2K',
  'KP00P0aAgA000AgAa0P00P2K',
  'KP0000aAA00000AAa0000P2K',
  'KP0000aAg00000gAa0000P2K',
  'KP00P0aAA00000AAa0P00P2K',
  'KP00P0aAA00000AAa0P00P2K',
  'KP0000aAg00000gAa0000P2K',
  'KP0000aAA00000AAa0000P2K',
  'KP00P0aAgA000AgAa0P00P2K',
  'KP00000aAAgAgAAa00000P2K',
  'KpP00p00aaAAAaa00p00Pp2K',
  'KpPP000P00aaa00P000PPp2K',
  'K3pPP000pP000Pp000PPp33K',
  'K33ppPP0000P0000PPpp333K',
  'K4332ppPPm000mPPpp23334K',
  'K444333ppPPPPPpp3334444K',
  'KKKKKKKKKKKKKKKKKKKKKKKK',
];

const TILE_VENT_1 = [
  'KKKKKKKKKKKKKKKKKKKKKKKK',
  'K444333ppPPMMPpp3334444K',
  'K4332ppPMm000mMPpp23334K',
  'K33ppPM0000M0000MPpp333K',
  'K3pPM000mM0a0Mm000MPp33K',
  'KpPM000M0aAAAa0M000MPp2K',
  'KpM00m00AAgggAA00m00Mp2K',
  'KM00000AggGGggGA00000M2K',
  'KM00M0AgGW000WGgA0M00M2K',
  'KM0000AgG00000GgA0000M2K',
  'KM0000AgW00000WgA0000M2K',
  'KM00M0AgG00000GgA0M00M2K',
  'KM00M0AgG00000GgA0M00M2K',
  'KM0000AgW00000WgA0000M2K',
  'KM0000AgG00000GgA0000M2K',
  'KM00M0AgGW000WGgA0M00M2K',
  'KM00000AggGGggGA00000M2K',
  'KpM00m00AAgggAA00m00Mp2K',
  'KpPM000M0aAAAa0M000MPp2K',
  'K3pPM000mM0a0Mm000MPp33K',
  'K33ppPM0000M0000MPpp333K',
  'K4332ppPMm000mMPpp23334K',
  'K444333ppPPMMPpp3334444K',
  'KKKKKKKKKKKKKKKKKKKKKKKK',
];

// 32x22 16-Bit Armored Munitorum Barricade Crate (beveled 3D top + hazard stripes + gold clasps)
const CRATE_SPRITE = [
  'KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK',
  'K555555555555555555555555555555K',
  'K544444444444444444444444444445K',
  'K54II3333333333333333333333II45K',
  'K54Iy3222222222222222222223yI45K',
  'K543222111111111111111111222345K',
  'K5432111111I11111111I1111112345K',
  'K543211111II111II111II111112345K',
  'K5432111111IIIIIIIIII1111112345K',
  'K543211111111IyyyyI111111112345K',
  'K543222111111111111111111222345K',
  'K54Iy3222222222222222222223yI45K',
  'K54II3333333333333333333333II45K',
  'K444444444444444444444444444444K',
  'K333333333333333333333333333333K',
  'K221111111111111111111111111122K',
  'K219999000999900099990009999012K',
  'K210999900099990009999000999012K',
  'K210099990009999000999900099012K',
  'K211111111111111111111111111112K',
  'K111111111111111111111111111111K',
  'KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK',
];

// =========================================================================
// GLORIA-X CRUISER HUB SHIP ASSETS (16-Bit Ship Bulkhead, Armoury, Employment, Drop Pad)
// =========================================================================
// 24x24 Armored Viewport Hull Wall (transparent '.' window opening shows live scrolling starfield!)
const TILE_SHIP_WINDOW = [
  '000000000000000000000000',
  '455555555555555555555554',
  '433333333333333333333334',
  '43252KKKKKKKKKKKKKK25234',
  '4322K..............K2234',
  '4322K..............K2234',
  '4322K..............K2234',
  '4322K..............K2234',
  '4322K..............K2234',
  '4322K..............K2234',
  '4322K..............K2234',
  '4322K..............K2234',
  '4322K..............K2234',
  '43252KKKKKKKKKKKKKK25234',
  '433333333333333333333334',
  '222222222222222222222222',
  '000000000000000000000000',
  '344444444444444444444443',
  '322222222222222222222223',
  '321111111111111111111123',
  '000000000000000000000000',
  '111111111111111111111111',
  '000000000000000000000000',
  '000000000000000000000000',
];

// 32x22 Mechanicus Armoury Counter & Weapon Rack
const ARMOURY_BENCH = [
  'KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK',
  'K544444444444444444444444444445K',
  'K4RRRrr444444444444444444rrRRR4K',
  'K4RttR32222222222222222223RttR4K',
  'K4333321K455II45K1K4555WK233334K',
  'K4322221K3443344K1K3RR44K222234K',
  'K43211111KKKKKKK111KKKKK1111234K',
  'K432111111111111111111111111234K',
  'K432222222222222222222222222234K',
  'K4II333333333333333333333333II4K',
  'K333333333333333333333333333333K',
  'K222222222222222222222222222222K',
  'K21RRttRR11119999991111RRttRR12K',
  'K21RRrrRR1119IIiiII9111RRrrRR12K',
  'K211111111111999999111111111112K',
  'K211111111111111111111111111112K',
  'K111111111111111111111111111111K',
  'KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK',
];

// 32x18 Imperial Employment / Strategium Cogitator Desk
const EMPLOY_DESK = [
  'KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK',
  'K544444444444444444444444444445K',
  'K4II333333333333333333333333II4K',
  'K43222KKKKKKK222222KKKKKKK22234K',
  'K4322K0vVVVv0K2qq2K0vVVVv0K2234K',
  'K4322K0VeeVV0K2qN2K0VeVVv0K2234K',
  'K4322K0vVVVv0K2qq2K0vVVVv0K2234K',
  'K43222KKKKKKK222222KKKKKKK22234K',
  'K432222222222222222222222222234K',
  'K4II333333333333333333333333II4K',
  'K333333333333333333333333333333K',
  'K222222222222222222222222222222K',
  'K21yyIIyy11113455431111yyIIyy12K',
  'K211111111111321123111111111112K',
  'K211111111111321123111111111112K',
  'K111111111111111111111111111111K',
  'K111111111111111111111111111111K',
  'KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK',
];

// 18x20 Mechanicus Quartermaster NPC (crimson hood, glowing green bionic eye, brass gear)
const NPC_ARMOURER = [
  '.....KKKKKKKK.....',
  '....KRttRRRRrK....',
  '...KRtRKKKKRrRK...',
  '...KRRK34V5KRRK...',
  '...KRRK32s3KRRK...',
  '..K45KKRRRRKK54K..',
  '.K454KRRRRRRK454K.',
  '.K343KRtRIRtK343K.',
  '..KKKRRRIiRRRKKK..',
  '....KRRRyyRRRK....',
  '....KRtRRRRtRK....',
  '....KRRrrrrRRK....',
  '....KrrRRRRrrK....',
  '...K344KKKK443K...',
  '...K122K..K221K...',
  '...KKKK....KKKK...',
  '..................',
  '..................',
];

// 18x20 Administratum Employment Officer NPC (indigo uniform, brass trim, visor)
const NPC_OFFICER = [
  '.....KKKKKKKK.....',
  '....K12344321K....',
  '....K12IIii21K....',
  '....KKSfSSfSKK....',
  '....KKSVeSSSKK....',
  '...KIIjJJJJjIIK...',
  '..KIIjjJIIJjjIIK..',
  '..KjjJJJyyJJJjjK..',
  '..KjjJJJJJJJJjjK..',
  '...KK333II333KK...',
  '....KjjJKKJjjK....',
  '....KjjJKKJjjK....',
  '....K122KK221K....',
  '...K122K..K221K...',
  '...KKKK....KKKK...',
  '..................',
  '..................',
  '..................',
];

// 40x28 16-Bit Gloria-X Drop-Pod Deployment Launch Pad
const DROP_PAD = [
  'KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK',
  'K99990000999900009999000099990000999900K',
  'K99900009999000099990000999900009999000K',
  'K00000000000000000000000000000000000000K',
  'K04555555555555555555555555555555555540K',
  'K04II333333333333333333333333333333II40K',
  'K04I32222222222211111122222222222223I40K',
  'K0432221111111111vVVv111111111111222340K',
  'K04321111111111vVVeeVVv1111111111112340K',
  'K043211111111vVVeeWWeeVVv11111111112340K',
  'K04321111111vVVeWWVVWWeVVv1111111112340K',
  'K0432111111vVVeWVVeeVVWeVVv111111112340K',
  'K043211111vVVeeVVeWWeeVVeeVV11111112340K',
  'K043211111vVVeWVeWWWWVeWVeVV11111112340K',
  'K043211111vVVeWVeWWWWVeWVeVV11111112340K',
  'K043211111vVVeeVVeWWeeVVeeVV11111112340K',
  'K0432111111vVVeWVVeeVVWeVVv111111112340K',
  'K04321111111vVVeWWVVWWeVVv1111111112340K',
  'K043211111111vVVeeWWeeVVv11111111112340K',
  'K04321111111111vVVeeVVv1111111111112340K',
  'K0432221111111111vVVv111111111111222340K',
  'K04I32222222222211111122222222222223I40K',
  'K04II333333333333333333333333333333II40K',
  'K04555555555555555555555555555555555540K',
  'K00000000000000000000000000000000000000K',
  'K99990000999900009999000099990000999900K',
  'K99900009999000099990000999900009999000K',
  'KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK',
];

export const RAW_SPRITES = {
  SCOUT_SIDE_0, SCOUT_SIDE_1,
  SCOUT_DOWN_0, SCOUT_DOWN_1,
  SCOUT_UP_0, SCOUT_UP_1,
  REIVER_SIDE_0, REIVER_SIDE_1,
  REIVER_DOWN_0, REIVER_DOWN_1,
  REIVER_UP_0, REIVER_UP_1,
  TACTICUS_SIDE_0, TACTICUS_SIDE_1,
  TACTICUS_DOWN_0, TACTICUS_DOWN_1,
  TACTICUS_UP_0, TACTICUS_UP_1,
  BOLTER_E, BOLTER_NE, BOLTER_SE, BOLTER_N, BOLTER_S,
  SHOTGUN_E, SHOTGUN_NE, SHOTGUN_SE, SHOTGUN_N, SHOTGUN_S,
  SNIPER_E, SNIPER_NE, SNIPER_SE, SNIPER_N, SNIPER_S,
  FLAMER_E, FLAMER_NE, FLAMER_SE, FLAMER_N, FLAMER_S,
  KNIFE_E, KNIFE_NE, KNIFE_SE, KNIFE_N, KNIFE_S,
  DUAL_KNIFE_E, DUAL_KNIFE_NE, DUAL_KNIFE_SE, DUAL_KNIFE_N, DUAL_KNIFE_S, DUAL_KNIFE_ICON,
  GAUNT_0, GAUNT_1,
  TERMAGANT_0, TERMAGANT_1,
  STEALER_0, STEALER_1,
  WARRIOR_0, WARRIOR_1,
  BARBGAUNT_0, BARBGAUNT_1,
  MEDKIT, AMMO_CRATE, TYRANID_SKULL, BARREL, GRENADE,
  MUZZLE_FLASH, ACID_0, ACID_1, BARB_0, BARB_1,
  BOOM_0, BOOM_1, BOOM_2, BOOM_3, BOOM_4,
  TILE_FLOOR_A, TILE_FLOOR_B, TILE_GRATE,
  TILE_WALL_TOP, TILE_WALL_BOTTOM, TILE_WALL_SIDE,
  TILE_VENT_0, TILE_VENT_1,
  CRATE_SPRITE,
  TILE_SHIP_WINDOW, ARMOURY_BENCH, EMPLOY_DESK,
  NPC_ARMOURER, NPC_OFFICER, DROP_PAD,
};

export function createSpriteSheet() {
  return {
    scout: {
      side: bakeAnim([SCOUT_SIDE_0, SCOUT_SIDE_1]),
      down: bakeAnim([SCOUT_DOWN_0, SCOUT_DOWN_1]),
      up: bakeAnim([SCOUT_UP_0, SCOUT_UP_1]),
    },
    reiver: {
      side: bakeAnim([REIVER_SIDE_0, REIVER_SIDE_1]),
      down: bakeAnim([REIVER_DOWN_0, REIVER_DOWN_1]),
      up: bakeAnim([REIVER_UP_0, REIVER_UP_1]),
    },
    tacticus: {
      side: bakeAnim([TACTICUS_SIDE_0, TACTICUS_SIDE_1]),
      down: bakeAnim([TACTICUS_DOWN_0, TACTICUS_DOWN_1]),
      up: bakeAnim([TACTICUS_UP_0, TACTICUS_UP_1]),
    },
    weapons: {
      bolter: {
        e: bakeSprite(BOLTER_E),
        ne: bakeSprite(BOLTER_NE),
        se: bakeSprite(BOLTER_SE),
        n: bakeSprite(BOLTER_N),
        s: bakeSprite(BOLTER_S),
      },
      shotgun: {
        e: bakeSprite(SHOTGUN_E),
        ne: bakeSprite(SHOTGUN_NE),
        se: bakeSprite(SHOTGUN_SE),
        n: bakeSprite(SHOTGUN_N),
        s: bakeSprite(SHOTGUN_S),
      },
      sniper: {
        e: bakeSprite(SNIPER_E),
        ne: bakeSprite(SNIPER_NE),
        se: bakeSprite(SNIPER_SE),
        n: bakeSprite(SNIPER_N),
        s: bakeSprite(SNIPER_S),
      },
      flamer: {
        e: bakeSprite(FLAMER_E),
        ne: bakeSprite(FLAMER_NE),
        se: bakeSprite(FLAMER_SE),
        n: bakeSprite(FLAMER_N),
        s: bakeSprite(FLAMER_S),
      },
      knife: {
        e: bakeSprite(KNIFE_E),
        ne: bakeSprite(KNIFE_NE),
        se: bakeSprite(KNIFE_SE),
        n: bakeSprite(KNIFE_N),
        s: bakeSprite(KNIFE_S),
      },
      dualKnife: {
        e: bakeSprite(DUAL_KNIFE_E),
        ne: bakeSprite(DUAL_KNIFE_NE),
        se: bakeSprite(DUAL_KNIFE_SE),
        n: bakeSprite(DUAL_KNIFE_N),
        s: bakeSprite(DUAL_KNIFE_S),
        icon: bakeSprite(DUAL_KNIFE_ICON),
      },
    },
    hormagaunt: bakeAnim([GAUNT_0, GAUNT_1]),
    termagant: bakeAnim([TERMAGANT_0, TERMAGANT_1]),
    genestealer: bakeAnim([STEALER_0, STEALER_1]),
    warrior: bakeAnim([WARRIOR_0, WARRIOR_1]),
    barbgaunt: bakeAnim([BARBGAUNT_0, BARBGAUNT_1]),
    medkit: bakeSprite(MEDKIT),
    ammo: bakeSprite(AMMO_CRATE),
    skull: bakeSprite(TYRANID_SKULL),
    barrel: bakeSprite(BARREL),
    barrelFlash: bakeSprite(BARREL, '#fff8e6'),
    grenade: bakeSprite(GRENADE),
    muzzle: bakeSprite(MUZZLE_FLASH),
    acid: [bakeSprite(ACID_0), bakeSprite(ACID_1)],
    barb: [bakeSprite(BARB_0), bakeSprite(BARB_1)],
    boom: [
      bakeSprite(BOOM_0),
      bakeSprite(BOOM_1),
      bakeSprite(BOOM_2),
      bakeSprite(BOOM_3),
      bakeSprite(BOOM_4),
    ],
    tiles: {
      floorA: bakeSprite(TILE_FLOOR_A),
      floorB: bakeSprite(TILE_FLOOR_B),
      grate: bakeSprite(TILE_GRATE),
      wallTop: bakeSprite(TILE_WALL_TOP),
      wallBottom: bakeSprite(TILE_WALL_BOTTOM),
      wallSide: bakeSprite(TILE_WALL_SIDE),
      vent: [bakeSprite(TILE_VENT_0), bakeSprite(TILE_VENT_1)],
      crate: bakeSprite(CRATE_SPRITE),
      shipWindow: bakeSprite(TILE_SHIP_WINDOW),
    },
    ship: {
      armouryBench: bakeSprite(ARMOURY_BENCH),
      employDesk: bakeSprite(EMPLOY_DESK),
      armourer: bakeSprite(NPC_ARMOURER),
      officer: bakeSprite(NPC_OFFICER),
      dropPad: bakeSprite(DROP_PAD),
    },
  };
}
