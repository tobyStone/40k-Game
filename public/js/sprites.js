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
    try {
      const oc = new OffscreenCanvas(width, height);
      if (oc.getContext('2d')) return oc;
    } catch {
      // Fallback to HTMLCanvasElement
    }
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

// 16-Bit Primaris Judiciar Portrait (20x20) — Hooded Chaplain cowl, bone skull half-mask & Tempormortis relic
const JUDICIAR_ICON = [
  '.....KKKKKKKKKK.....',
  '....K2333333332K....',
  '...K122111111221K...',
  '...K12KqqqqqqK21K...',
  '...K12KqEqqEqK21K...',
  '...K12KNqKKqNK21K...',
  '....KK1KqKKqK1KK....',
  '..KKII11KKKK11IIKK..',
  '.KIiY211RRRR112YiIK.',
  '.KYI211RRIiRR112IYK.',
  '.K12111rrYYrr11121K.',
  '..K11K11RRRR11K11K..',
  '...KKK12YIIY21KKK...',
  '.....K12KKKK21K.....',
  '.....K12K..K21K.....',
  '....K231K..K132K....',
  '....K121K..K121K....',
  '....KYY1K..K1YYK....',
  '....KKKK....KKKK....',
  '....................',
];

// 16-Bit Absolvor Bolt Pistol (Heavy ornate Chaplain bolt pistol — obsidian, gold trim & crimson seal)
const ABSOLVOR_E = [
  '............',
  '.KKKKKKKKKK.',
  'K12II5555WWK',
  'K1RYY22344WK',
  'K1r112233KK.',
  '.KKK12KKKK..',
  '...K12K.....',
  '...KKKK.....',
];
const ABSOLVOR_NE = [
  '.......KKKK.',
  '......K55WWK',
  '.....K2344WK',
  '....K2II33K.',
  '...K1RYY2K..',
  '..K1r12KK...',
  '.K121KK.....',
  '.KKKK.......',
];
const ABSOLVOR_SE = [
  '.KKKK.......',
  '.K121KK.....',
  '..K1r12KK...',
  '...K1RYY2K..',
  '....K2II33K.',
  '.....K2344WK',
  '......K55WWK',
  '.......KKKK.',
];
const ABSOLVOR_N = [
  '....KKKK....',
  '....KWWK....',
  '...K4554K...',
  '...K2II2K...',
  '...K1RR1K...',
  '...K1YY1K...',
  '...K1221K...',
  '....KKKK....',
];
const ABSOLVOR_S = [
  '....KKKK....',
  '...K1221K...',
  '...K1YY1K...',
  '...K1RR1K...',
  '...K2II2K...',
  '...K4554K...',
  '....KWWK....',
  '....KKKK....',
];

