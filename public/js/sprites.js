const PALETTE = {
  // Space Marine Scout
  B: '#2d62b3', // Carapace blue
  b: '#193769', // Carapace shadow
  L: '#5f96e8', // Carapace highlight
  C: '#4d5d40', // Camo cloak olive
  c: '#2c3624', // Camo cloak shadow
  S: '#e2b992', // Skin tone
  s: '#b08460', // Skin shadow
  G: '#535e6d', // Gunmetal / steel
  g: '#1c222b', // Dark steel / outline
  Y: '#dfb54c', // Imperium gold trim
  V: '#52f29b', // Auspex eye/lens

  // Tyranids (Hive Fleet Leviathan palette)
  P: '#8438b0', // Chitin purple
  p: '#491b66', // Dark chitin
  M: '#bd70eb', // Chitin highlight
  W: '#eadcb8', // Bone skin
  w: '#b8a37c', // Bone shadow
  R: '#dc384a', // Crimson talon / muscle
  r: '#851b2a', // Dark crimson
  A: '#a3f527', // Bio-acid glow
  a: '#578f12', // Bio-acid dark
  E: '#ffe14d', // Predator eye
  K: '#120d17', // Deep outline

  // Pickups
  F: '#f0f4f8', // White med-case
  D: '#6c7a89', // Metal case shadow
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

function bakeSprite(rows, flashWhite = false) {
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
      ctx.fillStyle = flashWhite ? '#fff7e6' : (PALETTE[ch] || '#ff00ff');
      ctx.fillRect(x, y, 1, 1);
    }
  }
  return canvas;
}

function bakeFramePair(frameA, frameB) {
  return {
    frames: [bakeSprite(frameA), bakeSprite(frameB)],
    flash: [bakeSprite(frameA, true), bakeSprite(frameB, true)],
  };
}

// 12x12 Space Marine Scout (carapace armor, camo cloak, visor)
const SCOUT_0 = [
  '....gggg....',
  '...gCCCCg...',
  '..gCSSVSg...',
  '..gCsSSsg...',
  '.gLBbYYbBg..',
  '.gBBbBBbBg..',
  'gCBBbBBbBCg.',
  'gcgBBBBbgcg.',
  '..gbbggbbg..',
  '..gGgg.gGg..',
  '..ggg..ggg..',
  '............',
];

const SCOUT_1 = [
  '....gggg....',
  '...gCCCCg...',
  '..gCSSVSg...',
  '..gCsSSsg...',
  '.gLBbYYbBg..',
  '.gBBbBBbBg..',
  'gCBBbBBbBCg.',
  'gcgBBBBbgcg.',
  '..gbbggbbg..',
  '.gGgg...gGg.',
  '.ggg....ggg.',
  '............',
];

// 12x12 Tyranid Hormagaunt (fast melee swarm bug)
const GAUNT_0 = [
  '.....KKK....',
  '....KMPPK...',
  '...KMPpEPK..',
  '..KWwppWWK..',
  '.KRRWWwwWK..',
  'KrR.KWWwPPK.',
  '.K..KwwpPK..',
  '....KWwK....',
  '...KWK.KWK..',
  '..KRK...KRK.',
  '..KK.....KK.',
  '............',
];

const GAUNT_1 = [
  '.....KKK....',
  '....KMPPK...',
  '...KMPpEPK..',
  '..KWwppWWK..',
  '..KRRWwwWK..',
  '.KrRKWWwPPK.',
  '....KwwpPK..',
  '...KWwK.....',
  '..KWK..KWK..',
  '.KRK....KRK.',
  '.KK......KK.',
  '............',
];

// 12x12 Tyranid Termagant (bio-acid spitter)
const TERMAGANT_0 = [
  '....KKKK....',
  '...KMPPPK...',
  '..KMPpAEPK..',
  '..KWwppWWK..',
  '.KaaAWwwPK..',
  'KaAAKWWpPPK.',
  '.KK.KWwwpK..',
  '....KWwKWK..',
  '...KWK..KWK.',
  '...KK....KK.',
  '............',
  '............',
];

const TERMAGANT_1 = [
  '....KKKK....',
  '...KMPPPK...',
  '..KMPpAEPK..',
  '..KWwppWWK..',
  '..KaaWwwPK..',
  '.KaAKWWpPPK.',
  '..KKKWwwpK..',
  '...KWwK.KWK.',
  '..KWK....KK.',
  '..KK........',
  '............',
  '............',
];

// 16x16 Tyranid Warrior (heavy crested synapse threat)
const WARRIOR_0 = [
  '.....KKKKKK.....',
  '....KMMPPPPK....',
  '...KMMPpppPPK...',
  '..KMPppEEppPPK..',
  '.KWWwppppppWWWK.',
  'KRRWWwwPPwwWWRRK',
  'KrR.KWWPPWWK.RrK',
  '.K..KWWppWWK..K.',
  '...KRRWwwWRRK...',
  '..KrR.KWWK.RrK..',
  '..KK..KWwK..KK..',
  '.....KWKKWK.....',
  '....KWK..KWK....',
  '...KRK....KRK...',
  '...KK......KK...',
  '................',
];

const WARRIOR_1 = [
  '.....KKKKKK.....',
  '....KMMPPPPK....',
  '...KMMPpppPPK...',
  '..KMPppEEppPPK..',
  '.KWWwppppppWWWK.',
  '.KRRWwwPPwwWRRK.',
  'KrR.KWWPPWWK.RrK',
  '....KWWppWWK....',
  '..KRRWWwwWWRRK..',
  '.KrR..KWWK..RrK.',
  '.KK...KWwK...KK.',
  '....KWK..KWK....',
  '...KWK....KWK...',
  '..KRK......KRK..',
  '..KK........KK..',
  '................',
];

// 9x9 Pickups
const MEDKIT = [
  '.ggggggg.',
  'gFFFFFFFg',
  'gFFFRFFFg',
  'gFFRRRFFg',
  'gFFFRFFFg',
  'gFFFFFFFg',
  'gDDDDDDDg',
  '.ggggggg.',
  '.........',
];

const AMMO_CRATE = [
  '.ggggggg.',
  'gCCCCCCCg',
  'gCYYYYYCg',
  'gCYcYcYCg',
  'gCYYYYYCg',
  'gCCCCCCCg',
  'gcccccccg',
  '.ggggggg.',
  '.........',
];

export function createSpriteSheet() {
  return {
    scout: bakeFramePair(SCOUT_0, SCOUT_1),
    hormagaunt: bakeFramePair(GAUNT_0, GAUNT_1),
    termagant: bakeFramePair(TERMAGANT_0, TERMAGANT_1),
    warrior: bakeFramePair(WARRIOR_0, WARRIOR_1),
    medkit: bakeSprite(MEDKIT),
    ammo: bakeSprite(AMMO_CRATE),
  };
}