// 16-Bit Executioner Relic Blade (Flat-tipped heavy two-handed Judiciar greatsword)
const RELIC_BLADE_E = [
  '....KKK.........',
  '....KIK.........',
  'KKKKKIKKKKKKKKKK',
  'KR12II5555555WWK',
  'Kr12II3344445WWK',
  'KKKKKIKKKKKKKKKK',
  '....KIK.........',
  '....KKK.........',
];
const RELIC_BLADE_NE = [
  '........KKKK',
  '.......K5WWK',
  '......K55WWK',
  '.....K455WWK',
  '....K4455WK.',
  '...K3445WK..',
  '..KI334WK...',
  '..KII33K....',
  '.K2IIKK.....',
  'KR12KK......',
  'Kr1K........',
  'KKK.........',
];
const RELIC_BLADE_SE = [
  'KKK.........',
  'Kr1K........',
  'KR12KK......',
  '.K2IIKK.....',
  '..KII33K....',
  '..KI334WK...',
  '...K3445WK..',
  '....K4455WK.',
  '.....K455WWK',
  '......K55WWK',
  '.......K5WWK',
  '........KKKK',
];
const RELIC_BLADE_N = [
  '..KKKKKK..',
  '..KWWWWK..',
  '..K555WK..',
  '..K455WK..',
  '..K455WK..',
  '..K445WK..',
  '..K345WK..',
  '..K344WK..',
  '..K344WK..',
  '..K234WK..',
  'KIIIIIIIIK',
  'KKK2222KKK',
  '...K12K...',
  '...KRrK...',
  '...K12K...',
  '...KKKK...',
];
const RELIC_BLADE_S = [
  '...KKKK...',
  '...K12K...',
  '...KRrK...',
  '...K12K...',
  'KKK2222KKK',
  'KIIIIIIIIK',
  '..K234WK..',
  '..K344WK..',
  '..K344WK..',
  '..K345WK..',
  '..K445WK..',
  '..K455WK..',
  '..K455WK..',
  '..K555WK..',
  '..KWWWWK..',
  '..KKKKKK..',
];
const RELIC_BLADE_ICON = [
  '...KKK......',
  '...KIK......',
  'KKKKIKKKKKKK',
  'KR1II5555WWK',
  'Kr1II3345WWK',
  'KKKKIKKKKKKK',
  '...KIK......',
  '...KKK......',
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
// 16-BIT NECRON INCURSION ENEMIES (Living Metal, Blackstone & Gauss Emerald)
// =========================================================================
// Canoptek Scarab Swarm (18x18) — Skittering metallic beetle construct with glowing Gauss core
const SCARAB_0 = [
  '..................',
  '..................',
  '.....KKKKKKKK.....',
  '....K34555543K....',
  '...K2343223432K...',
  '..KK232vVVv232KK..',
  '.K43K2vVeGVv2K34K.',
  '.K3K.K2vVVv2K.K3K.',
  '.KK.K12322321K.KK.',
  '...K43K1221K34K...',
  '..K32K.K11K.K23K..',
  '..K2K.K4334K.K2K..',
  '..KK..K2vV2K..KK..',
  '.....K3K..K3K.....',
  '.....KK....KK.....',
  '..................',
  '..................',
  '..................',
];

const SCARAB_1 = [
  '..................',
  '..................',
  '..................',
  '.....KKKKKKKK.....',
  '....K34555543K....',
  '...K2343223432K...',
  '.KKK232vVgV232KKK.',
  'K432K2vVWeVv2K234K',
  '.KKK.K2vVVv2K.KKK.',
  '..K3K12322321K3K..',
  '..KK.K4K11K4K.KK..',
  '....K32K22K23K....',
  '....KK.KVVK.KK....',
  '.......K..K.......',
  '......KK..KK......',
  '..................',
  '..................',
  '..................',
];

// Necron Warrior (20x20) — Living-metal skeletal legionnaire with glowing Gauss Flayer
const NECRON_WARRIOR_0 = [
  '......KKKKKKKK......',
  '.....K455WW554K.....',
  '....K3454444543K....',
  '....K34KV44VK43K....',
  '....K2344KK4432K....',
  '....KK23444432KK....',
  '...K34K12VV21K43K...',
  '..K342K2vVev2K243K..',
  '..K231K12VV21K132K..',
  '..K221K21vv12KKKKKK.',
  '...KK1K122221K2VVeVK',
  '.....KK211112K3VVVVK',
  '......K232232KKKKKK.',
  '......K34KK43K......',
  '......K23K.K32K.....',
  '.....K23K...K32K....',
  '.....K12K...K21K....',
  '....K332K...K233K...',
  '....KKKK.....KKKK...',
  '....................',
];

const NECRON_WARRIOR_1 = [
  '....................',
  '......KKKKKKKK......',
  '.....K455WW554K.....',
  '....K3454444543K....',
  '....K34Ke44eK43K....',
  '....K2344KK4432K....',
  '....KK23444432KK....',
  '...K34K12VV21K43K...',
  '..K342K2vVGV2K243K..',
  '..K231K12VV21K132K..',
  '..K221K21vv12KKKKKK.',
  '...KK1K122221K2VVeVK',
  '.....KK211112K3VVVVK',
  '......K232232KKKKKK.',
  '.....K34K..K43K.....',
  '....K23K....K32K....',
  '....K12K....K21K....',
  '...K332K....K233K...',
  '...KKKK......KKKK...',
  '....................',
];

// Necron Flayed One (20x20) — Hunched gore-draped stalker with razor flayer claws
const FLAYED_ONE_0 = [
  '......KKKKKKKK......',
  '.....K34555543K.....',
  '....K234rRRr432K....',
  '....K23KV33VK32K....',
  '....K123rKKr321K....',
  '...KKRrr3223rrRKK...',
  '..K45KtRR11RRtK54K..',
  '.K5WWKtR1221RtKWW5K.',
  'K5WtKK2r1VV1r2KKtW5K',
  'KtRK.K12r22r21K.KRtK',
  '.KK..K21RrrR12K..KK.',
  '.....K12122121K.....',
  '.....K23K..K32K.....',
  '....K34K....K43K....',
  '....K23K....K32K....',
  '...K12K......K21K...',
  '...KRRK......KRRK...',
  '...KKK........KKK...',
  '....................',
  '....................',
];

const FLAYED_ONE_1 = [
  '....................',
  '......KKKKKKKK......',
  '.....K34555543K.....',
  '....K234rRRr432K....',
  '....K23Ke33eK32K....',
  '....K123rKKr321K....',
  '...KKRrr3223rrRKK...',
  '.K5WWKtRR11RRtKWW5K.',
  'K5WtKKtR1221RtKKtW5K',
  '.KtRKK2r1VV1r2KKRtK.',
  '..KK.K12r22r21K.KK..',
  '.....K21RrrR12K.....',
  '......K23KK32K......',
  '.....K34K..K43K.....',
  '.....K23K..K32K.....',
  '....K12K....K21K....',
  '....KRRK....KRRK....',
  '....KKK......KKK....',
  '....................',
  '....................',
];

// Necron Immortal (22x20) — Heavily armored shock trooper with twin-barrel Gauss Blaster
const IMMORTAL_0 = [
  '......KKKKKKKKKK......',
  '.....K2345555432K.....',
  '....K123444444321K....',
  '...K123KV3443VK321K...',
  '...K12234KKKK43221K...',
  '..KKYY2344444432YYKK..',
  '.K345Y122vVVv221Y543K.',
  'K34432K1vVeGVv1K23443K',
  'K23321K12vVVv21K12332K',
  'K12211K211vv112KKKKKK.',
  '.KK111K12322321K2VVeVK',
  '...KK2K21222212K22222K',
  '.....KK23222232K2VVeVK',
  '......K343KK343KKKKKK.',
  '......K232K.K232K.....',
  '.....K232K...K232K....',
  '.....K121K...K121K....',
  '....K3432K...K2343K...',
  '....KKKKK.....KKKKK...',
  '......................',
];

const IMMORTAL_1 = [
  '......................',
  '......KKKKKKKKKK......',
  '.....K2345555432K.....',
  '....K123444444321K....',
  '...K123Ke3443eK321K...',
  '...K12234KKKK43221K...',
  '..KKYY2344444432YYKK..',
  '.K345Y122vVVv221Y543K.',
  'K34432K1vVWeVv1K23443K',
  'K23321K12vVVv21K12332K',
  'K12211K211vv112KKKKKK.',
  '.KK111K12322321K2VVeVK',
  '...KK2K21222212K22222K',
  '.....KK23222232K2VVeVK',
  '.....K343K..K343KKKKK.',
  '....K232K....K232K....',
  '....K121K....K121K....',
  '...K3432K....K2343K...',
  '...KKKKK......KKKKK...',
  '......................',
];

// Towering 26x26 Necron Overlord — Golden Pharaoh crown + crackling emerald Warscythe + Resurrection Orb
const OVERLORD_0 = [
  '.....KKKK........KKKK.....',
  '....KIIiYK......KYiIIK....',
  '....KYyIYKKKKKKKKYIyYK....',
  '.....KYYI45555554IYYK.....',
  '....K12II45444454II21K....',
  '...K123yI4KVV44VVK4Iy321K.',
  '...K1223Y444KKKK444Y3221K.',
  '..KIIY223Y44444444Y322YIIK',
  '.KIiIY1121Y2vVVv2Y1211YIiK',
  'KeGGVK12121vVeGVv12121KVeK',
  'KVeGVKK12112vVVv21121KKVGK',
  '.KvvKK.K1211YvvY1121K.KVeK',
  '..KK...K23121YY12132K.KeGK',
  '.......K12122II22121K.KVGK',
  '.......K11221YY12211K.KvvK',
  '......KK221122221122KK.KK.',
  '......K12322111122321K....',
  '......K1232KKKKKK2321K....',
  '.....K2342K......K2432K...',
  '.....K1231K......K1321K...',
  '.....K1211K......K1121K...',
  '....KII321K......K123IIK..',
  '....Kyy111K......K111yyK..',
  '....KKKKKK........KKKKKK..',
  '..........................',
  '..........................',
];

const OVERLORD_1 = [
  '..........................',
  '.....KKKK........KKKK.....',
  '....KIIiYK......KYiIIK....',
  '....KYyIYKKKKKKKKYIyYK....',
  '.....KYYI45555554IYYK.....',
  '....K12II45444454II21K....',
  '...K123yI4Kee44eeK4Iy321K.',
  '...K1223Y444KKKK444Y3221K.',
  '..KIIY223Y44444444Y322YIIK',
  '.KIiIY1121Y2vVVv2Y1211YIiK',
  'KVeGGK12121vVWeVv12121KGeK',
  'KeGGVKK12112vVVv21121KKVGK',
  '.KvvKK.K1211YvvY1121K.KeGK',
  '..KK...K23121YY12132K.KVeK',
  '.......K12122II22121K.KVGK',
  '.......K11221YY12211K.KvvK',
  '......KK221122221122KK.KK.',
  '......K12322111122321K....',
  '.....K2342KKKKKKKK2432K...',
  '....K1231K........K1321K..',
  '....K1211K........K1121K..',
  '...KII321K........K123IIK.',
  '...Kyy111K........K111yyK.',
  '...KKKKKK..........KKKKKK.',
  '..........................',
  '..........................',
];

// =========================================================================
// 16-BIT CHAOS SPACE MARINES & DAEMONS OF KHORNE
// =========================================================================
// Bloodletter of Khorne (20x20) — Horned crimson daemon wielding a blazing Hellblade
const BLOODLETTER_0 = [
  '....KK........KK....',
  '...K12K......K21K...',
  '...K2rKK....KKr2K...',
  '....KrRRKKKKRRrK....',
  '....KRRttRRttRRK....',
  '....KRtKERRKEtRK..KK',
  '....KrRRrKKrRRrK.K9W',
  '....KKrRtRRtRrKKK89K',
  '...KRRKrrRRrrKKo89K.',
  '..KRttKrRRRRrKo8oK..',
  '..KrRK.KRRttRKoRK...',
  '...KK..KrRRRRrKK....',
  '.......KRRrrRRK.....',
  '......KRrK..KrRK....',
  '.....KRRK....KRRK...',
  '.....KrRK....KRrK...',
  '....K12K......K21K..',
  '....KKK........KKK..',
  '....................',
  '....................',
];

const BLOODLETTER_1 = [
  '....................',
  '....KK........KK....',
  '...K12K......K21K...',
  '...K2rKK....KKr2K...',
  '....KrRRKKKKRRrK....',
  '....KRRttRRttRRK.KK.',
  '....KRtKERRKEtRKK9WK',
  '....KrRRrKKrRRrKo89K',
  '....KKrRtRRtRrKK8oK.',
  '...KRRKrrRRrrKKoRK..',
  '..KRttKrRRRRrKKK....',
  '..KrRK.KRRttRRK.....',
  '...KK..KrRRRRrK.....',
  '......KRRrKKrRRK....',
  '.....KRRK....KRRK...',
  '.....KrRK....KRrK...',
  '....K12K......K21K..',
  '....KKK........KKK..',
  '....................',
  '....................',
];

// Flesh Hound of Khorne (20x18) — Swift crimson warp-beast with brass Collar of Khorne
const FLESH_HOUND_0 = [
  '....................',
  '......KK....KK......',
  '.....KrRK..KRrK.....',
  '....KRRtKKKKtRRK....',
  '...KRttRRIIttRRtK...',
  '..KRtRYIIRRYItREK...',
  '.KrRRYYIIRRYIIRWWK..',
  'K1rRRYyRRRRRyYRttK..',
  'KrRRRRRttRRRRtRKK...',
  'KKrRRRRRRRRRRrK.....',
  '..KRRrrRRRRrrRK.....',
  '..KrRK.KKKK.KrRK....',
  '.KRRK........KRRK...',
  '.KrRK........KRrK...',
  '.K12K........K21K...',
  '.KKK..........KKK...',
  '....................',
  '....................',
];

const FLESH_HOUND_1 = [
  '....................',
  '....................',
  '......KK....KK......',
  '.....KrRK..KRrK.....',
  '....KRRtKKKKtRRK....',
  '...KRttRRIIttRRtK...',
  '..KRtRYIIRRYItREK...',
  '.KrRRYYIIRRYIIRWWK..',
  'K1rRRYyRRRRRyYRttK..',
  'KrRRRRRttRRRRtRKK...',
  'KKrRRRRRRRRRRrK.....',
  '..KRRrrRRRRrrRK.....',
  '...KrRK.KK.KrRK.....',
  '...KRRK....KRRK.....',
  '...K12K....K21K.....',
  '...KKK......KKK.....',
  '....................',
  '....................',
];

// Chaos Space Marine (22x22) — Horned Heretic Astartes in crimson & brass power armour with Chaos Bolter
const CHAOS_MARINE_0 = [
  '....KK..........KK....',
  '...K45K........K54K...',
  '...K34KK.KKKK.KK43K...',
  '....KK1KYYIIYYK1KK....',
  '.....K1KRRttRRK1K.....',
  '....K12KRKEERK21K.....',
  '....K12KRRRRRR21K.....',
  '..KKYY1KrrYYrrK1YYKK..',
  '.KYYttRKRRYIYRKRttYYK.',
  'K1YRRtRKRRIIYRKRRtRY1K',
  'K1rRRR1KrrYYrrKKKKKKK.',
  'K11rRR1K12RR21K2345oRK',
  '.KK1111KYYIIYYK12349oK',
  '....KK1K122221KKKKKKK.',
  '......KRRrKKrRRK......',
  '.....KYYtK..KtYYK.....',
  '.....KRRrK..KrRRK.....',
  '.....K121K..K121K.....',
  '....KYYRRK..KRRYYK....',
  '....KKKKK....KKKKK....',
  '......................',
  '......................',
];

const CHAOS_MARINE_1 = [
  '......................',
  '....KK..........KK....',
  '...K45K........K54K...',
  '...K34KK.KKKK.KK43K...',
  '....KK1KYYIIYYK1KK....',
  '.....K1KRRttRRK1K.....',
  '....K12KRKEERK21K.....',
  '....K12KRRRRRR21K.....',
  '..KKYY1KrrYYrrK1YYKK..',
  '.KYYttRKRRYIYRKRttYYK.',
  'K1YRRtRKRRIIYRKRRtRY1K',
  'K1rRRR1KrrYYrrKKKKKKK.',
  'K11rRR1K12RR21K2345oRK',
  '.KK1111KYYIIYYK12349oK',
  '....KK1K122221KKKKKKK.',
  '.....KRRrK..KrRRK.....',
  '....KYYtK....KtYYK....',
  '....KRRrK....KrRRK....',
  '...KYYRRK....KRRYYK...',
  '...KKKKK......KKKKK...',
  '......................',
  '......................',
];

// Khorne Berzerker (22x22) — World Eaters brass bunny-ear crest + revving bloody Chainaxe!
const BERZERKER_0 = [
  '...KKK..........KKK...',
  '..KYIiK........KiIYK..',
  '..KYYIK..KKKK..KIYYK..',
  '...KYYKKYIIIIYKKYYK...',
  '....KKYYRRttRRYYKK....',
  '.....KYKRKEERKYK...KK.',
  '.....KYKRRttRKYK..K5WK',
  '..KKYY1KrrYYrrK1KK4tWK',
  '.KYYttRKRRIiYRKtRK345K',
  'KYYRRtRKRRIIYRKRRK23tK',
  'K1rRRR1KrrYYrrK1KK12K.',
  'K11rRR1K12RR21K12KKK..',
  '.KK1111KYYIIYYK11K....',
  '....KK1K122221K1K.....',
  '......KRRrKKrRRK......',
  '.....KYYtK..KtYYK.....',
  '.....KRRrK..KrRRK.....',
  '.....K121K..K121K.....',
  '....KYYRRK..KRRYYK....',
  '....KKKKK....KKKKK....',
  '......................',
  '......................',
];

const BERZERKER_1 = [
  '......................',
  '...KKK..........KKK...',
  '..KYIiK........KiIYK..',
  '..KYYIK..KKKK..KIYYK..',
  '...KYYKKYIIIIYKKYYK...',
  '....KKYYRRttRRYYKK.KK.',
  '.....KYKRKEERKYK..K5WK',
  '.....KYKRRttRKYKKK4tWK',
  '..KKYY1KrrYYrrKtRK345K',
  '.KYYttRKRRIiYRKRRK23tK',
  'KYYRRtRKRRIIYRK1KK12K.',
  'K1rRRR1KrrYYrrK12KKK..',
  'K11rRR1K12RR21K11K....',
  '.KK1111KYYIIYYK1K.....',
  '.....KRRrKKKKrRRK.....',
  '....KYYtK....KtYYK....',
  '....KRRrK....KrRRK....',
  '...KYYRRK....KRRYYK...',
  '...KKKKK......KKKKK...',
  '......................',
  '......................',
  '......................',
];

// Towering 26x26 Bloodthirster of Khorne — Greater Daemon with bat wings, brass armor & colossal Axe of Khorne!
const BLOODTHIRSTER_0 = [
  '.KKKK................KKKK.',
  'KrrRKK..KK......KK..KKRrrK',
  'KrRRrKKK12K....K21KKKrRRrK',
  'KrRttRKK2rKKKKKKr2KKRttRrK',
  'KKrRRrKKRRttRRttRRKKrRRrKK',
  '.KKrrRKKRtKERRKEtRKKRrrKK.',
  '..KKrRKKrRRrKKrRRrKKRrKK..',
  '...KKKYYKRRRRRRRRKYYKKK...',
  '..KYYIiYKRRYIIYRRKYiIYYK..',
  '.K9oYYYKRRtYIiYtRRKYYYKK..',
  'KW98oKKKrrRYYYYRrrKKK12K..',
  'K98ooK.KRRRRRRRRRRK.K23K..',
  'Ko8oK..KrRRttRRttRK.K12K..',
  '.KKK...KYYIIRRIYYYK..KK...',
  '.......KrrYYIIYYrrK.......',
  '.......KRRrrKKrrRRK.......',
  '......KRRtRK..KRtRRK......',
  '......KrRRK....KRRrK......',
  '.....KRRrK......KrRRK.....',
  '.....KYYK........KYYK.....',
  '....K122K........K221K....',
  '....K111K........K111K....',
  '....KKKK..........KKKK....',
  '..........................',
  '..........................',
  '..........................',
];

const BLOODTHIRSTER_1 = [
  '..........................',
  '.KKKK................KKKK.',
  'KrrRKK..KK......KK..KKRrrK',
  'KrRRrKKK12K....K21KKKrRRrK',
  'KrRttRKK2rKKKKKKr2KKRttRrK',
  'KKrRRrKKRRttRRttRRKKrRRrKK',
  '.KKrrRKKRtKERRKEtRKKRrrKK.',
  '..KKrRKKrRRrKKrRRrKKRrKK..',
  '..K9oKYYKRRRRRRRRKYYKKK...',
  '.KW98oYKRRtYIIYtRRKYiIYYK.',
  'K98ooKKKrrRYIiYRrrKKYYYKK.',
  'Ko8oK..KRRRYYYYRRRK.K12K..',
  '.KKK...KRRRRRRRRRRK.K23K..',
  '.......KYYIIRRIYYYK.K12K..',
  '.......KrrYYIIYYrrK..KK...',
  '......KRRrrKKKKrrRRK......',
  '.....KRRtRK....KRtRRK.....',
  '.....KrRRK......KRRrK.....',
  '....KRRrK........KrRRK....',
  '....KYYK..........KYYK....',
  '...K122K..........K221K...',
  '...K111K..........K111K...',
  '...KKKK............KKKK...',
  '..........................',
  '..........................',
  '..........................',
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

// 11x11 Necron Gauss Core collectible dropped by Necrons (used to requisition Frag Grenades!)
const GAUSS_CORE = [
  '..KKKKKKK..',
  '.K2345432K.',
  '.K12vVv21K.',
  'KK2vVeVv2KK',
  'K1vVeWeVv1K',
  'K2vVeGeVv2K',
  'K1vVeeeVv1K',
  'KK2vVVVv2KK',
  '.K12vvv21K.',
  '.K1234321K.',
  '..KKKKKKK..',
];

// 11x11 Khorne Demon Horns collectible dropped by Chaos mission enemies
const DEMON_HORN = [
  '..K.....K..',
  '.K5K...K5K.',
  'K32K...K23K',
  'K2rK...Kr2K',
  'KrRK...KRrK',
  'KRRtK.KtRRK',
  '.KRttKttRK.',
  '..KRYIYRK..',
  '...KrYrK...',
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

// Heavy 8x8 Necron Overlord Gauss/Tachyon Energy Orb (blazing emerald-white plasma core)
const GAUSS_ORB_0 = [
  '..KKKK..',
  '.KvVVvK.',
  'KvVeeVvK',
  'KVeWWeVK',
  'KVeggeVK',
  'KvVVVVvK',
  '.KvvvvK.',
  '..KKKK..',
];

const GAUSS_ORB_1 = [
  '..KKKK..',
  '.KvvvvK.',
  'KvVggVvK',
  'KVeWWeVK',
  'KVeeeeVK',
  'KvVggVvK',
  '.KvVVvK.',
  '..KKKK..',
];

// Heavy 8x8 Khorne Bloodthirster Warpfire Orb (blazing hellfire crimson-gold plasma)
const WARPFIRE_0 = [
  '..KKKK..',
  '.KroorK.',
  'Kro89orK',
  'Ko89W9oK',
  'Kr8998rK',
  'KRroorRK',
  '.KrrrrK.',
  '..KKKK..',
];

const WARPFIRE_1 = [
  '..KKKK..',
  '.KrrrrK.',
  'KRroorRK',
  'Kr8998rK',
  'Ko89W9oK',
  'Kro89orK',
  '.KroorK.',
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

// 24x24 Animated Necron Eternity Translocation Portal (obsidian blackstone + emerald gauss rings)
const TILE_TOMB_PORTAL_0 = [
  'KKKKKKKKKKKKKKKKKKKKKKKK',
  'K111222111vvvv111222111K',
  'K122111vvVVVVVVvv111221K',
  'K1211vvVV000000VVvv1121K',
  'K211vVV000vVVv000VVv112K',
  'K21vV000vVeeeeVv000Vv12K',
  'K11vV00vVeGGGGev000Vv11K',
  'K1vV00vVeG0000GeVv00Vv1K',
  'K1vV00vVG000000GVv00Vv1K',
  'KvV00vVeG000000GeVv00VvK',
  'KvV00vVG00000000GVv00VvK',
  'KvV00vVe00000000eVv00VvK',
  'KvV00vVe00000000eVv00VvK',
  'KvV00vVG00000000GVv00VvK',
  'KvV00vVeG000000GeVv00VvK',
  'K1vV00vVG000000GVv00Vv1K',
  'K1vV00vVeG0000GeVv00Vv1K',
  'K11vV00vVeGGGGev000Vv11K',
  'K21vV000vVeeeeVv000Vv12K',
  'K211vVV000vVVv000VVv112K',
  'K1211vvVV000000VVvv1121K',
  'K122111vvVVVVVVvv111221K',
  'K111222111vvvv111222111K',
  'KKKKKKKKKKKKKKKKKKKKKKKK',
];

const TILE_TOMB_PORTAL_1 = [
  'KKKKKKKKKKKKKKKKKKKKKKKK',
  'K11122211vVVVVv11222111K',
  'K122111vVVeeeeVVv111221K',
  'K1211vVVee0000eeVVv1121K',
  'K211vVe000eGGe000eVv112K',
  'K21vVe00eGWWWWGe00eVv12K',
  'K11vV00eGWeeeeWGe00Vv11K',
  'K1vV00eGW000000WGe00Vv1K',
  'K1vV00eG00000000Ge00Vv1K',
  'KvV00eGW00000000WGe00VvK',
  'KvV00eG0000000000Ge00VvK',
  'KvV00eW0000000000We00VvK',
  'KvV00eW0000000000We00VvK',
  'KvV00eG0000000000Ge00VvK',
  'KvV00eGW00000000WGe00VvK',
  'K1vV00eG00000000Ge00Vv1K',
  'K1vV00eGW000000WGe00Vv1K',
  'K11vV00eGWeeeeWGe00Vv11K',
  'K21vVe00eGWWWWGe00eVv12K',
  'K211vVe000eGGe000eVv112K',
  'K1211vVVee0000eeVVv1121K',
  'K122111vVVeeeeVVv111221K',
  'K11122211vVVVVv11222111K',
  'KKKKKKKKKKKKKKKKKKKKKKKK',
];

// 32x22 16-Bit Necron Blackstone Obelisk Pylon Cover (obsidian slabs + glowing Gauss emerald glyphs)
const PYLON_SPRITE = [
  'KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK',
  'K333333333333333333333333333333K',
  'K322222222222222222222222222223K',
  'K32YY111111111vvvv111111111YY23K',
  'K32Iy10000000vVVVVv00000001yI23K',
  'K32110000000vVeGGeVv00000001123K',
  'K321000vvvvvvV0000Vvvvvvv000123K',
  'K32100vVVVVVVV0VV0VVVVVVVv00123K',
  'K321000vvvvvvV0VV0Vvvvvvv000123K',
  'K32110000000vVeGGeVv00000001123K',
  'K32Iy10000000vVVVVv00000001yI23K',
  'K32YY111111111vvvv111111111YY23K',
  'K222222222222222222222222222222K',
  'K111111111111111111111111111111K',
  'K100000000000000000000000000001K',
  'K10vVVv0000vVVVVVVVVv0000vVVv01K',
  'K10vVev0000vVeeeeeeVv0000vVev01K',
  'K10vvvv0000vvvvvvvvvv0000vvvv01K',
  'K100000000000000000000000000001K',
  'K000000000000000000000000000000K',
  'K000000000000000000000000000000K',
  'KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK',
];

// 24x24 Animated Khorne Warp Rift Breach Portal (swirling fiery crimson-amber rift)
const TILE_WARP_RIFT_0 = [
  'KKKKKKKKKKKKKKKKKKKKKKKK',
  'K111222111rrrr111222111K',
  'K122111rrRRRRRRrr111221K',
  'K1211rrRR000000RRrr1121K',
  'K211rRR000o88o000RRr112K',
  'K21rR000oo8998oo000Rr12K',
  'K11rR00o899WW998o00Rr11K',
  'K1rR00o89W0000W98o00Rr1K',
  'K1rR00o8900000098o00Rr1K',
  'KrR00o89W000000W98o00RrK',
  'KrR00o890000000098o00RrK',
  'KrR00o8W00000000W8o00RrK',
  'KrR00o8W00000000W8o00RrK',
  'KrR00o890000000098o00RrK',
  'KrR00o89W000000W98o00RrK',
  'K1rR00o8900000098o00Rr1K',
  'K1rR00o89W0000W98o00Rr1K',
  'K11rR00o899WW998o00Rr11K',
  'K21rR000oo8998oo000Rr12K',
  'K211rRR000o88o000RRr112K',
  'K1211rrRR000000RRrr1121K',
  'K122111rrRRRRRRrr111221K',
  'K111222111rrrr111222111K',
  'KKKKKKKKKKKKKKKKKKKKKKKK',
];

const TILE_WARP_RIFT_1 = [
  'KKKKKKKKKKKKKKKKKKKKKKKK',
  'K11122211rRRRRr11222111K',
  'K122111rRRttttRRr111221K',
  'K1211rRRoo0000ooRRr1121K',
  'K211rRo0009WW9000oRr112K',
  'K21rRo009WW99WW900oRr12K',
  'K11rR009W98oo89W900Rr11K',
  'K1rR009W80000008W900Rr1K',
  'K1rR0098000000008900Rr1K',
  'KrR009W8000000008W900RrK',
  'KrR009800000000008900RrK',
  'KrR009W0000000000W900RrK',
  'KrR009W0000000000W900RrK',
  'KrR009800000000008900RrK',
  'KrR009W8000000008W900RrK',
  'K1rR0098000000008900Rr1K',
  'K1rR009W80000008W900Rr1K',
  'K11rR009W98oo89W900Rr11K',
  'K21rRo009WW99WW900oRr12K',
  'K211rRo0009WW9000oRr112K',
  'K1211rRRoo0000ooRRr1121K',
  'K122111rRRttttRRr111221K',
  'K11122211rRRRRr11222111K',
  'KKKKKKKKKKKKKKKKKKKKKKKK',
];

// 32x22 16-Bit Khorne Brass & Iron Skull Shrine Cover (spiked iron + glowing embers + brass rune)
const CHAOS_ALTAR_SPRITE = [
  'KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK',
  'K444444444444444444444444444444K',
  'K422222222222222222222222222224K',
  'K42YY111111111RRRR111111111YY24K',
  'K42Iy10000000RttttR00000001yI24K',
  'K42110000000Rt9889tR00000001124K',
  'K421000YYYYYYt0YY0tYYYYYY000124K',
  'K42100YIIIIII0YIIY0IIIIIIY00124K',
  'K421000YYYYYYt0YY0tYYYYYY000124K',
  'K42110000000Rt9889tR00000001124K',
  'K42Iy10000000RttttR00000001yI24K',
  'K42YY111111111RRRR111111111YY24K',
  'K222222222222222222222222222222K',
  'K111111111111111111111111111111K',
  'K100000000000000000000000000001K',
  'K10rRRr0000rRRRRRRRRr0000rRRr01K',
  'K10Ro8R0000Ro899998oR0000Ro8R01K',
  'K10rrrr0000rrrrrrrrrr0000rrrr01K',
  'K100000000000000000000000000001K',
  'K000000000000000000000000000000K',
  'K000000000000000000000000000000K',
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
  JUDICIAR_ICON,
  ABSOLVOR_E, ABSOLVOR_NE, ABSOLVOR_SE, ABSOLVOR_N, ABSOLVOR_S,
  RELIC_BLADE_E, RELIC_BLADE_NE, RELIC_BLADE_SE, RELIC_BLADE_N, RELIC_BLADE_S, RELIC_BLADE_ICON,
  GAUNT_0, GAUNT_1,
  TERMAGANT_0, TERMAGANT_1,
  STEALER_0, STEALER_1,
  WARRIOR_0, WARRIOR_1,
  BARBGAUNT_0, BARBGAUNT_1,
  SCARAB_0, SCARAB_1,
  NECRON_WARRIOR_0, NECRON_WARRIOR_1,
  FLAYED_ONE_0, FLAYED_ONE_1,
  IMMORTAL_0, IMMORTAL_1,
  OVERLORD_0, OVERLORD_1,
  BLOODLETTER_0, BLOODLETTER_1,
  FLESH_HOUND_0, FLESH_HOUND_1,
  CHAOS_MARINE_0, CHAOS_MARINE_1,
  BERZERKER_0, BERZERKER_1,
  BLOODTHIRSTER_0, BLOODTHIRSTER_1,
  MEDKIT, AMMO_CRATE, TYRANID_SKULL, GAUSS_CORE, DEMON_HORN, BARREL, GRENADE,
  MUZZLE_FLASH, ACID_0, ACID_1, BARB_0, BARB_1, GAUSS_ORB_0, GAUSS_ORB_1, WARPFIRE_0, WARPFIRE_1,
  BOOM_0, BOOM_1, BOOM_2, BOOM_3, BOOM_4,
  TILE_FLOOR_A, TILE_FLOOR_B, TILE_GRATE,
  TILE_WALL_TOP, TILE_WALL_BOTTOM, TILE_WALL_SIDE,
  TILE_VENT_0, TILE_VENT_1,
  TILE_TOMB_PORTAL_0, TILE_TOMB_PORTAL_1,
  TILE_WARP_RIFT_0, TILE_WARP_RIFT_1,
  CRATE_SPRITE, PYLON_SPRITE, CHAOS_ALTAR_SPRITE,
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
    judiciarIcon: bakeSprite(JUDICIAR_ICON),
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
      absolvor: {
        e: bakeSprite(ABSOLVOR_E),
        ne: bakeSprite(ABSOLVOR_NE),
        se: bakeSprite(ABSOLVOR_SE),
        n: bakeSprite(ABSOLVOR_N),
        s: bakeSprite(ABSOLVOR_S),
      },
      relicBlade: {
        e: bakeSprite(RELIC_BLADE_E),
        ne: bakeSprite(RELIC_BLADE_NE),
        se: bakeSprite(RELIC_BLADE_SE),
        n: bakeSprite(RELIC_BLADE_N),
        s: bakeSprite(RELIC_BLADE_S),
        icon: bakeSprite(RELIC_BLADE_ICON),
      },
    },
    hormagaunt: bakeAnim([GAUNT_0, GAUNT_1]),
    termagant: bakeAnim([TERMAGANT_0, TERMAGANT_1]),
    genestealer: bakeAnim([STEALER_0, STEALER_1]),
    warrior: bakeAnim([WARRIOR_0, WARRIOR_1]),
    barbgaunt: bakeAnim([BARBGAUNT_0, BARBGAUNT_1]),
    scarab: bakeAnim([SCARAB_0, SCARAB_1]),
    necron_warrior: bakeAnim([NECRON_WARRIOR_0, NECRON_WARRIOR_1]),
    flayed_one: bakeAnim([FLAYED_ONE_0, FLAYED_ONE_1]),
    immortal: bakeAnim([IMMORTAL_0, IMMORTAL_1]),
    overlord: bakeAnim([OVERLORD_0, OVERLORD_1]),
    bloodletter: bakeAnim([BLOODLETTER_0, BLOODLETTER_1]),
    flesh_hound: bakeAnim([FLESH_HOUND_0, FLESH_HOUND_1]),
    chaos_marine: bakeAnim([CHAOS_MARINE_0, CHAOS_MARINE_1]),
    berzerker: bakeAnim([BERZERKER_0, BERZERKER_1]),
    bloodthirster: bakeAnim([BLOODTHIRSTER_0, BLOODTHIRSTER_1]),
    medkit: bakeSprite(MEDKIT),
    ammo: bakeSprite(AMMO_CRATE),
    skull: bakeSprite(TYRANID_SKULL),
    gaussCore: bakeSprite(GAUSS_CORE),
    demonHorn: bakeSprite(DEMON_HORN),
    barrel: bakeSprite(BARREL),
    barrelFlash: bakeSprite(BARREL, '#fff8e6'),
    grenade: bakeSprite(GRENADE),
    muzzle: bakeSprite(MUZZLE_FLASH),
    acid: [bakeSprite(ACID_0), bakeSprite(ACID_1)],
    barb: [bakeSprite(BARB_0), bakeSprite(BARB_1)],
    gaussOrb: [bakeSprite(GAUSS_ORB_0), bakeSprite(GAUSS_ORB_1)],
    warpfire: [bakeSprite(WARPFIRE_0), bakeSprite(WARPFIRE_1)],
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
      tombPortal: [bakeSprite(TILE_TOMB_PORTAL_0), bakeSprite(TILE_TOMB_PORTAL_1)],
      warpRift: [bakeSprite(TILE_WARP_RIFT_0), bakeSprite(TILE_WARP_RIFT_1)],
      crate: bakeSprite(CRATE_SPRITE),
      pylon: bakeSprite(PYLON_SPRITE),
      chaosAltar: bakeSprite(CHAOS_ALTAR_SPRITE),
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
