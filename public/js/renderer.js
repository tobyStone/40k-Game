import { createSpriteSheet } from './sprites.js';

export const TILE_SIZE = 24;
export const WORLD_W = 384; // 16 tiles wide (exact 5x integer scale on 1080p!)
export const WORLD_H = 216; // 9 tiles tall
export const VEHICLE_W = 768; // 32 tiles wide — wider armored Razorback battlefield!
export const VEHICLE_H = 384; // 16 tiles tall — expansive armored assault arena!
export const WALL_PAD = 24;
export const SHIP_W = 768;  // 32 tiles wide — wide Gloria-X cruiser hub deck!
export const SHIP_H = 216;  // 9 tiles tall

// Full compact 3x5 pixel bitmap font for crisp 16-bit floating combat & ship popups
const PIXEL_FONT = {
  '0': ['111', '101', '101', '101', '111'],
  '1': ['010', '110', '010', '010', '111'],
  '2': ['111', '001', '111', '100', '111'],
  '3': ['111', '001', '111', '001', '111'],
  '4': ['101', '101', '111', '001', '001'],
  '5': ['111', '100', '111', '001', '111'],
  '6': ['111', '100', '111', '101', '111'],
  '7': ['111', '001', '010', '010', '010'],
  '8': ['111', '101', '111', '101', '111'],
  '9': ['111', '101', '111', '001', '111'],
  '+': ['000', '010', '111', '010', '000'],
  '-': ['000', '000', '111', '000', '000'],
  '!': ['010', '010', '010', '000', '010'],
  '[': ['110', '100', '100', '100', '110'],
  ']': ['011', '001', '001', '001', '011'],
  '<': ['001', '010', '100', '010', '001'],
  '>': ['100', '010', '001', '010', '100'],
  ':': ['000', '010', '000', '010', '000'],
  'A': ['010', '101', '111', '101', '101'],
  'B': ['110', '101', '110', '101', '110'],
  'C': ['011', '100', '100', '100', '011'],
  'D': ['110', '101', '101', '101', '110'],
  'E': ['111', '100', '110', '100', '111'],
  'F': ['111', '100', '110', '100', '100'],
  'G': ['011', '100', '101', '101', '011'],
  'H': ['101', '101', '111', '101', '101'],
  'I': ['111', '010', '010', '010', '111'],
  'J': ['001', '001', '001', '101', '010'],
  'K': ['101', '101', '110', '101', '101'],
  'L': ['100', '100', '100', '100', '111'],
  'M': ['101', '111', '101', '101', '101'],
  'N': ['110', '101', '101', '101', '101'],
  'O': ['111', '101', '101', '101', '111'],
  'P': ['111', '101', '111', '100', '100'],
  'Q': ['111', '101', '101', '111', '001'],
  'R': ['110', '101', '110', '101', '101'],
  'S': ['011', '100', '010', '001', '110'],
  'T': ['111', '010', '010', '010', '010'],
  'U': ['101', '101', '101', '101', '111'],
  'V': ['101', '101', '101', '101', '010'],
  'W': ['101', '101', '101', '111', '101'],
  'X': ['101', '101', '010', '101', '101'],
  'Y': ['101', '101', '010', '010', '010'],
  'Z': ['111', '001', '010', '100', '111'],
  ' ': ['000', '000', '000', '000', '000'],
};

function makeLayer(width, height) {
  if (typeof OffscreenCanvas !== 'undefined') {
    try {
      const oc = new OffscreenCanvas(width, height);
      if (oc.getContext('2d')) return oc;
    } catch {
      // Fallback to HTMLCanvasElement
    }
  }
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  return c;
}

// Bake crisp 16-bit stepped concentric glow sprite (used with 'lighter' blend)
function bakeGlow(radius, r, g, b) {
  const size = radius * 2;
  const c = makeLayer(size, size);
  const ctx = c.getContext('2d');
  const steps = [
    { frac: 1.0, alpha: 0.08 },
    { frac: 0.72, alpha: 0.14 },
    { frac: 0.45, alpha: 0.22 },
    { frac: 0.22, alpha: 0.34 },
  ];
  for (const s of steps) {
    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${s.alpha})`;
    ctx.beginPath();
    ctx.arc(radius, radius, Math.round(radius * s.frac), 0, Math.PI * 2);
    ctx.fill();
  }
  return c;
}

export class PixelRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.canvas.width = WORLD_W;
    this.canvas.height = WORLD_H;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.ctx.imageSmoothingEnabled = false;

    this.sprites = createSpriteSheet();
    this.arenaW = WORLD_W;
    this.arenaH = WORLD_H;
    this.floorLayer = makeLayer(WORLD_W, WORLD_H);
    this.decalLayer = makeLayer(WORLD_W, WORLD_H);
    this.decalCtx = this.decalLayer.getContext('2d');
    this.decalCtx.imageSmoothingEnabled = false;

    this.shipFloorLayer = makeLayer(SHIP_W, SHIP_H);
    this.stars = Array.from({ length: 70 }, (_, idx) => ({
      x: (idx * 73) % SHIP_W,
      y: 2 + ((idx * 17) % 16),
      speed: 3 + (idx % 3) * 3,
      color: idx % 5 === 0 ? '#ffd447' : idx % 3 === 0 ? '#8cc4ff' : '#f4f8ff',
    }));

    this.grateCoords = [];

    // Pre-baked 16-bit additive light pools (zero per-frame gradient allocations!)
    this.glows = {
      warm: bakeGlow(26, 255, 160, 50),
      blast: bakeGlow(46, 255, 130, 35),
      green: bakeGlow(22, 95, 255, 70),
      purple: bakeGlow(24, 185, 80, 255),
      red: bakeGlow(20, 255, 45, 65),
      blue: bakeGlow(22, 90, 175, 255),
    };
  }

  bakeArena(obstacles, missionId = 'tyranid_outbreach', arenaW = WORLD_W, arenaH = WORLD_H) {
    if (this.arenaW !== arenaW || this.arenaH !== arenaH) {
      this.arenaW = arenaW;
      this.arenaH = arenaH;
      this.floorLayer = makeLayer(arenaW, arenaH);
      this.decalLayer = makeLayer(arenaW, arenaH);
      this.decalCtx = this.decalLayer.getContext('2d');
      this.decalCtx.imageSmoothingEnabled = false;
    }

    const ctx = this.floorLayer.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, arenaW, arenaH);
    this.grateCoords = [];

    const isNecron = missionId === 'necron_incursion' || missionId === 'necron_vehicle';
    const isChaos = missionId === 'chaos_incursion' || missionId === 'chaos_vehicle';
    const cols = Math.round(arenaW / TILE_SIZE);
    const rows = Math.round(arenaH / TILE_SIZE);
    const { floorA, floorB, grate, wallTop, wallBottom, wallSide, crate, pylon, chaosAltar } = this.sprites.tiles;

    // 1. Lay 24x24 16-bit beveled tiles across the battlefield (16x9 standard, 32x16 vehicle assault)
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * TILE_SIZE;
        const y = r * TILE_SIZE;

        if (r === 0) {
          ctx.drawImage(wallTop, x, y);
        } else if (r === rows - 1) {
          ctx.drawImage(wallBottom, x, y);
        } else if (c === 0 || c === cols - 1) {
          ctx.drawImage(wallSide, x, y);
        } else {
          const isGrate = arenaW > WORLD_W
            ? ((r === 3 || r === rows - 4) && (c === 6 || c === 16 || c === cols - 7)) ||
              (r === Math.floor(rows / 2) && (c === 4 || c === cols - 5))
            : ((r === 2 || r === 6) && (c === 6 || c === 9)) ||
              (r === 4 && (c === 3 || c === 12));
          if (isGrate) {
            ctx.drawImage(grate, x, y);
            this.grateCoords.push({ x: x + TILE_SIZE / 2, y: y + TILE_SIZE / 2 });
          } else {
            ctx.drawImage(((r + c) & 1) === 0 ? floorA : floorB, x, y);
          }
        }
      }
    }

    // Faction-themed atmospheric floor overlays!
    if (isNecron) {
      ctx.fillStyle = 'rgba(6, 20, 14, 0.44)';
      ctx.fillRect(0, 0, arenaW, arenaH);

      ctx.fillStyle = 'rgba(22, 122, 66, 0.45)';
      for (let x = WALL_PAD + TILE_SIZE; x < arenaW - WALL_PAD; x += TILE_SIZE * 2) {
        ctx.fillRect(x, WALL_PAD + 2, 1, arenaH - WALL_PAD * 2 - 4);
      }
      for (let y = WALL_PAD + TILE_SIZE; y < arenaH - WALL_PAD; y += TILE_SIZE * 2) {
        ctx.fillRect(WALL_PAD + 2, y, arenaW - WALL_PAD * 2 - 4, 1);
      }
      ctx.fillStyle = '#3df57d';
      for (let x = WALL_PAD + TILE_SIZE; x < arenaW - WALL_PAD; x += TILE_SIZE * 2) {
        for (let y = WALL_PAD + TILE_SIZE; y < arenaH - WALL_PAD; y += TILE_SIZE * 2) {
          ctx.fillRect(x - 1, y - 1, 3, 3);
        }
      }
    } else if (isChaos) {
      // Scorched Khorne Warp Rift blood-iron atmosphere + glowing crimson lava cracks
      ctx.fillStyle = 'rgba(38, 6, 10, 0.45)';
      ctx.fillRect(0, 0, arenaW, arenaH);

      ctx.fillStyle = 'rgba(201, 32, 57, 0.42)';
      for (let x = WALL_PAD + TILE_SIZE; x < arenaW - WALL_PAD; x += TILE_SIZE * 2) {
        ctx.fillRect(x, WALL_PAD + 2, 1, arenaH - WALL_PAD * 2 - 4);
      }
      for (let y = WALL_PAD + TILE_SIZE; y < arenaH - WALL_PAD; y += TILE_SIZE * 2) {
        ctx.fillRect(WALL_PAD + 2, y, arenaW - WALL_PAD * 2 - 4, 1);
      }
      ctx.fillStyle = '#ff511c';
      for (let x = WALL_PAD + TILE_SIZE; x < arenaW - WALL_PAD; x += TILE_SIZE * 2) {
        for (let y = WALL_PAD + TILE_SIZE; y < arenaH - WALL_PAD; y += TILE_SIZE * 2) {
          ctx.fillRect(x - 1, y - 1, 3, 3);
        }
      }
    }

    // 2. Crisp recess edge framing the interior deck
    ctx.fillStyle = isNecron ? '#167a42' : isChaos ? '#c92039' : '#080910';
    ctx.fillRect(WALL_PAD, WALL_PAD, arenaW - WALL_PAD * 2, 1);
    ctx.fillRect(WALL_PAD, arenaH - WALL_PAD - 1, arenaW - WALL_PAD * 2, 1);
    ctx.fillRect(WALL_PAD, WALL_PAD, 1, arenaH - WALL_PAD * 2);
    ctx.fillRect(arenaW - WALL_PAD - 1, WALL_PAD, 1, arenaH - WALL_PAD * 2);

    // 3. Central 16-bit Floor Emblem (Necron Ankh / 8-Pointed Chaos Star / Imperial Aquila)
    const cx = arenaW >> 1;
    const cy = arenaH >> 1;
    if (isNecron) {
      ctx.fillStyle = '#167a42';
      ctx.fillRect(cx - 26, cy - 20, 9, 2);
      ctx.fillRect(cx - 26, cy - 20, 2, 9);
      ctx.fillRect(cx + 17, cy - 20, 9, 2);
      ctx.fillRect(cx + 24, cy - 20, 2, 9);
      ctx.fillRect(cx - 26, cy + 18, 9, 2);
      ctx.fillRect(cx - 26, cy + 11, 2, 9);
      ctx.fillRect(cx + 17, cy + 18, 9, 2);
      ctx.fillRect(cx + 24, cy + 11, 2, 9);
      ctx.fillStyle = '#0d3b22';
      ctx.fillRect(cx - 6, cy - 11, 12, 10);
      ctx.fillRect(cx - 10, cy - 1, 20, 3);
      ctx.fillRect(cx - 3, cy + 2, 6, 10);
      ctx.fillStyle = '#3df57d';
      ctx.fillRect(cx - 5, cy - 10, 10, 2);
      ctx.fillRect(cx - 5, cy - 10, 2, 8);
      ctx.fillRect(cx + 3, cy - 10, 2, 8);
      ctx.fillRect(cx - 9, cy, 18, 1);
      ctx.fillRect(cx - 1, cy - 2, 2, 13);
      ctx.fillStyle = '#b8ffd2';
      ctx.fillRect(cx - 1, cy - 6, 2, 2);
    } else if (isChaos) {
      // 8-Pointed Brass & Crimson Star of Khorne
      ctx.fillStyle = '#851224';
      ctx.fillRect(cx - 26, cy - 20, 9, 2);
      ctx.fillRect(cx - 26, cy - 20, 2, 9);
      ctx.fillRect(cx + 17, cy - 20, 9, 2);
      ctx.fillRect(cx + 24, cy - 20, 2, 9);
      ctx.fillRect(cx - 26, cy + 18, 9, 2);
      ctx.fillRect(cx - 26, cy + 11, 2, 9);
      ctx.fillRect(cx + 17, cy + 18, 9, 2);
      ctx.fillRect(cx + 24, cy + 11, 2, 9);
      // Cardinal & diagonal chaos star rays
      ctx.fillStyle = '#c92039';
      ctx.fillRect(cx - 18, cy - 1, 36, 2);
      ctx.fillRect(cx - 1, cy - 15, 2, 30);
      for (let d = -10; d <= 10; d++) {
        ctx.fillRect(cx + d, cy + d, 2, 2);
        ctx.fillRect(cx + d, cy - d, 2, 2);
      }
      // Brass Khorne rune center
      ctx.fillStyle = '#c28625';
      ctx.fillRect(cx - 6, cy - 6, 12, 12);
      ctx.fillStyle = '#18080c';
      ctx.fillRect(cx - 4, cy - 4, 8, 8);
      ctx.fillStyle = '#f5c747';
      ctx.fillRect(cx - 3, cy - 3, 6, 2);
      ctx.fillRect(cx - 1, cy - 3, 2, 7);
      ctx.fillRect(cx - 3, cy + 2, 6, 2);
    } else {
      ctx.fillStyle = '#3a4b66';
      ctx.fillRect(cx - 26, cy - 20, 9, 2);
      ctx.fillRect(cx - 26, cy - 20, 2, 9);
      ctx.fillRect(cx + 17, cy - 20, 9, 2);
      ctx.fillRect(cx + 24, cy - 20, 2, 9);
      ctx.fillRect(cx - 26, cy + 18, 9, 2);
      ctx.fillRect(cx - 26, cy + 11, 2, 9);
      ctx.fillRect(cx + 17, cy + 18, 9, 2);
      ctx.fillRect(cx + 24, cy + 11, 2, 9);
      ctx.fillStyle = '#5e4319';
      ctx.fillRect(cx - 12, cy - 3, 24, 2);
      ctx.fillRect(cx - 10, cy - 1, 20, 2);
      ctx.fillRect(cx - 7, cy + 1, 14, 2);
      ctx.fillRect(cx - 2, cy - 6, 4, 12);
      ctx.fillStyle = '#8f6928';
      ctx.fillRect(cx - 11, cy - 3, 22, 1);
      ctx.fillRect(cx - 1, cy - 5, 2, 10);
    }

    // 4. 32x22 Cover Blocks (Necron Pylons / Khorne Skull Altars / Munitorum Crates)
    const coverSprite = isNecron ? pylon : isChaos ? chaosAltar : crate;
    for (const obs of obstacles) {
      ctx.fillStyle = '#080910';
      ctx.fillRect(obs.x + 3, obs.y + obs.h, obs.w - 1, 3);
      ctx.fillRect(obs.x + obs.w, obs.y + 3, 3, obs.h);
      ctx.drawImage(coverSprite, obs.x, obs.y);
    }

    this.clearDecals();
  }

  bakeGloriaShip(shipObstacles) {
    const ctx = this.shipFloorLayer.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, SHIP_W, SHIP_H);

    const cols = SHIP_W / TILE_SIZE; // 32 tiles wide!
    const rows = SHIP_H / TILE_SIZE; // 9 tiles tall
    const { floorA, floorB, grate, wallTop, wallBottom, wallSide, shipWindow, crate } = this.sprites.tiles;

    // 1. Lay 32x9 wide cruiser deck with space viewport windows along top bulkhead
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * TILE_SIZE;
        const y = r * TILE_SIZE;
        if (r === 0) {
          const isWindow = c >= 2 && c <= cols - 3 && (c % 2 === 0);
          ctx.drawImage(isWindow ? shipWindow : wallTop, x, y);
        } else if (r === rows - 1) {
          ctx.drawImage(wallBottom, x, y);
        } else if (c === 0 || c === cols - 1) {
          ctx.drawImage(wallSide, x, y);
        } else {
          const isGrate = (r === 2 || r === 6) && (c === 2 || c === 9 || c === 22 || c === 29);
          ctx.drawImage(isGrate ? grate : (((r + c) & 1) === 0 ? floorA : floorB), x, y);
        }
      }
    }

    // 2. Wing divider bulkhead pillars (wide open central corridor rows 3..6)
    for (const divX of [252, 504]) {
      ctx.fillStyle = '#080910';
      ctx.fillRect(divX, 24, 12, 42);
      ctx.fillRect(divX, 150, 12, 42);
      ctx.fillStyle = '#3a4b66';
      ctx.fillRect(divX + 1, 25, 10, 40);
      ctx.fillRect(divX + 1, 151, 10, 40);
      ctx.fillStyle = '#5a6f91';
      ctx.fillRect(divX + 2, 26, 8, 2);
      ctx.fillRect(divX + 2, 152, 8, 2);
      ctx.fillStyle = '#f5c747';
      ctx.fillRect(divX + 2, 62, 8, 2);
      ctx.fillRect(divX + 2, 150, 8, 2);
    }

    // 3. Central golden-trimmed Imperial command walkway runner across the full ship
    ctx.fillStyle = 'rgba(245, 199, 71, 0.22)';
    ctx.fillRect(36, 114, SHIP_W - 72, 2);
    ctx.fillRect(36, 136, SHIP_W - 72, 2);
    ctx.fillStyle = 'rgba(42, 66, 105, 0.35)';
    ctx.fillRect(36, 116, SHIP_W - 72, 20);

    // 4. Wing floor accent mats + deck stenciling
    // Left Wing: ARMOURY (Mechanicus crimson trim)
    ctx.fillStyle = 'rgba(201, 32, 57, 0.28)';
    ctx.fillRect(72, 52, 120, 62);
    ctx.strokeStyle = '#c92039';
    ctx.lineWidth = 1;
    ctx.strokeRect(72.5, 52.5, 119, 61);
    this._drawPixelText(ctx, 'ARMOURY', 132, 40, '#ff475c');

    // Center Bay: DEPLOYMENT ZONE (Emerald & Gold launch deck)
    ctx.fillStyle = 'rgba(61, 245, 125, 0.12)';
    ctx.fillRect(320, 48, 128, 86);
    ctx.strokeStyle = '#3df57d';
    ctx.strokeRect(320.5, 48.5, 127, 85);
    this._drawPixelText(ctx, 'DEPLOYMENT ZONE', 384, 38, '#3df57d');
    this._drawPixelText(ctx, '< ARMOURY', 298, 123, '#ff8c9a');
    this._drawPixelText(ctx, 'EMPLOYMENT >', 474, 123, '#8cc4ff');

    // Right Wing: EMPLOYMENT (Administratum cobalt & brass trim)
    ctx.fillStyle = 'rgba(61, 124, 240, 0.22)';
    ctx.fillRect(576, 52, 120, 62);
    ctx.strokeStyle = '#6284f0';
    ctx.strokeRect(576.5, 52.5, 119, 61);
    this._drawPixelText(ctx, 'EMPLOYMENT', 636, 40, '#8cc4ff');

    // 5. Central Drop-Pod Launch Platform
    ctx.drawImage(this.sprites.ship.dropPad, 384 - 20, 88 - 14);

    // 6. Ship furniture / obstacles (crates, armoury counter, employment desk)
    for (const obs of shipObstacles) {
      if (obs.visual === 'armoury') {
        ctx.fillStyle = '#080910';
        ctx.fillRect(obs.x + 2, obs.y + obs.h, obs.w, 3);
        ctx.drawImage(this.sprites.ship.armouryBench, obs.x, obs.y);
      } else if (obs.visual === 'employment') {
        ctx.fillStyle = '#080910';
        ctx.fillRect(obs.x + 2, obs.y + obs.h, obs.w, 3);
        ctx.drawImage(this.sprites.ship.employDesk, obs.x, obs.y);
      } else if (obs.visual === 'crate') {
        ctx.fillStyle = '#080910';
        ctx.fillRect(obs.x + 3, obs.y + obs.h, obs.w - 1, 3);
        ctx.drawImage(crate, obs.x, obs.y);
      }
    }
  }

  clearDecals() {
    this.decalCtx.clearRect(0, 0, this.arenaW || WORLD_W, this.arenaH || WORLD_H);
  }

  stampIchor(x, y, primary = '#5e1f85', highlight = '#b955eb', count = 8) {
    const ctx = this.decalCtx;
    const bx = Math.round(x);
    const by = Math.round(y);
    ctx.fillStyle = '#080910';
    ctx.fillRect(bx - 3, by - 2, 7, 4);
    ctx.fillStyle = primary;
    ctx.fillRect(bx - 2, by - 1, 5, 3);
    ctx.fillStyle = highlight;
    ctx.fillRect(bx - 1, by - 1, 2, 1);

    for (let i = 0; i < count; i++) {
      const dx = bx + Math.round((Math.random() - 0.5) * 14);
      const dy = by + Math.round((Math.random() - 0.5) * 11);
      ctx.fillStyle = i % 3 === 0 ? highlight : primary;
      ctx.fillRect(dx, dy, i % 2 === 0 ? 2 : 1, i % 3 === 0 ? 2 : 1);
    }
  }

  stampScorch(x, y, radius = 14) {
    const ctx = this.decalCtx;
    const bx = Math.round(x);
    const by = Math.round(y);
    ctx.fillStyle = 'rgba(8, 9, 16, 0.72)';
    ctx.fillRect(bx - radius + 3, by - Math.round(radius * 0.6), (radius - 3) * 2, Math.round(radius * 1.2));
    ctx.fillRect(bx - Math.round(radius * 0.6), by - radius + 3, Math.round(radius * 1.2), (radius - 3) * 2);
    ctx.fillStyle = '#241816';
    ctx.fillRect(bx - 5, by - 4, 10, 8);
    ctx.fillStyle = '#47271a';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.fillRect(
        bx + Math.round(Math.cos(a) * (radius * 0.65)),
        by + Math.round(Math.sin(a) * (radius * 0.55)),
        2,
        1
      );
    }
  }

  stampCasing(x, y, color = '#d9a132') {
    const ctx = this.decalCtx;
    const cx = Math.round(x);
    const cy = Math.round(y);
    ctx.fillStyle = '#080910';
    ctx.fillRect(cx, cy + 1, 2, 1);
    ctx.fillStyle = color;
    ctx.fillRect(cx, cy, 2, 1);
  }

  render(state) {
    if (state.mode === 'ship') {
      this._renderGloriaShip(state);
      return;
    }

    const ctx = this.ctx;
    ctx.imageSmoothingEnabled = false;

    const shakeX = state.shake > 0 ? Math.round((Math.random() - 0.5) * state.shake * 2) : 0;
    const shakeY = state.shake > 0 ? Math.round((Math.random() - 0.5) * state.shake * 2) : 0;
    const camX = state.isVehicleMission ? Math.round(state.cameraX || 0) : 0;
    const camY = state.isVehicleMission ? Math.round(state.cameraY || 0) : 0;

    ctx.save();
    ctx.translate(-camX + shakeX, -camY + shakeY);

    // 1. Pre-baked 16-bit Space Hulk tilemap + persistent battle decals
    ctx.drawImage(this.floorLayer, 0, 0);
    ctx.drawImage(this.decalLayer, 0, 0);

    // 2. Top bulkhead animated breach alarm beacons (Gauss Emerald on Necrons, wide array on Vehicle missions!)
    const isNecronMission = state.missionId === 'necron_incursion' || state.missionId === 'necron_vehicle';
    const alarmOn = state.spawnQueue.length > 0 && ((Math.floor(state.time * 6) & 1) === 0);
    const beaconXs = state.isVehicleMission ? [36, 192, 384, 576, 732] : [36, 192, 348];
    for (const bx of beaconXs) {
      ctx.fillStyle = '#080910';
      ctx.fillRect(bx - 4, 6, 8, 5);
      ctx.fillStyle = alarmOn
        ? (isNecronMission ? '#3df57d' : '#ff334b')
        : (isNecronMission ? '#103b24' : '#4a1520');
      ctx.fillRect(bx - 3, 7, 6, 3);
      if (alarmOn) {
        ctx.fillStyle = isNecronMission ? '#b8ffd2' : '#fff4a3';
        ctx.fillRect(bx - 1, 7, 2, 2);
      }
    }

    // 3. Animated 24x24 Spawn Portals (Necron Eternity Gates / Khorne Warp Rifts / Tyranid Bio-Breach Pits)
    const isChaosMission = state.missionId === 'chaos_incursion' || state.missionId === 'chaos_vehicle';
    const portalSet = isNecronMission
      ? this.sprites.tiles.tombPortal
      : isChaosMission
        ? this.sprites.tiles.warpRift
        : this.sprites.tiles.vent;
    for (const vent of state.spawnVents) {
      const pulsing = vent.pulse > 0 && ((Math.floor(state.time * 12) & 1) === 0);
      const sprite = portalSet[pulsing ? 1 : 0];
      ctx.drawImage(sprite, Math.round(vent.x - 12), Math.round(vent.y - 12));
    }

    // 4. Stalker Sniper laser sight line & Wave 8 Boss laser lock-on telegraphs (drawn on deck under actors)
    if (state.mode === 'playing' && state.player.weapon === 'sniper' && state.player.reloadTimer <= 0) {
      this._drawLaserSight(ctx, state);
    }
    if (state.mode === 'playing') {
      for (const e of state.enemies) {
        if (e.kind === 'carnifex' && (e.venomTelegraphTimer || 0) > 0) {
          this._drawVenomTelegraph(ctx, e, state);
        } else if (e.kind === 'doomstalker' && (e.doomLaserTelegraphTimer || 0) > 0) {
          this._drawDoomsdayTelegraph(ctx, e, state);
        }
      }
    }

    // 5. Pickups (bobbing 16-bit Med-Stims, Ammo Crates, Tyranid Skulls, Gauss Cores & Demon Horns)
    for (const item of state.pickups) {
      // Classic 16-bit expiry blink during final 3 seconds
      if (item.life < 3 && (Math.floor(state.time * 16) & 1) === 0) continue;

      const bob = Math.round(Math.sin(state.time * 6 + item.x) * 1.3);
      const sprite = item.type === 'medkit'
        ? this.sprites.medkit
        : item.type === 'skull'
          ? this.sprites.skull
          : item.type === 'gauss_core'
            ? this.sprites.gaussCore
            : item.type === 'demon_horn'
              ? this.sprites.demonHorn
              : this.sprites.ammo;
      const ix = Math.round(item.x);
      const iy = Math.round(item.y);
      const isTrophy = item.type === 'skull' || item.type === 'gauss_core' || item.type === 'demon_horn';
      this._drawPixelShadow(ctx, ix, iy + 5, isTrophy ? 8 : 10);
      ctx.drawImage(sprite, ix - (sprite.width >> 1), iy - (sprite.height >> 1) + bob);

      // Subtle gleaming sparkle on dropped Tyranid Skulls, Gauss Cores & Demon Horns
      if (isTrophy && ((Math.floor(state.time * 6 + item.x) % 4) === 0)) {
        ctx.fillStyle = item.type === 'gauss_core'
          ? '#b8ffd2'
          : item.type === 'demon_horn'
            ? '#ffd447'
            : '#f4f8ff';
        ctx.fillRect(ix + 3, iy - 5 + bob, 1, 1);
      }
    }

    // 6. Combat dash 16-bit afterimage ghosts (Infantry, Armored Razorback Ram, or Daemon Prince Warp Dash!)
    const playerSheet = this._getPlayerSheet(state.player.armour, state.player.rank);
    for (const ghost of state.dashGhosts) {
      ctx.save();
      ctx.globalAlpha = ghost.alpha * 0.42;
      if (ghost.enemyKind && this.sprites[ghost.enemyKind]) {
        const sprite = this.sprites[ghost.enemyKind].flash[0];
        this._drawSprite(ctx, sprite, ghost.x, ghost.y, Boolean(ghost.flip));
      } else if (ghost.isVehicle) {
        const isV = ghost.hullAxis === 'v';
        const sprite = this.sprites.razorback[isV ? 'v' : 'h'].flash[0];
        this._drawSpriteTransformed(ctx, sprite, ghost.x, ghost.y, !isV && ghost.hullFlip, isV && ghost.hullFlip);
      } else {
        const ghostSheet = playerSheet[ghost.facing] || playerSheet.side;
        const sprite = ghostSheet.flash[0];
        this._drawSprite(ctx, sprite, ghost.x, ghost.y, ghost.flip);
      }
      ctx.restore();
    }

    // 7. Depth-sorted actors: Scout / Razorback, Allied Reivers, Enemies, and Explosive Promethium Barrels
    const drawables = [
      ...state.barrels.map((b) => ({ kind: 'barrel', y: b.y, obj: b })),
      ...state.enemies.map((e) => ({ kind: 'enemy', y: e.y, obj: e })),
      ...(state.allies || []).map((a) => ({ kind: 'ally', y: a.y, obj: a })),
      { kind: 'player', y: state.player.y, obj: state.player },
    ];
    drawables.sort((a, b) => a.y - b.y);

    for (const d of drawables) {
      if (d.kind === 'player') {
        if (d.obj.isVehicle) {
          this._drawRazorback(ctx, d.obj, state);
        } else {
          this._drawScout(ctx, d.obj, state);
        }
      } else if (d.kind === 'ally') {
        this._drawAllyReiver(ctx, d.obj, state);
      } else if (d.kind === 'enemy') {
        this._drawTyranid(ctx, d.obj, state.time);
      } else {
        this._drawBarrel(ctx, d.obj, state.time);
      }
    }

    // 8. Bouncing parabolic Frag Grenades & Carnifex Tracking Spore Bombs (3s fuse)
    for (const g of state.grenades) {
      const gx = Math.round(g.x);
      const gy = Math.round(g.y);
      const gz = Math.round(g.z);
      this._drawPixelShadow(ctx, gx, gy + 3, Math.max(4, 8 - Math.round(gz * 0.15)));
      ctx.drawImage(this.sprites.grenade, gx - 3, gy - 4 - gz);
      // Blinking fuse indicator
      if ((Math.floor(state.time * 18) & 1) === 0) {
        ctx.fillStyle = '#ff334b';
        ctx.fillRect(gx, gy - 3 - gz, 2, 1);
      }
    }
    for (const bomb of state.enemyBombs || []) {
      const bx = Math.round(bomb.x);
      const by = Math.round(bomb.y);
      const urgent = bomb.fuse < 0.9;
      const bob = Math.round(Math.sin(state.time * (urgent ? 18 : 9) + bx) * 1.4);
      this._drawPixelShadow(ctx, bx, by + 6, 10);
      if (urgent && ((Math.floor(state.time * 18) & 1) === 0)) {
        // Flashing 16-bit detonation warning brackets around armed Spore Bomb!
        const r = 10;
        ctx.fillStyle = '#ff475c';
        ctx.fillRect(bx - r, by - r, 4, 1);
        ctx.fillRect(bx - r, by - r, 1, 4);
        ctx.fillRect(bx + r - 3, by - r, 4, 1);
        ctx.fillRect(bx + r, by - r, 1, 4);
        ctx.fillRect(bx - r, by + r, 4, 1);
        ctx.fillRect(bx - r, by + r - 3, 1, 4);
        ctx.fillRect(bx + r - 3, by + r, 4, 1);
        ctx.fillRect(bx + r, by + r - 3, 1, 4);
      }
      const frame = this.sprites.sporeBomb[Math.floor(state.time * (urgent ? 16 : 8)) & 1];
      ctx.drawImage(frame, bx - (frame.width >> 1), by - (frame.height >> 1) + bob);
      // Tiny fuse progress bar under the bomb so players read the 3s detonation cleanly
      const fPct = Math.max(0, Math.min(1, bomb.fuse / (bomb.maxFuse || 3)));
      ctx.fillStyle = '#080910';
      ctx.fillRect(bx - 5, by - 9, 10, 3);
      ctx.fillStyle = urgent ? '#ff475c' : '#a8ff33';
      ctx.fillRect(bx - 4, by - 8, Math.max(1, Math.round(8 * fPct)), 1);
    }

    // 9. Crisp 16-bit projectiles, Lascannon straight-line beams, Melee slashes & Hand Flamer torrent cone
    if (state.flamerTorrent && state.flamerTorrent.active) {
      this._drawFlamerTorrent(ctx, state);
    }
    if (state.slashes && state.slashes.length > 0) {
      this._drawKnifeSlashes(ctx, state.slashes);
    }
    if (state.lasBeams && state.lasBeams.length > 0) {
      this._drawLasBeams(ctx, state.lasBeams);
    }
    for (const b of state.bullets) {
      this._drawBullet(ctx, b, state.time);
    }

    // 10. 5-frame 16-bit fiery fireball explosions
    for (const exp of state.explosions) {
      const progress = 1 - exp.life / exp.maxLife;
      const frameIdx = Math.min(4, Math.floor(progress * 5));
      const sprite = this.sprites.boom[frameIdx];
      const scale = exp.scale || 1;
      const drawW = Math.round(sprite.width * scale);
      const drawH = Math.round(sprite.height * scale);
      ctx.drawImage(sprite, Math.round(exp.x - drawW / 2), Math.round(exp.y - drawH / 2), drawW, drawH);
    }

    // 11. Crisp 16-bit sparks, brass & xenos ichor particles
    for (const p of state.particles) {
      const px = Math.round(p.x);
      const py = Math.round(p.y);
      ctx.fillStyle = '#080910';
      ctx.fillRect(px, py + p.size, p.size, 1);
      ctx.fillStyle = p.color;
      ctx.fillRect(px, py, p.size, p.size);
    }

    // 12. 16-Bit Additive Atmospheric Lighting Pass!
    this._renderLightingPass(ctx, state, alarmOn, beaconXs);

    // 13. Crisp 16-bit floating combat text popups (drawn above lighting!)
    for (const pop of state.popups) {
      this._drawPixelText(ctx, pop.text, Math.round(pop.x), Math.round(pop.y), pop.color);
    }

    ctx.restore();

    // 14. Tactical Auspex Minimap Radar on the wide Vehicle Assault battlefield (unshaken screen-space)
    if (state.mode === 'playing' && state.isVehicleMission) {
      this._drawVehicleRadar(ctx, state);
    }

    // 15. Crisp 16-bit Auspex corner-bracket reticle (unshaken)
    if (state.mode === 'playing') {
      this._drawReticle(ctx, state);
    }
  }

  _renderGloriaShip(state) {
    const ctx = this.ctx;
    ctx.imageSmoothingEnabled = false;

    const camX = Math.round(state.cameraX || 0);

    // 1. Deep space backdrop + live scrolling parallax starfield behind hull windows
    ctx.fillStyle = '#050712';
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);
    for (const star of this.stars) {
      const sx = ((star.x - state.time * star.speed - camX * 0.35) % WORLD_W + WORLD_W) % WORLD_W;
      ctx.fillStyle = star.color;
      ctx.fillRect(Math.round(sx), star.y, 1, 1);
    }

    ctx.save();
    ctx.translate(-camX, 0);

    // 2. Wide 768x216 cruiser deck
    ctx.drawImage(this.shipFloorLayer, 0, 0);

    // 3. Animated NPCs standing behind their terminals
    const bobA = (Math.floor(state.time * 2.5) & 1) ? -1 : 0;
    const bobB = (Math.floor(state.time * 2.1 + 1) & 1) ? -1 : 0;
    ctx.drawImage(this.sprites.ship.armourer, 132 - 9, 55 - 10 + bobA);
    ctx.drawImage(this.sprites.ship.officer, 636 - 9, 55 - 10 + bobB);

    // 4. Interactive glowing floor rings on all 3 stations
    for (const zone of state.shipZones) {
      const active = state.activeShipZone && state.activeShipZone.id === zone.id;
      const pulse = 0.55 + Math.sin(state.time * 5) * 0.25;
      ctx.strokeStyle = active ? '#ffd447' : zone.color;
      ctx.globalAlpha = active ? 0.95 : pulse * 0.6;
      ctx.lineWidth = 1;
      ctx.strokeRect(
        Math.round(zone.x - zone.rx) + 0.5,
        Math.round(zone.y - zone.ry) + 0.5,
        zone.rx * 2,
        zone.ry * 2
      );
      ctx.globalAlpha = 1;
    }

    // 5. Dash ghosts inside ship
    const shipPlayerSheet = this._getPlayerSheet(state.player.armour, state.player.rank);
    for (const ghost of state.dashGhosts) {
      const ghostSheet = shipPlayerSheet[ghost.facing] || shipPlayerSheet.side;
      const sprite = ghostSheet.flash[0];
      ctx.save();
      ctx.globalAlpha = ghost.alpha * 0.4;
      this._drawSprite(ctx, sprite, ghost.x, ghost.y, ghost.flip);
      ctx.restore();
    }

    // 6. Space Marine Scout / Reiver (holstered peaceful walk around Gloria-X)
    const p = state.player;
    const px = Math.round(p.x);
    const py = Math.round(p.y);
    this._drawPixelShadow(ctx, px, py + 8, 12);
    const frameIdx = p.moving ? (Math.floor(state.time * 9) & 1) : 0;
    const facing = p.lastFacing || 'down';
    const sprite = shipPlayerSheet[facing].frames[frameIdx];
    this._drawSprite(ctx, sprite, px, py, facing === 'side' && p.lastFlip);
    if (p.rank === 'captain') {
      this._drawCaptainCrest(ctx, px, py, facing, p.lastFlip, frameIdx);
    } else if (p.rank === 'lieutenant') {
      this._drawLieutenantStripe(ctx, px, py, facing, p.lastFlip, frameIdx);
    } else if (p.rank === 'judiciar') {
      this._drawJudiciarCowl(ctx, px, py, facing, p.lastFlip, frameIdx);
    }

    // 7. Ambient 16-bit additive ship lighting (Drop Pad glow, Armoury forge glow, Cogitator glow)
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.55 + Math.sin(state.time * 3.5) * 0.15;
    this._stampGlow(ctx, this.glows.green, 384, 88);
    ctx.globalAlpha = 0.5;
    this._stampGlow(ctx, this.glows.red, 132, 74);
    ctx.globalAlpha = 0.45;
    this._stampGlow(ctx, this.glows.blue, 636, 74);
    ctx.restore();

    // 8. Floating [E] interaction prompt above active station
    if (state.activeShipZone) {
      const z = state.activeShipZone;
      const promptY = Math.round(z.y - z.ry - 14 + Math.sin(state.time * 6) * 1.5);
      const text = `[E] ${z.prompt}`;
      const boxW = text.length * 4 + 10;
      const bx = Math.round(z.x - boxW / 2);
      ctx.fillStyle = '#080910';
      ctx.fillRect(bx - 1, promptY - 3, boxW + 2, 11);
      ctx.fillStyle = '#182033';
      ctx.fillRect(bx, promptY - 2, boxW, 9);
      ctx.strokeStyle = '#ffd447';
      ctx.lineWidth = 1;
      ctx.strokeRect(bx + 0.5, promptY - 1.5, boxW - 1, 8);
      this._drawPixelText(ctx, text, Math.round(z.x), promptY, '#ffd447');
    }

    // Floating ship popups (e.g., UPGRADE PURCHASED!)
    for (const pop of state.popups) {
      this._drawPixelText(ctx, pop.text, Math.round(pop.x), Math.round(pop.y), pop.color);
    }

    ctx.restore();

    // 9. Crisp top-center 16-bit GLORIA-X Deck Locator Bar (unscrolled screen-space)
    const barW = 148;
    const barX = (WORLD_W - barW) >> 1;
    const barY = 5;
    ctx.fillStyle = 'rgba(8, 9, 16, 0.88)';
    ctx.fillRect(barX - 2, barY - 1, barW + 4, 15);
    ctx.strokeStyle = '#f5c747';
    ctx.lineWidth = 1;
    ctx.strokeRect(barX - 1.5, barY - 0.5, barW + 3, 14);
    this._drawPixelText(ctx, 'GLORIA-X CRUISER', WORLD_W >> 1, barY + 1, '#ffd447');

    // Mini ship progress track showing Scout's horizontal position across the wide deck
    const trackX = barX + 6;
    const trackW = barW - 12;
    const trackY = barY + 9;
    ctx.fillStyle = '#263247';
    ctx.fillRect(trackX, trackY, trackW, 2);
    // Wing markers: Armoury (red), Deploy (green), Employment (blue)
    ctx.fillStyle = '#ff475c';
    ctx.fillRect(trackX + Math.round((132 / SHIP_W) * trackW) - 2, trackY - 1, 4, 4);
    ctx.fillStyle = '#3df57d';
    ctx.fillRect(trackX + Math.round((384 / SHIP_W) * trackW) - 2, trackY - 1, 4, 4);
    ctx.fillStyle = '#6284f0';
    ctx.fillRect(trackX + Math.round((636 / SHIP_W) * trackW) - 2, trackY - 1, 4, 4);
    // Live Scout blip
    const blipX = trackX + Math.round((p.x / SHIP_W) * trackW);
    ctx.fillStyle = '#f4f8ff';
    ctx.fillRect(blipX - 1, trackY - 1, 3, 4);
  }

  _renderLightingPass(ctx, state, alarmOn, beaconXs) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    const isNecronMission = state.missionId === 'necron_incursion' || state.missionId === 'necron_vehicle';
    const isChaosMission = state.missionId === 'chaos_incursion' || state.missionId === 'chaos_vehicle';

    // Subtle pulsing forge-grate warm underglow (Gauss emerald on Necrons, hellfire red on Chaos!)
    const gratePulse = 0.42 + Math.sin(state.time * 3.2) * 0.14;
    ctx.globalAlpha = gratePulse;
    const grateGlow = isNecronMission ? this.glows.green : isChaosMission ? this.glows.red : this.glows.warm;
    for (const g of this.grateCoords) {
      this._stampGlow(ctx, grateGlow, g.x, g.y);
    }

    // Spawn Portal eerie glow
    for (const v of state.spawnVents) {
      ctx.globalAlpha = v.pulse > 0 ? 0.95 : (isNecronMission || isChaosMission ? 0.55 : 0.35);
      const portalGlow = isNecronMission
        ? this.glows.green
        : isChaosMission
          ? (v.pulse > 0 ? this.glows.warm : this.glows.red)
          : (v.pulse > 0 ? this.glows.purple : this.glows.green);
      this._stampGlow(ctx, portalGlow, v.x, v.y);
    }

    // Top wall breach sirens
    if (alarmOn) {
      ctx.globalAlpha = 0.7;
      for (const bx of beaconXs) {
        this._stampGlow(ctx, isNecronMission ? this.glows.green : this.glows.red, bx, 14);
      }
    }

    // Scout weapon muzzle flash dynamic light!
    if (state.player.muzzleTimer > 0) {
      ctx.globalAlpha = 0.95;
      const glow = state.player.weapon === 'sniper' ? this.glows.green : this.glows.warm;
      const lx = state.player.x + Math.cos(state.player.aimAngle) * 12;
      const ly = state.player.y + Math.sin(state.player.aimAngle) * 12;
      this._stampGlow(ctx, glow, lx, ly);
    }

    // Dash thruster blue aura (or warm fiery armored ram glow!) & Chaplain Litany aura
    if (state.player.dashTimer > 0) {
      ctx.globalAlpha = 0.85;
      this._stampGlow(ctx, state.player.isVehicle ? this.glows.warm : this.glows.blue, state.player.x, state.player.y);
    }
    for (const beam of state.lasBeams || []) {
      const pct = beam.life / beam.maxLife;
      ctx.globalAlpha = pct * 0.9;
      if (beam.kind === 'venom' || beam.kind === 'doomsday') {
        this._stampGlow(ctx, this.glows.green, beam.x1, beam.y1);
        this._stampGlow(ctx, this.glows.green, (beam.x1 + beam.x2) * 0.5, (beam.y1 + beam.y2) * 0.5);
        this._stampGlow(ctx, this.glows.green, beam.x2, beam.y2);
      } else {
        this._stampGlow(ctx, this.glows.blast, beam.x1, beam.y1);
        this._stampGlow(ctx, this.glows.red, beam.x2, beam.y2);
      }
    }
    if ((state.player.venomTicksRemaining || 0) > 0) {
      ctx.globalAlpha = 0.45 + Math.sin(state.time * 14) * 0.18;
      this._stampGlow(ctx, this.glows.green, state.player.x, state.player.y);
    }
    for (const bomb of state.enemyBombs || []) {
      ctx.globalAlpha = bomb.fuse < 0.9 ? 0.85 : 0.55;
      this._stampGlow(ctx, bomb.fuse < 0.9 ? this.glows.red : this.glows.green, bomb.x, bomb.y);
    }
    for (const e of state.enemies || []) {
      if (e.kind === 'daemon_prince' && ((e.daemonDashTelegraph || 0) > 0 || (e.daemonDashTimer || 0) > 0)) {
        ctx.globalAlpha = 0.85;
        this._stampGlow(ctx, this.glows.warm, e.x, e.y);
        ctx.globalAlpha = 0.65;
        this._stampGlow(ctx, this.glows.red, e.x, e.y);
      }
    }
    if ((state.player.litanyTimer || 0) > 0) {
      ctx.globalAlpha = 0.65 + Math.sin(state.time * 16) * 0.18;
      this._stampGlow(ctx, this.glows.warm, state.player.x, state.player.y);
      ctx.globalAlpha = 0.45;
      this._stampGlow(ctx, this.glows.red, state.player.x, state.player.y);
    }

    // Summoned allied Reivers grav-drop & muzzle light
    for (const ally of state.allies || []) {
      if (ally.life > ally.maxLife - 0.65) {
        ctx.globalAlpha = 0.78;
        this._stampGlow(ctx, this.glows.blue, ally.x, ally.y);
      }
      if (ally.muzzleTimer > 0) {
        ctx.globalAlpha = 0.75;
        this._stampGlow(
          ctx,
          this.glows.warm,
          ally.x + Math.cos(ally.aimAngle) * 11,
          ally.y + Math.sin(ally.aimAngle) * 11
        );
      }
    }

    // Active fiery explosions light up the whole sector!
    for (const exp of state.explosions) {
      const pct = exp.life / exp.maxLife;
      if (pct > 0.35) {
        ctx.globalAlpha = pct * 0.9;
        const glow = (exp.scale || 1) > 1.3 ? this.glows.blast : this.glows.warm;
        this._stampGlow(ctx, glow, exp.x, exp.y);
      }
    }

    // Active Hand Flamer / Razorback Flamestorm Cannon torrent lights up the deck!
    if (state.flamerTorrent && state.flamerTorrent.active) {
      const ft = state.flamerTorrent;
      const cos = Math.cos(ft.angle);
      const sin = Math.sin(ft.angle);
      if (ft.isFlamestorm) {
        ctx.globalAlpha = 0.92;
        this._stampGlow(ctx, this.glows.warm, ft.x + cos * 28, ft.y + sin * 28);
        ctx.globalAlpha = 0.85;
        this._stampGlow(ctx, this.glows.blast, ft.x + cos * 68, ft.y + sin * 68);
        ctx.globalAlpha = 0.75;
        this._stampGlow(ctx, this.glows.blast, ft.x + cos * 112, ft.y + sin * 112);
      } else {
        ctx.globalAlpha = 0.85;
        this._stampGlow(ctx, this.glows.warm, ft.x + cos * 16, ft.y + sin * 16);
        ctx.globalAlpha = 0.72;
        this._stampGlow(ctx, this.glows.blast, ft.x + cos * 34, ft.y + sin * 34);
      }
    }

    // Subtle emerald glow under dropped Necron Gauss Cores
    for (let i = 0; i < state.pickups.length; i++) {
      const item = state.pickups[i];
      if (item.type === 'gauss_core') {
        ctx.globalAlpha = 0.35;
        this._stampGlow(ctx, this.glows.green, item.x, item.y);
      }
    }

    // Glowing enemy projectiles (acid, Bio-Devourer magenta, crimson Barbgaunt/Chaos bolts/Warpfire, emerald Necron Gauss)
    for (let i = 0; i < state.bullets.length; i++) {
      const b = state.bullets[i];
      if (!b.fromPlayer) {
        const isFiery = b.kind === 'barb' || b.kind === 'warpfire' || b.kind === 'chaos_bolt' || b.kind === 'infernal_shell';
        const isDevourer = b.kind === 'devourer';
        const isTesla = b.kind === 'tesla';
        const isGaussOrb = b.kind === 'gauss_orb';
        const isGauss = b.kind === 'gauss';
        ctx.globalAlpha = b.kind === 'barb' || b.kind === 'warpfire' || b.kind === 'infernal_shell' || isGaussOrb ? 0.88 : (isGauss || isTesla || b.kind === 'chaos_bolt') ? 0.68 : isDevourer ? 0.45 : 0.5;
        this._stampGlow(ctx, b.kind === 'infernal_shell' ? this.glows.warm : isFiery ? this.glows.red : isDevourer ? this.glows.purple : this.glows.green, b.x, b.y);
      }
    }

    ctx.restore();
  }

  _stampGlow(ctx, glow, x, y) {
    ctx.drawImage(glow, Math.round(x - glow.width / 2), Math.round(y - glow.height / 2));
  }

  _drawVenomTelegraph(ctx, enemy, state) {
    const cos = Math.cos(enemy.venomAimAngle || 0);
    const sin = Math.sin(enemy.venomAimAngle || 0);
    const worldW = state.worldW || WORLD_W;
    const worldH = state.worldH || WORLD_H;
    const maxLen = Math.hypot(worldW, worldH);
    const imminent = enemy.venomTelegraphTimer < 0.25;
    const blink = (Math.floor(state.time * 24) & 1) === 0;
    let x = enemy.x + cos * 16;
    let y = enemy.y + sin * 16;

    // Bright charging core at the Carnifex Heavy Venom Cannon muzzle
    ctx.fillStyle = imminent && blink ? '#ff475c' : '#a8ff33';
    ctx.fillRect(Math.round(x) - 3, Math.round(y) - 3, 6, 6);
    ctx.fillStyle = '#f4ffe0';
    ctx.fillRect(Math.round(x) - 1, Math.round(y) - 1, 2, 2);

    ctx.fillStyle = imminent && blink ? 'rgba(255, 71, 92, 0.85)' : 'rgba(168, 255, 51, 0.72)';
    for (let step = 0; step < maxLen; step += 4) {
      x += cos * 4;
      y += sin * 4;
      if (x <= WALL_PAD || x >= worldW - WALL_PAD || y <= WALL_PAD || y >= worldH - WALL_PAD) break;
      if ((step & 4) === 0) {
        ctx.fillRect(Math.round(x) - 1, Math.round(y) - 1, 2, 2);
      }
    }
  }

  _drawDoomsdayTelegraph(ctx, enemy, state) {
    const baseAngle = enemy.doomLaserAngle || 0;
    const spreadOffsets = enemy.doomLaserSpread || [-0.44, -0.22, 0, 0.22, 0.44];
    const worldW = state.worldW || WORLD_W;
    const worldH = state.worldH || WORLD_H;
    const maxLen = Math.hypot(worldW, worldH);
    const imminent = enemy.doomLaserTelegraphTimer < 0.25;
    const blink = (Math.floor(state.time * 24) & 1) === 0;

    // Bright charging Doomsday Blaster crystal at Doomstalker crown
    ctx.fillStyle = imminent && blink ? '#ffffff' : '#3df57d';
    ctx.fillRect(Math.round(enemy.x) - 4, Math.round(enemy.y) - 12, 8, 6);
    ctx.fillStyle = '#e8fff2';
    ctx.fillRect(Math.round(enemy.x) - 2, Math.round(enemy.y) - 11, 4, 4);

    ctx.fillStyle = imminent && blink ? 'rgba(232, 255, 242, 0.88)' : 'rgba(61, 245, 125, 0.62)';
    for (const offset of spreadOffsets) {
      const ang = baseAngle + offset;
      const cos = Math.cos(ang);
      const sin = Math.sin(ang);
      let x = enemy.x + cos * 16;
      let y = enemy.y + sin * 16;
      for (let step = 0; step < maxLen; step += 5) {
        x += cos * 5;
        y += sin * 5;
        if (x <= WALL_PAD || x >= worldW - WALL_PAD || y <= WALL_PAD || y >= worldH - WALL_PAD) break;
        if ((step % 10) === 0) {
          ctx.fillRect(Math.round(x) - 1, Math.round(y) - 1, 2, 2);
        }
      }
    }
  }

  _drawLaserSight(ctx, state) {
    const p = state.player;
    const dx = Math.cos(p.aimAngle);
    const dy = Math.sin(p.aimAngle);
    const maxLen = 200;
    let x = p.x + dx * 10;
    let y = p.y + dy * 10;

    ctx.fillStyle = 'rgba(77, 255, 136, 0.42)';
    for (let step = 0; step < maxLen; step += 2) {
      x += dx * 2;
      y += dy * 2;
      if (x <= WALL_PAD || x >= WORLD_W - WALL_PAD || y <= WALL_PAD || y >= WORLD_H - WALL_PAD) break;
      let blocked = false;
      for (const obs of state.obstacles) {
        if (x >= obs.x && x <= obs.x + obs.w && y >= obs.y && y <= obs.y + obs.h) {
          blocked = true;
          break;
        }
      }
      if (blocked) break;
      if ((step & 2) === 0) {
        ctx.fillRect(Math.round(x), Math.round(y), 1, 1);
      }
    }
  }

  _drawFlamerTorrent(ctx, state) {
    const ft = state.flamerTorrent;
    const cos = Math.cos(ft.angle);
    const sin = Math.sin(ft.angle);
    const isStorm = Boolean(ft.isFlamestorm);
    const ignoreObs = Boolean(ft.ignoreObstacles);
    const range = ft.range || 50;
    const spread = ft.spreadPerPx || 1.0;
    const worldW = state.worldW || WORLD_W;
    const worldH = state.worldH || WORLD_H;
    const tAnim = state.time * 24;

    // Pre-cast rays across [-spread, +spread]; Hand Flamer clips on cover, Flamestorm Cannon sweeps straight over cover!
    const RAY_COUNT = isStorm ? 35 : 25;
    const stepFwd = isStorm ? 4 : 2;
    const rayMaxFwd = new Float32Array(RAY_COUNT);

    for (let r = 0; r < RAY_COUNT; r++) {
      const slope = ((r / (RAY_COUNT - 1)) * 2 - 1) * spread;
      const tongue = Math.sin(tAnim + r * 1.7) * (isStorm ? 5.5 : 2.5) + Math.cos(tAnim * 1.4 - r * 2.3) * (isStorm ? 3.5 : 1.5);
      const targetFwd = Math.max(4, range + tongue - Math.abs(slope) * (isStorm ? 6 : 4));
      let reached = 0;

      for (let fwd = stepFwd; fwd <= targetFwd; fwd += stepFwd) {
        const lat = fwd * slope;
        const wx = ft.x + cos * fwd - sin * lat;
        const wy = ft.y + sin * fwd + cos * lat;
        if (wx <= WALL_PAD || wx >= worldW - WALL_PAD || wy <= WALL_PAD || wy >= worldH - WALL_PAD) {
          break;
        }
        if (!ignoreObs) {
          let blocked = false;
          for (const obs of state.obstacles) {
            if (wx >= obs.x && wx <= obs.x + obs.w && wy >= obs.y && wy <= obs.y + obs.h) {
              blocked = true;
              break;
            }
          }
          if (blocked) break;
        }
        reached = fwd;
      }
      rayMaxFwd[r] = reached;
    }

    // Paint outer-to-inner (from tip back to nozzle) so hot gold/white core always glows cleanly on top!
    const pad = isStorm ? 2 : 0;
    for (let fwd = range + 6; fwd >= stepFwd; fwd -= stepFwd) {
      const frac = fwd / range;
      for (let r = 0; r < RAY_COUNT; r++) {
        if (fwd > rayMaxFwd[r]) continue;
        const slope = ((r / (RAY_COUNT - 1)) * 2 - 1) * spread;
        const edgeBias = Math.abs(slope) / spread;
        const shimmer = Math.sin(tAnim * 1.3 + fwd * 0.35 + r * 1.9);
        const heat = frac + edgeBias * 0.24 + shimmer * 0.08;

        if (frac > 0.84 && shimmer < -0.1) continue;

        const lat = fwd * slope;
        const wx = Math.round(ft.x + cos * fwd - sin * lat);
        const wy = Math.round(ft.y + sin * fwd + cos * lat);

        if (heat < 0.24) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(wx - 1 - (pad >> 1), wy - 1 - (pad >> 1), 3 + pad, 3 + pad);
        } else if (heat < 0.48) {
          ctx.fillStyle = '#ffd447';
          ctx.fillRect(wx - 1 - (pad >> 1), wy - 1 - (pad >> 1), 3 + pad, 3 + pad);
        } else if (heat < 0.72) {
          ctx.fillStyle = '#eb7d2d';
          ctx.fillRect(wx - 2 - (pad >> 1), wy - 2 - (pad >> 1), 4 + pad, 4 + pad);
          ctx.fillStyle = '#ffd447';
          ctx.fillRect(wx - 1, wy - 1, 2 + (pad >> 1), 2 + (pad >> 1));
        } else if (heat < 0.96) {
          ctx.fillStyle = '#ff511c';
          ctx.fillRect(wx - 2 - (pad >> 1), wy - 2 - (pad >> 1), 4 + pad, 4 + pad);
        } else {
          ctx.fillStyle = shimmer > 0.2 ? '#c92039' : '#5c2614';
          ctx.fillRect(wx - 1 - (pad >> 1), wy - 1 - (pad >> 1), 3 + pad, 3 + pad);
        }
      }
    }
  }

  _drawKnifeSlashes(ctx, slashes) {
    for (const sl of slashes) {
      const prog = 1 - sl.life / sl.maxLife; // 0 -> 1
      const halfArc = sl.arcHalfAngle || 1.15;
      const startA = sl.angle - halfArc * sl.dir;
      const endA = sl.angle + halfArc * sl.dir;
      const headA = startA + (endA - startA) * Math.min(1, prog * 1.35);
      const tailA = startA + (endA - startA) * Math.max(0, prog * 1.1 - 0.55);

      const steps = sl.isDaemonTail ? 38 : sl.isDeathleaperSlash ? 36 : (sl.isDoomstalkerSwing || sl.isDaemonSword) ? 34 : sl.isCarnifexCleave ? 32 : sl.isRelicBlade ? 28 : (sl.isCrozius || sl.isSkorpekhSlash) ? 22 : sl.isDual ? 20 : 16;
      for (let i = 0; i <= steps; i++) {
        const f = i / steps;
        const a = tailA + (headA - tailA) * f;
        const rOuter = sl.range - 3 + Math.sin(f * Math.PI) * ((sl.isCarnifexCleave || sl.isDeathleaperSlash || sl.isDoomstalkerSwing || sl.isDaemonSword || sl.isDaemonTail) ? 5 : sl.isRelicBlade ? 4 : 3);
        const rInner = rOuter - ((sl.isDoomstalkerSwing || sl.isDaemonSword || sl.isDeathleaperSlash) ? 14 : sl.isCarnifexCleave ? 13 : (sl.isRelicBlade || sl.isDaemonTail) ? 10 : (sl.isCrozius || sl.isSkorpekhSlash) ? 8 : sl.isDual ? 7 : 5);

        const ox = Math.round(sl.x + Math.cos(a) * rOuter);
        const oy = Math.round(sl.y + Math.sin(a) * rOuter);
        const ix = Math.round(sl.x + Math.cos(a) * rInner);
        const iy = Math.round(sl.y + Math.sin(a) * rInner);

        // Trailing Deathleaper, Daemon Sword/Tail, Doomstalker, Skorpekh, Carnifex, Relic Blade, Crozius, Dual Knives, or Knife
        if (sl.isSkorpekhSlash) {
          const rMid = (rOuter + rInner) * 0.5;
          const mx = Math.round(sl.x + Math.cos(a) * rMid);
          const my = Math.round(sl.y + Math.sin(a) * rMid);
          ctx.fillStyle = f > 0.55 ? '#ffffff' : f > 0.25 ? '#b8ffd2' : '#3df57d';
          ctx.fillRect(ox - 1, oy - 1, f > 0.40 ? 4 : 3, f > 0.40 ? 4 : 3);
          ctx.fillStyle = f > 0.45 ? '#3df57d' : '#167a42';
          ctx.fillRect(mx - 1, my - 1, 3, 3);
          ctx.fillStyle = f > 0.50 ? '#167a42' : '#0a2617';
          ctx.fillRect(ix, iy, 2, 2);
        } else if (sl.isDeathleaperSlash) {
          const rMid = (rOuter + rInner) * 0.5;
          const mx = Math.round(sl.x + Math.cos(a) * rMid);
          const my = Math.round(sl.y + Math.sin(a) * rMid);
          ctx.fillStyle = f > 0.62 ? '#ffffff' : f > 0.28 ? '#eb8cff' : '#ff475c';
          ctx.fillRect(ox - 2, oy - 2, f > 0.35 ? 5 : 4, f > 0.35 ? 5 : 4);
          ctx.fillStyle = f > 0.45 ? '#ff475c' : '#b955eb';
          ctx.fillRect(mx - 1, my - 1, 4, 4);
          ctx.fillStyle = f > 0.40 ? '#5e1f85' : '#2a0d42';
          ctx.fillRect(ix - 1, iy - 1, 3, 3);
        } else if (sl.isDaemonSword) {
          const rMid = (rOuter + rInner) * 0.5;
          const mx = Math.round(sl.x + Math.cos(a) * rMid);
          const my = Math.round(sl.y + Math.sin(a) * rMid);
          ctx.fillStyle = f > 0.58 ? '#ffffff' : f > 0.28 ? '#ffd447' : '#ff511c';
          ctx.fillRect(ox - 2, oy - 2, f > 0.35 ? 5 : 4, f > 0.35 ? 5 : 4);
          ctx.fillStyle = f > 0.45 ? '#ff511c' : '#c92039';
          ctx.fillRect(mx - 1, my - 1, 4, 4);
          ctx.fillStyle = f > 0.40 ? '#c92039' : '#6e1022';
          ctx.fillRect(ix - 1, iy - 1, 3, 3);
        } else if (sl.isDaemonTail) {
          const rMid = (rOuter + rInner) * 0.5;
          const mx = Math.round(sl.x + Math.cos(a) * rMid);
          const my = Math.round(sl.y + Math.sin(a) * rMid);
          ctx.fillStyle = f > 0.65 ? '#ffd447' : f > 0.30 ? '#ff475c' : '#851224';
          ctx.fillRect(ox - 1, oy - 1, f > 0.45 ? 4 : 3, f > 0.45 ? 4 : 3);
          ctx.fillStyle = f > 0.45 ? '#c92039' : '#3a1018';
          ctx.fillRect(mx - 1, my - 1, 3, 3);
          ctx.fillStyle = f > 0.50 ? '#ffd447' : '#18080c';
          ctx.fillRect(ix, iy, 2, 2);
        } else if (sl.isDoomstalkerSwing) {
          const rMid = (rOuter + rInner) * 0.5;
          const mx = Math.round(sl.x + Math.cos(a) * rMid);
          const my = Math.round(sl.y + Math.sin(a) * rMid);
          ctx.fillStyle = f > 0.55 ? '#ffffff' : f > 0.25 ? '#b8ffd2' : '#3df57d';
          ctx.fillRect(ox - 2, oy - 2, f > 0.35 ? 5 : 4, f > 0.35 ? 5 : 4);
          ctx.fillStyle = f > 0.45 ? '#3df57d' : '#167a42';
          ctx.fillRect(mx - 1, my - 1, 4, 4);
          ctx.fillStyle = f > 0.40 ? '#8fa6c9' : '#103b24';
          ctx.fillRect(ix - 1, iy - 1, 3, 3);
        } else if (sl.isCarnifexCleave) {
          const rMid = (rOuter + rInner) * 0.5;
          const mx = Math.round(sl.x + Math.cos(a) * rMid);
          const my = Math.round(sl.y + Math.sin(a) * rMid);
          ctx.fillStyle = f > 0.58 ? '#f2e4c4' : f > 0.25 ? '#ff475c' : '#eb8cff';
          ctx.fillRect(ox - 2, oy - 2, f > 0.35 ? 5 : 4, f > 0.35 ? 5 : 4);
          ctx.fillStyle = f > 0.45 ? '#ff475c' : '#eb8cff';
          ctx.fillRect(mx - 1, my - 1, 4, 4);
          ctx.fillStyle = f > 0.40 ? '#b955eb' : '#6b1448';
          ctx.fillRect(ix - 1, iy - 1, 3, 3);
        } else if (sl.isRelicBlade) {
          const rMid = (rOuter + rInner) * 0.5;
          const mx = Math.round(sl.x + Math.cos(a) * rMid);
          const my = Math.round(sl.y + Math.sin(a) * rMid);
          ctx.fillStyle = f > 0.60 ? '#ffffff' : f > 0.25 ? '#ffd447' : '#ff475c';
          ctx.fillRect(ox - 1, oy - 1, f > 0.40 ? 4 : 3, f > 0.40 ? 4 : 3);
          ctx.fillStyle = f > 0.45 ? '#ffe98a' : '#ff475c';
          ctx.fillRect(mx - 1, my - 1, 3, 3);
          ctx.fillStyle = f > 0.40 ? '#c92039' : '#6e1022';
          ctx.fillRect(ix, iy, 2, 2);
        } else if (sl.isCrozius) {
          const rMid = (rOuter + rInner) * 0.5;
          const mx = Math.round(sl.x + Math.cos(a) * rMid);
          const my = Math.round(sl.y + Math.sin(a) * rMid);
          ctx.fillStyle = f > 0.52 ? '#ffffff' : f > 0.22 ? '#fff4a3' : '#ffd447';
          ctx.fillRect(ox - 1, oy - 1, f > 0.42 ? 3 : 2, f > 0.42 ? 3 : 2);
          ctx.fillStyle = f > 0.45 ? '#ffd447' : '#c28625';
          ctx.fillRect(mx - 1, my - 1, 2, 2);
          ctx.fillStyle = f > 0.5 ? '#8cc4ff' : '#c28625';
          ctx.fillRect(ix, iy, 2, 2);
        } else if (sl.isDual) {
          ctx.fillStyle = f > 0.62 ? '#ffffff' : f > 0.28 ? '#ffe98a' : '#f5c747';
          ctx.fillRect(ox - 1, oy - 1, f > 0.45 ? 3 : 2, f > 0.45 ? 3 : 2);
          ctx.fillStyle = f > 0.48 ? '#8cc4ff' : '#3d7cf0';
          ctx.fillRect(ix, iy, 2, 2);
        } else {
          ctx.fillStyle = f > 0.65 ? '#ffffff' : f > 0.3 ? '#8cc4ff' : '#3d7cf0';
          ctx.fillRect(ox - 1, oy - 1, f > 0.5 ? 3 : 2, f > 0.5 ? 3 : 2);
          ctx.fillStyle = f > 0.5 ? '#8cc4ff' : '#224fa8';
          ctx.fillRect(ix, iy, 2, 2);
        }
      }
    }
  }

  _drawBullet(ctx, b, time) {
    const bx = Math.round(b.x);
    const by = Math.round(b.y);
    if (!b.fromPlayer) {
      if (b.kind === 'barb') {
        // Trailing crimson ember behind heavy slow Barbgaunt shell
        const tx = Math.round(b.x - b.vx * 0.032);
        const ty = Math.round(b.y - b.vy * 0.032);
        ctx.fillStyle = '#c92039';
        ctx.fillRect(tx - 1, ty - 1, 3, 3);
        const frame = this.sprites.barb[Math.floor(time * 14) & 1];
        ctx.drawImage(frame, bx - 4, by - 4);
        return;
      }
      if (b.kind === 'gauss_orb') {
        // Crackling Necron Overlord Gauss/Tachyon Energy Orb
        const tx = Math.round(b.x - b.vx * 0.028);
        const ty = Math.round(b.y - b.vy * 0.028);
        ctx.fillStyle = '#167a42';
        ctx.fillRect(tx - 1, ty - 1, 3, 3);
        const frame = this.sprites.gaussOrb[Math.floor(time * 14) & 1];
        ctx.drawImage(frame, bx - 4, by - 4);
        return;
      }
      if (b.kind === 'tesla') {
        // Crackling high-voltage Canoptek Doomstalker Tesla Cannon arc bolt!
        const len = Math.hypot(b.vx, b.vy) || 1;
        const ux = b.vx / len;
        const uy = b.vy / len;
        const px = -uy;
        const py = ux;
        for (let t = 0; t <= 10; t += 2) {
          const zig = ((Math.floor(time * 32) + t) & 2) ? 1.6 : -1.6;
          const ax = Math.round(b.x - ux * t + px * (t > 0 && t < 10 ? zig : 0));
          const ay = Math.round(b.y - uy * t + py * (t > 0 && t < 10 ? zig : 0));
          ctx.fillStyle = t < 3 ? '#ffffff' : t < 7 ? '#3df57d' : '#8cc4ff';
          ctx.fillRect(ax - 1, ay - 1, t < 5 ? 3 : 2, t < 5 ? 3 : 2);
        }
        return;
      }
      if (b.kind === 'gauss') {
        // Crisp blazing emerald Necron Gauss Flayer / Blaster beam bolt!
        const len = Math.hypot(b.vx, b.vy) || 1;
        const ux = b.vx / len;
        const uy = b.vy / len;
        for (let t = 0; t <= 8; t += 2) {
          const px = Math.round(b.x - ux * t);
          const py = Math.round(b.y - uy * t);
          ctx.fillStyle = t < 2 ? '#f4f8ff' : t < 6 ? '#3df57d' : '#167a42';
          ctx.fillRect(px - 1, py - 1, t < 4 ? 3 : 2, t < 4 ? 3 : 2);
        }
        return;
      }
      if (b.kind === 'infernal_shell') {
        // Blazing Daemon Prince Infernal Cannon explosive artillery shell!
        const tx1 = Math.round(b.x - b.vx * 0.025);
        const ty1 = Math.round(b.y - b.vy * 0.025);
        const tx2 = Math.round(b.x - b.vx * 0.05);
        const ty2 = Math.round(b.y - b.vy * 0.05);
        ctx.fillStyle = '#c92039';
        ctx.fillRect(tx2 - 2, ty2 - 2, 4, 4);
        ctx.fillStyle = '#ff511c';
        ctx.fillRect(tx1 - 2, ty1 - 2, 4, 4);
        const frame = this.sprites.infernalShell[Math.floor(time * 16) & 1];
        ctx.drawImage(frame, bx - (frame.width >> 1), by - (frame.height >> 1));
        return;
      }
      if (b.kind === 'warpfire') {
        // Swirling Khorne Bloodthirster hellfire warp orb
        const tx = Math.round(b.x - b.vx * 0.03);
        const ty = Math.round(b.y - b.vy * 0.03);
        ctx.fillStyle = '#ff511c';
        ctx.fillRect(tx - 1, ty - 1, 3, 3);
        const frame = this.sprites.warpfire[Math.floor(time * 14) & 1];
        ctx.drawImage(frame, bx - 4, by - 4);
        return;
      }
      if (b.kind === 'chaos_bolt') {
        // Heavy blazing crimson-gold Heretic Astartes Bolter shell!
        const tx = Math.round(b.x - b.vx * 0.018);
        const ty = Math.round(b.y - b.vy * 0.018);
        ctx.fillStyle = '#c92039';
        ctx.fillRect(tx - 1, ty - 1, 3, 3);
        ctx.fillStyle = '#080910';
        ctx.fillRect(bx - 2, by - 2, 4, 4);
        ctx.fillStyle = '#ff511c';
        ctx.fillRect(bx - 1, by - 1, 3, 2);
        ctx.fillStyle = '#ffd447';
        ctx.fillRect(bx - 1, by - 1, 2, 1);
        return;
      }
      if (b.kind === 'devourer') {
        // Carnifex Bio-Devourer fanning bone-magenta bio-borer darts!
        const tx = Math.round(b.x - b.vx * 0.02);
        const ty = Math.round(b.y - b.vy * 0.02);
        ctx.fillStyle = '#6b1448';
        ctx.fillRect(tx - 1, ty - 1, 3, 3);
        ctx.fillStyle = '#080910';
        ctx.fillRect(bx - 2, by - 2, 5, 5);
        ctx.fillStyle = '#eb8cff';
        ctx.fillRect(bx - 2, by - 1, 4, 3);
        ctx.fillStyle = '#f2e4c4';
        ctx.fillRect(bx - 1, by - 1, 2, 2);
        return;
      }
      const frame = this.sprites.acid[Math.floor(time * 12) & 1];
      ctx.drawImage(frame, bx - 3, by - 3);
      return;
    }

    if (b.kind === 'flame') {
      // 16-bit billowing Promethium flame puff (white-hot -> gold -> orange -> crimson -> smoke)
      const age = 1 - Math.max(0, b.life) / (b.maxLife || 0.31);
      if (age < 0.25) {
        ctx.fillStyle = '#ffd447';
        ctx.fillRect(bx - 2, by - 2, 4, 4);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(bx - 1, by - 1, 2, 2);
      } else if (age < 0.58) {
        ctx.fillStyle = '#ff511c';
        ctx.fillRect(bx - 3, by - 2, 6, 4);
        ctx.fillRect(bx - 2, by - 3, 4, 6);
        ctx.fillStyle = '#eb7d2d';
        ctx.fillRect(bx - 2, by - 2, 4, 4);
        ctx.fillStyle = '#ffd447';
        ctx.fillRect(bx - 1, by - 1, 2, 2);
      } else if (age < 0.84) {
        ctx.fillStyle = '#c92039';
        ctx.fillRect(bx - 3, by - 2, 6, 5);
        ctx.fillRect(bx - 2, by - 3, 4, 6);
        ctx.fillStyle = '#ff511c';
        ctx.fillRect(bx - 2, by - 1, 4, 3);
        ctx.fillStyle = '#eb7d2d';
        ctx.fillRect(bx - 1, by - 1, 2, 2);
      } else {
        ctx.fillStyle = '#5c2614';
        ctx.fillRect(bx - 2, by - 2, 4, 4);
        ctx.fillStyle = '#263247';
        ctx.fillRect(bx - 1, by - 1, 2, 2);
      }
    } else if (b.kind === 'sniper') {
      // Piercing emerald 16-bit rail/needle beam
      const len = Math.hypot(b.vx, b.vy) || 1;
      const ux = b.vx / len;
      const uy = b.vy / len;
      for (let t = 0; t <= 12; t += 2) {
        const px = Math.round(b.x - ux * t);
        const py = Math.round(b.y - uy * t);
        ctx.fillStyle = t < 4 ? '#f4f8ff' : t < 8 ? '#8fff24' : '#167a42';
        ctx.fillRect(px - 1, py - 1, t < 4 ? 3 : 2, t < 4 ? 3 : 2);
      }
    } else if (b.kind === 'pellet') {
      // Hot shotgun buckshot pellet
      const tx = Math.round(b.x - b.vx * 0.012);
      const ty = Math.round(b.y - b.vy * 0.012);
      ctx.fillStyle = '#ff511c';
      ctx.fillRect(tx, ty, 2, 2);
      ctx.fillStyle = '#080910';
      ctx.fillRect(bx - 1, by - 1, 3, 3);
      ctx.fillStyle = '#ffd447';
      ctx.fillRect(bx - 1, by - 1, 2, 2);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(bx, by, 1, 1);
    } else if (b.kind === 'absolvor') {
      // Heavy high-caliber Judiciar Absolvor Bolt Pistol shell (crimson-gold fiery tracer)
      const tx = Math.round(b.x - b.vx * 0.02);
      const ty = Math.round(b.y - b.vy * 0.02);
      ctx.fillStyle = '#c92039';
      ctx.fillRect(tx - 1, ty - 1, 3, 3);
      ctx.fillStyle = '#080910';
      ctx.fillRect(bx - 2, by - 2, 5, 5);
      ctx.fillStyle = '#ff475c';
      ctx.fillRect(bx - 2, by - 1, 4, 3);
      ctx.fillStyle = '#ffd447';
      ctx.fillRect(bx - 1, by - 1, 3, 2);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(bx - 1, by - 1, 2, 1);
    } else {
      // Heavy Mk-IV Bolter shell
      const tx = Math.round(b.x - b.vx * 0.015);
      const ty = Math.round(b.y - b.vy * 0.015);
      ctx.fillStyle = '#ff511c';
      ctx.fillRect(tx - 1, ty - 1, 2, 2);
      ctx.fillStyle = '#080910';
      ctx.fillRect(bx - 2, by - 2, 4, 4);
      ctx.fillStyle = '#ffd447';
      ctx.fillRect(bx - 1, by - 1, 3, 2);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(bx - 1, by - 1, 2, 1);
    }
  }

  _drawBarrel(ctx, barrel, time) {
    const px = Math.round(barrel.x);
    const py = Math.round(barrel.y);
    this._drawPixelShadow(ctx, px, py + 7, 12);
    const dangerBlink = barrel.hp < barrel.maxHp && ((Math.floor(time * 16) & 1) === 0);
    const sprite = (barrel.hitFlash > 0 || dangerBlink) ? this.sprites.barrelFlash : this.sprites.barrel;
    ctx.drawImage(sprite, px - 7, py - 9);
  }

  _drawPixelShadow(ctx, x, y, width) {
    const hw = width >> 1;
    ctx.fillStyle = 'rgba(8, 9, 16, 0.78)';
    ctx.fillRect(x - hw + 1, y - 1, width - 2, 3);
    ctx.fillRect(x - hw, y, width, 1);
  }

  _drawSprite(ctx, sprite, x, y, flip = false) {
    const hw = sprite.width >> 1;
    const hh = sprite.height >> 1;
    const px = Math.round(x);
    const py = Math.round(y);
    if (!flip) {
      ctx.drawImage(sprite, px - hw, py - hh);
      return;
    }
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(-1, 1);
    ctx.drawImage(sprite, -hw, -hh);
    ctx.restore();
  }

  _drawSpriteTransformed(ctx, sprite, x, y, flipX = false, flipY = false) {
    const hw = sprite.width >> 1;
    const hh = sprite.height >> 1;
    const px = Math.round(x);
    const py = Math.round(y);
    if (!flipX && !flipY) {
      ctx.drawImage(sprite, px - hw, py - hh);
      return;
    }
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);
    ctx.drawImage(sprite, -hw, -hh);
    ctx.restore();
  }

  _drawLasBeams(ctx, beams) {
    for (const b of beams) {
      const pct = Math.max(0, b.life / b.maxLife);
      const isVenom = b.kind === 'venom';
      const isDoomsday = b.kind === 'doomsday';
      ctx.save();
      ctx.lineCap = 'butt';
      // Outer corona (Necron emerald Doomsday, toxic bio-acid Venom, or crimson Razorback Lascannon)
      ctx.strokeStyle = isDoomsday
        ? `rgba(22, 122, 66, ${(pct * 0.90).toFixed(2)})`
        : isVenom
          ? `rgba(33, 105, 13, ${(pct * 0.90).toFixed(2)})`
          : `rgba(255, 71, 92, ${(pct * 0.85).toFixed(2)})`;
      ctx.lineWidth = Math.max(2, Math.round((isVenom ? 12 : isDoomsday ? 10 : 10) * pct));
      ctx.beginPath();
      ctx.moveTo(Math.round(b.x1), Math.round(b.y1));
      ctx.lineTo(Math.round(b.x2), Math.round(b.y2));
      ctx.stroke();

      // Inner high-energy beam
      ctx.strokeStyle = isDoomsday
        ? `rgba(61, 245, 125, ${(pct * 0.96).toFixed(2)})`
        : isVenom
          ? `rgba(168, 255, 51, ${(pct * 0.96).toFixed(2)})`
          : `rgba(255, 212, 71, ${(pct * 0.95).toFixed(2)})`;
      ctx.lineWidth = Math.max(1, Math.round((isVenom ? 7 : 6) * pct));
      ctx.beginPath();
      ctx.moveTo(Math.round(b.x1), Math.round(b.y1));
      ctx.lineTo(Math.round(b.x2), Math.round(b.y2));
      ctx.stroke();

      // Blinding beam core
      ctx.strokeStyle = isDoomsday
        ? `rgba(232, 255, 242, ${pct.toFixed(2)})`
        : isVenom
          ? `rgba(244, 255, 224, ${pct.toFixed(2)})`
          : `rgba(255, 255, 255, ${pct.toFixed(2)})`;
      ctx.lineWidth = Math.max(1, Math.round(2.5 * pct));
      ctx.beginPath();
      ctx.moveTo(Math.round(b.x1), Math.round(b.y1));
      ctx.lineTo(Math.round(b.x2), Math.round(b.y2));
      ctx.stroke();
      ctx.restore();
    }
  }

  _drawRazorback(ctx, player, state) {
    const px = Math.round(player.x);
    const py = Math.round(player.y);
    const isV = player.hullAxis === 'v';
    const sheet = this.sprites.razorback[isV ? 'v' : 'h'];
    const frameIdx = player.moving ? (Math.floor(state.time * 12) & 1) : 0;
    const sprite = player.hitFlash > 0 ? sheet.flash[frameIdx] : sheet.frames[frameIdx];

    this._drawPixelShadow(ctx, px, py + (isV ? 14 : 10), isV ? 22 : 30);

    const invulnSkip =
      player.invulnTimer > 0 &&
      player.dashTimer <= 0 &&
      player.hitFlash <= 0 &&
      ((Math.floor(state.time * 24) & 1) === 1);

    if (!invulnSkip) {
      this._drawSpriteTransformed(ctx, sprite, px, py, !isV && player.hullFlip, isV && player.hullFlip);
    }

    // Fiery golden Armored Ram shock-prow while dashing forwards!
    if (player.dashTimer > 0) {
      const ang = player.hullAngle || 0;
      const fx = Math.round(px + Math.cos(ang) * 15);
      const fy = Math.round(py + Math.sin(ang) * 15);
      ctx.fillStyle = '#ff511c';
      ctx.fillRect(fx - 4, fy - 4, 8, 8);
      ctx.fillStyle = '#ffd447';
      ctx.fillRect(fx - 3, fy - 3, 6, 6);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(fx - 1, fy - 1, 2, 2);
    }

    // 360-degree Rotating Razorback Turret (Twin Lascannon + Coaxial Rapid Storm Bolter!)
    const lasReady = (player.lascannonCooldown || 0) <= 0;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(player.aimAngle || 0);

    // Armored cobalt turret housing + steel rim
    ctx.fillStyle = '#080910';
    ctx.fillRect(-7, -7, 14, 14);
    ctx.fillStyle = '#11285c';
    ctx.fillRect(-6, -6, 12, 12);
    ctx.fillStyle = '#224fa8';
    ctx.fillRect(-5, -5, 10, 10);
    ctx.fillStyle = '#3d7cf0';
    ctx.fillRect(-4, -4, 7, 7);
    ctx.fillStyle = '#f5c747';
    ctx.fillRect(-2, -2, 4, 4);

    // Upper & lower Twin Lascannon barrels (glow fiery crimson-white when charged!)
    ctx.fillStyle = '#080910';
    ctx.fillRect(4, -6, 13, 4);
    ctx.fillRect(4, 2, 13, 4);
    ctx.fillStyle = '#3a4b66';
    ctx.fillRect(5, -5, 11, 2);
    ctx.fillRect(5, 3, 11, 2);
    ctx.fillStyle = lasReady ? '#ff475c' : '#5c2614';
    ctx.fillRect(7, -5, 5, 2);
    ctx.fillRect(7, 3, 5, 2);
    ctx.fillStyle = lasReady ? '#fff4a3' : '#8fa6c9';
    ctx.fillRect(14, -5, 2, 2);
    ctx.fillRect(14, 3, 2, 2);

    // Center Coaxial Twin Storm Bolter barrel
    ctx.fillStyle = '#080910';
    ctx.fillRect(5, -2, 10, 4);
    ctx.fillStyle = '#5a6f91';
    ctx.fillRect(6, -1, 8, 2);
    ctx.fillStyle = '#f4f8ff';
    ctx.fillRect(13, -1, 1, 2);

    if (player.muzzleTimer > 0) {
      ctx.drawImage(this.sprites.muzzle, 12, -4);
    }
    ctx.restore();

    // Reload bar or Lascannon 10s recharge micro-bar above Razorback
    if (player.reloadTimer > 0) {
      const pct = 1 - player.reloadTimer / player.reloadDuration;
      const bx = px - 12;
      const by = py - 18;
      ctx.fillStyle = '#080910';
      ctx.fillRect(bx, by, 24, 4);
      ctx.fillStyle = '#263247';
      ctx.fillRect(bx + 1, by + 1, 22, 2);
      ctx.fillStyle = '#ffd447';
      ctx.fillRect(bx + 1, by + 1, Math.round(22 * pct), 2);
    } else if ((player.lascannonCooldown || 0) > 0) {
      const pct = 1 - player.lascannonCooldown / (player.lascannonCooldownMax || 10);
      const bx = px - 12;
      const by = py - 18;
      ctx.fillStyle = '#080910';
      ctx.fillRect(bx, by, 24, 3);
      ctx.fillStyle = '#2b1218';
      ctx.fillRect(bx + 1, by + 1, 22, 1);
      ctx.fillStyle = '#ff475c';
      ctx.fillRect(bx + 1, by + 1, Math.round(22 * pct), 1);
    }
  }

  _drawVehicleRadar(ctx, state) {
    const rw = 64;
    const rh = 32;
    const rx = WORLD_W - rw - 6;
    const ry = 6;
    const worldW = state.worldW || VEHICLE_W;
    const worldH = state.worldH || VEHICLE_H;

    ctx.fillStyle = 'rgba(8, 12, 22, 0.82)';
    ctx.fillRect(rx - 1, ry - 1, rw + 2, rh + 2);
    ctx.strokeStyle = '#f5c747';
    ctx.lineWidth = 1;
    ctx.strokeRect(rx - 0.5, ry - 0.5, rw + 1, rh + 1);

    // Viewport camera window outline
    const vx = rx + Math.round(((state.cameraX || 0) / worldW) * rw);
    const vy = ry + Math.round(((state.cameraY || 0) / worldH) * rh);
    const vw = Math.round((WORLD_W / worldW) * rw);
    const vh = Math.round((WORLD_H / worldH) * rh);
    ctx.strokeStyle = 'rgba(140, 196, 255, 0.45)';
    ctx.strokeRect(vx + 0.5, vy + 0.5, vw, vh);

    // Enemy blips (Wave 8 Bosses pulse larger in bright crimson-gold; invisible stealthed Leapers stay hidden!)
    const isNecron = state.missionId === 'necron_vehicle';
    for (const e of state.enemies) {
      if (e.isStealthed) continue;
      const ex = rx + Math.round((e.x / worldW) * rw);
      const ey = ry + Math.round((e.y / worldH) * rh);
      if (e.isWaveBoss) {
        ctx.fillStyle = ((Math.floor(state.time * 8) & 1) === 0) ? '#ff475c' : '#f4f8ff';
        ctx.fillRect(ex - 1, ey - 1, 4, 4);
      } else {
        ctx.fillStyle = isNecron ? '#3df57d' : '#ff475c';
        ctx.fillRect(ex, ey, 2, 2);
      }
    }

    // Razorback blip
    const px = rx + Math.round((state.player.x / worldW) * rw);
    const py = ry + Math.round((state.player.y / worldH) * rh);
    ctx.fillStyle = '#ffd447';
    ctx.fillRect(px - 1, py - 1, 3, 3);
  }

  _getAimOctant(angle) {
    if (!Number.isFinite(angle)) return 0;
    return ((Math.round(angle / (Math.PI / 4)) % 8) + 8) % 8;
  }

  _getPlayerSheet(armour, rank = null) {
    if (rank === 'chaplain') return this.sprites.chaplain;
    if (armour === 'tacticus') return this.sprites.tacticus;
    if (armour === 'reiver') return this.sprites.reiver;
    return this.sprites.scout;
  }

  _drawScout(ctx, player, state) {
    const px = Math.round(player.x);
    const py = Math.round(player.y);
    this._drawPixelShadow(ctx, px, py + 8, 12);

    // Subtle pulsing golden battle ring beneath Chaplain during active 15s Litany of Hate!
    if ((player.litanyTimer || 0) > 0) {
      const pulse = Math.round(Math.sin(state.time * 14) * 1);
      ctx.strokeStyle = '#ffd447';
      ctx.lineWidth = 1;
      ctx.strokeRect(px - 9 - pulse + 0.5, py + 4 + 0.5, 18 + pulse * 2, 7);
    }

    const octant = this._getAimOctant(player.aimAngle);
    const facing = octant === 6 ? 'up' : octant === 2 ? 'down' : 'side';
    const flipBody = octant === 3 || octant === 4 || octant === 5;
    player.lastFacing = facing;
    player.lastFlip = flipBody;

    const frameIdx = player.moving ? (Math.floor(state.time * 10) & 1) : 0;
    const armourSheet = this._getPlayerSheet(player.armour, player.rank);
    const sheet = armourSheet[facing];
    const sprite = player.hitFlash > 0 ? sheet.flash[frameIdx] : sheet.frames[frameIdx];

    const invulnSkip =
      player.invulnTimer > 0 &&
      player.dashTimer <= 0 &&
      player.hitFlash <= 0 &&
      ((Math.floor(state.time * 24) & 1) === 1);

    const weaponBeforeBody = octant === 5 || octant === 6 || octant === 7;
    if (weaponBeforeBody) {
      this._drawWeapon(ctx, px, py, octant, player);
    }

    if (!invulnSkip) {
      this._drawSprite(ctx, sprite, px, py, facing === 'side' && flipBody);
      if (player.hitFlash <= 0) {
        if (player.rank === 'captain') {
          this._drawCaptainCrest(ctx, px, py, facing, flipBody, frameIdx);
        } else if (player.rank === 'lieutenant') {
          this._drawLieutenantStripe(ctx, px, py, facing, flipBody, frameIdx);
        } else if (player.rank === 'judiciar') {
          this._drawJudiciarCowl(ctx, px, py, facing, flipBody, frameIdx);
        }
      }
    }

    if (!weaponBeforeBody) {
      this._drawWeapon(ctx, px, py, octant, player);
    }

    // Crisp 16-bit reload bar above Scout
    if (player.reloadTimer > 0) {
      const pct = 1 - player.reloadTimer / player.reloadDuration;
      const bx = px - 9;
      const by = py - 14;
      ctx.fillStyle = '#080910';
      ctx.fillRect(bx, by, 18, 4);
      ctx.fillStyle = '#263247';
      ctx.fillRect(bx + 1, by + 1, 16, 2);
      ctx.fillStyle = '#ffd447';
      ctx.fillRect(bx + 1, by + 1, Math.round(16 * pct), 2);
    }
  }

  _drawLieutenantStripe(ctx, px, py, facing, flip = false, frameIdx = 0) {
    // Classic Primaris Lieutenant white-bordered crimson helmet stripe
    const sy = py - 9 + frameIdx;
    if (facing === 'side') {
      const sx = flip ? px - 3 : px - 1;
      ctx.fillStyle = '#f4f8ff';
      ctx.fillRect(sx, sy, 4, 2);
      ctx.fillStyle = '#ff334b';
      ctx.fillRect(sx, sy, 4, 1);
    } else {
      ctx.fillStyle = '#f4f8ff';
      ctx.fillRect(px - 2, sy, 4, 2);
      ctx.fillStyle = '#ff334b';
      ctx.fillRect(px - 1, sy, 2, 2);
    }
  }

  _drawCaptainCrest(ctx, px, py, facing, flip = false, frameIdx = 0) {
    // Iconic Primaris Captain Golden Iron Halo & Crimson Helmet Plume
    const sy = py - 11 + frameIdx;
    // Golden Iron Halo arc behind helmet
    ctx.fillStyle = '#080910';
    ctx.fillRect(px - 4, sy, 8, 2);
    ctx.fillStyle = '#ffd447';
    ctx.fillRect(px - 3, sy, 6, 1);
    ctx.fillStyle = '#fff4a3';
    ctx.fillRect(px - 1, sy - 1, 2, 1);
    // Bold crimson Centurion crest atop crown
    const cx = facing === 'side' ? (flip ? px - 2 : px - 1) : px - 1;
    ctx.fillStyle = '#c92039';
    ctx.fillRect(cx, sy + 1, 3, 2);
    ctx.fillStyle = '#ff475c';
    ctx.fillRect(cx + 1, sy + 1, 1, 1);
  }

  _drawJudiciarCowl(ctx, px, py, facing, flip = false, frameIdx = 0) {
    // Iconic Primaris Judiciar black hooded cowl, bone skull half-mask & Tempormortis gold glint
    const hy = py - 10 + frameIdx;
    ctx.fillStyle = '#080910';
    ctx.fillRect(px - 4, hy, 8, 4);
    ctx.fillStyle = '#182030';
    ctx.fillRect(px - 3, hy, 6, 3);
    if (facing !== 'up') {
      // Pale ivory Chaplain skull mask + glowing golden eye lens
      const mx = facing === 'side' ? (flip ? px - 3 : px) : px - 2;
      const mw = facing === 'side' ? 3 : 4;
      ctx.fillStyle = '#f2e4c4';
      ctx.fillRect(mx, hy + 2, mw, 2);
      ctx.fillStyle = '#fff042';
      if (facing === 'side') {
        ctx.fillRect(flip ? px - 2 : px + 1, hy + 2, 1, 1);
      } else {
        ctx.fillRect(px - 2, hy + 2, 1, 1);
        ctx.fillRect(px + 1, hy + 2, 1, 1);
      }
    }
    // Crimson-gold Chaplain collar accent & Tempormortis charm glint
    ctx.fillStyle = '#c92039';
    ctx.fillRect(px - 3, hy + 4, 6, 1);
    ctx.fillStyle = '#ffd447';
    ctx.fillRect(px - 1, hy + 4, 2, 1);
  }

  _drawAllyReiver(ctx, ally, state) {
    const ax = Math.round(ally.x);
    const ay = Math.round(ally.y);
    this._drawPixelShadow(ctx, ax, ay + 8, 12);

    const isTacticus = ally.kind === 'tacticus';
    const octant = this._getAimOctant(ally.aimAngle);
    const facing = ally.facing || 'down';
    const flipBody = Boolean(ally.flip);
    const frameIdx = ally.moving ? (Math.floor(state.time * 10) & 1) : 0;
    const sheetGroup = isTacticus ? this.sprites.tacticus : this.sprites.reiver;
    const sheet = sheetGroup[facing] || sheetGroup.down;
    const sprite = ally.hitFlash > 0 ? sheet.flash[frameIdx] : sheet.frames[frameIdx];

    const extractingBlink = ally.life < 2.5 && ((Math.floor(state.time * 14) & 1) === 0);
    const weaponBeforeBody = octant === 5 || octant === 6 || octant === 7;
    const fakeWeaponHolder = { weapon: 'bolter', muzzleTimer: ally.muzzleTimer || 0 };

    ctx.save();
    if (extractingBlink) ctx.globalAlpha = 0.45;

    if (weaponBeforeBody) {
      this._drawWeapon(ctx, ax, ay, octant, fakeWeaponHolder);
    }
    this._drawSprite(ctx, sprite, ax, ay, facing === 'side' && flipBody);
    if (!weaponBeforeBody) {
      this._drawWeapon(ctx, ax, ay, octant, fakeWeaponHolder);
    }

    // Crisp 16-bit friendly squad marker & mini HP bar (gold-trimmed for Captain's Tacticus Marines!)
    const bw = isTacticus ? 14 : 12;
    const bx = ax - (bw >> 1);
    const by = ay - 14;
    ctx.fillStyle = isTacticus ? '#ffd447' : '#080910';
    ctx.fillRect(bx, by, bw, 3);
    ctx.fillStyle = '#182438';
    ctx.fillRect(bx + 1, by + 1, bw - 2, 1);
    ctx.fillStyle = '#3df57d';
    ctx.fillRect(bx + 1, by + 1, Math.max(1, Math.round((bw - 2) * (ally.hp / ally.maxHp))), 1);
    // Friendly chevron pip above bar (gold for Tacticus Honour Guard, cyan for Reivers)
    ctx.fillStyle = isTacticus ? '#ffd447' : '#8cc4ff';
    ctx.fillRect(ax - 1, by - 2, 2, 1);
    ctx.restore();
  }

  _drawWeapon(ctx, px, py, octant, player) {
    const weaponSprites = this.sprites.weapons[player.weapon] || this.sprites.weapons.bolter;
    const isSniper = player.weapon === 'sniper';
    const isRelicBlade = player.weapon === 'relicBlade';
    const isCrozius = player.weapon === 'crozius';
    const reach = isRelicBlade ? 3 : (isSniper || isCrozius) ? 2 : 0;
    const firing = player.muzzleTimer > 0;

    const configs = [
      { key: 'e', flip: false, ox: 7 + reach, oy: 1, mx: 13 + reach, my: 0, rx: -2, ry: 0 },
      { key: 'se', flip: false, ox: 5 + reach, oy: 4 + reach, mx: 10 + reach, my: 9 + reach, rx: -1, ry: -1 },
      { key: 's', flip: false, ox: 0, oy: 7 + reach, mx: 0, my: 13 + reach, rx: 0, ry: -2 },
      { key: 'se', flip: true, ox: -(5 + reach), oy: 4 + reach, mx: -(10 + reach), my: 9 + reach, rx: 1, ry: -1 },
      { key: 'e', flip: true, ox: -(7 + reach), oy: 1, mx: -(13 + reach), my: 0, rx: 2, ry: 0 },
      { key: 'ne', flip: true, ox: -(5 + reach), oy: -(4 + reach), mx: -(10 + reach), my: -(9 + reach), rx: 1, ry: 1 },
      { key: 'n', flip: false, ox: 0, oy: -(7 + reach), mx: 0, my: -(13 + reach), rx: 0, ry: 2 },
      { key: 'ne', flip: false, ox: 5 + reach, oy: -(4 + reach), mx: 10 + reach, my: -(9 + reach), rx: -1, ry: 1 },
    ];
    const cfg = configs[octant] || configs[0];
    const wx = px + cfg.ox + (firing ? cfg.rx : 0);
    const wy = py + cfg.oy + (firing ? cfg.ry : 0);

    this._drawSprite(ctx, weaponSprites[cfg.key], wx, wy, cfg.flip);

    if (firing) {
      ctx.drawImage(this.sprites.muzzle, px + cfg.mx - 4, py + cfg.my - 4);
    }
  }

  _drawTyranid(ctx, enemy, time) {
    // Von Ryan's Leapers & Deathleaper stay completely invisible while cloaked!
    if ((enemy.kind === 'von_ryans_leaper' || enemy.kind === 'deathleaper') && enemy.isStealthed) return;

    const px = Math.round(enemy.x);
    const py = Math.round(enemy.y);
    const sheet = this.sprites[enemy.kind];
    if (!sheet) return;
    const stunned = (enemy.stunTimer || 0) > 0;
    const frameIdx = stunned ? 0 : (Math.floor(time * enemy.animSpeed + enemy.animOffset) & 1);
    const sprite = enemy.hitFlash > 0 ? sheet.flash[frameIdx] : sheet.frames[frameIdx];

    const isCarnifex = enemy.kind === 'carnifex';
    const isDeathleaper = enemy.kind === 'deathleaper';
    const isDoomstalker = enemy.kind === 'doomstalker';
    const isDaemonPrince = enemy.kind === 'daemon_prince';
    const isWarrior = enemy.kind === 'warrior';
    const isCryptek = enemy.kind === 'cryptek';
    const isBloodthirster = enemy.kind === 'bloodthirster';
    const isBoss = isCarnifex || isDeathleaper || isDoomstalker || isDaemonPrince || isWarrior || isCryptek || isBloodthirster;
    const isBarb = enemy.kind === 'barbgaunt';
    const isImmortal = enemy.kind === 'immortal';
    const isSkorpekh = enemy.kind === 'skorpekh_destroyer';
    const isChaosMarine = enemy.kind === 'chaos_marine';
    const isBerzerker = enemy.kind === 'berzerker';
    const isElite = isBarb || isImmortal || isSkorpekh || isChaosMarine || isBerzerker;
    const isStealer = enemy.kind === 'genestealer';
    const isLeaper = enemy.kind === 'von_ryans_leaper';
    const isFlayed = enemy.kind === 'flayed_one';
    const isBloodletter = enemy.kind === 'bloodletter';
    const isFleshHound = enemy.kind === 'flesh_hound';
    const isFlanker = isStealer || isLeaper || isFlayed || isBloodletter || isFleshHound;
    const shadowW = (isCarnifex || isDeathleaper || isDoomstalker || isDaemonPrince) ? 28 : isBoss ? 19 : isSkorpekh ? 18 : isElite ? 16 : isLeaper ? 14 : isFlanker ? 12 : 11;
    const shadowY = (isCarnifex || isDeathleaper || isDoomstalker || isDaemonPrince) ? 13 : isBoss ? 10 : isSkorpekh ? 10 : isElite ? 8 : isLeaper ? 9 : isFlanker ? 8 : 7;

    this._drawPixelShadow(ctx, px, py + shadowY, shadowW);
    if (isDaemonPrince && (enemy.daemonDashTelegraph || 0) > 0 && ((Math.floor(time * 24) & 1) === 0)) {
      const r = 18;
      ctx.fillStyle = '#ffd447';
      ctx.fillRect(px - r, py - r, 6, 2);
      ctx.fillRect(px - r, py - r, 2, 6);
      ctx.fillRect(px + r - 5, py - r, 6, 2);
      ctx.fillRect(px + r - 1, py - r, 2, 6);
      ctx.fillRect(px - r, py + r - 1, 6, 2);
      ctx.fillRect(px - r, py + r - 5, 2, 6);
      ctx.fillRect(px + r - 5, py + r - 1, 6, 2);
      ctx.fillRect(px + r - 1, py + r - 5, 2, 6);
    }
    this._drawSprite(ctx, sprite, px, py, enemy.facingLeft);
    if (isLeaper && (enemy.leapWindup || 0) > 0 && ((Math.floor(time * 26) & 1) === 0)) {
      ctx.fillStyle = '#ff475c';
      ctx.fillRect(px - 6, py - 12, 12, 2);
      ctx.fillStyle = '#f4f8ff';
      ctx.fillRect(px - 2, py - 13, 4, 2);
    }

    // 16-bit segmented health bar above damaged heavy enemies (Wave 8 Boss uses dedicated top Boss Health Bar HUD!)
    if (!enemy.isWaveBoss && enemy.hp < enemy.maxHp && (isBoss || isElite || isFlanker)) {
      const w = isBloodthirster ? 24 : isBoss ? 22 : (isElite || isLeaper) ? 18 : 14;
      const bx = px - (w >> 1);
      const by = py - (isBoss ? 17 : (isElite || isLeaper) ? 15 : 13);
      const goldTrim = isCryptek || isSkorpekh || isBloodthirster || isBerzerker || isLeaper || (isWarrior && enemy.maxHp > 260);
      ctx.fillStyle = goldTrim ? '#ffd447' : '#080910';
      ctx.fillRect(bx, by, w, 4);
      ctx.fillStyle = '#182030';
      ctx.fillRect(bx + 1, by + 1, w - 2, 2);
      ctx.fillStyle = isCryptek || isImmortal || isSkorpekh
        ? '#3df57d'
        : isLeaper
          ? '#eb8cff'
          : isBloodthirster || isBerzerker || isChaosMarine || isBloodletter || isFleshHound || isWarrior || isFlayed
            ? '#ff475c'
            : isBarb
              ? '#ff511c'
              : '#6284f0';
      ctx.fillRect(bx + 1, by + 1, Math.max(1, Math.round((w - 2) * (enemy.hp / enemy.maxHp))), 2);
    }

    // Crisp 16-bit Tempormortis stasis stun halo above stunned enemies!
    if (stunned) {
      const sy = py - (isBoss ? 19 : isElite ? 17 : 14);
      const orbit = Math.round(Math.sin(time * 26) * 4);
      ctx.fillStyle = '#080910';
      ctx.fillRect(px - 6, sy, 12, 3);
      ctx.fillStyle = '#8cc4ff';
      ctx.fillRect(px - 5, sy + 1, 10, 1);
      ctx.fillStyle = '#ffd447';
      ctx.fillRect(px + orbit - 1, sy, 2, 2);
      ctx.fillRect(px - orbit - 1, sy + 1, 2, 2);
    }
  }

  _drawPixelText(ctx, text, centerX, y, color) {
    const str = text.toUpperCase();
    const totalW = str.length * 4 - 1;
    let cursorX = centerX - (totalW >> 1);

    for (const ch of str) {
      const glyph = PIXEL_FONT[ch] || PIXEL_FONT[' '];
      for (let gy = 0; gy < 5; gy++) {
        const row = glyph[gy];
        for (let gx = 0; gx < 3; gx++) {
          if (row[gx] !== '1') continue;
          ctx.fillStyle = '#080910';
          ctx.fillRect(cursorX + gx + 1, y + gy + 1, 1, 1);
          ctx.fillStyle = color;
          ctx.fillRect(cursorX + gx, y + gy, 1, 1);
        }
      }
      cursorX += 4;
    }
  }

  _drawReticle(ctx, state) {
    const mx = Math.round(state.mouse.x);
    const my = Math.round(state.mouse.y);
    const isSniper = state.player.weapon === 'sniper';
    const isShotgun = state.player.weapon === 'shotgun';
    const isFlamer = state.player.weapon === 'flamer';
    const isKnife = state.player.weapon === 'knife';
    const isDualKnife = state.player.weapon === 'dualKnife';
    const isRelicBlade = state.player.weapon === 'relicBlade';
    const isCrozius = state.player.weapon === 'crozius';
    const isAbsolvor = state.player.weapon === 'absolvor';
    const isLascannon = state.player.weapon === 'lascannon';
    const isStormBolter = state.player.weapon === 'stormBolter';
    const isFlamestorm = state.player.weapon === 'flamestorm';
    const baseR = isFlamestorm ? 10 : isRelicBlade ? 9 : (isFlamer || isLascannon) ? 8 : (isShotgun || isDualKnife || isCrozius) ? 7 : (isKnife || isStormBolter) ? 6 : isSniper ? 4 : 5;
    const r = state.player.muzzleTimer > 0 ? baseR + 2 : baseR;
    const color = state.player.reloadTimer > 0
      ? '#ffd447'
      : isFlamestorm
        ? '#ff511c'
        : isLascannon
        ? ((state.player.lascannonCooldown || 0) > 0 ? '#ffd447' : '#ff475c')
        : isStormBolter
          ? '#8cc4ff'
          : isRelicBlade
            ? '#ff5c70'
            : (isAbsolvor || isCrozius)
              ? '#ffd447'
          : isFlamer
            ? '#ff511c'
            : isDualKnife
              ? '#ffe98a'
              : isKnife
                ? '#8cc4ff'
                : isShotgun
                  ? '#ff8a24'
                  : '#3df57d';

    // Dark pixel shadow
    ctx.fillStyle = '#080910';
    ctx.fillRect(mx - r, my - r + 1, 3, 1);
    ctx.fillRect(mx + r - 2, my - r + 1, 3, 1);
    ctx.fillRect(mx - r, my + r + 1, 3, 1);
    ctx.fillRect(mx + r - 2, my + r + 1, 3, 1);

    // 16-bit targeting brackets
    ctx.fillStyle = color;
    ctx.fillRect(mx - r, my - r, 3, 1);
    ctx.fillRect(mx - r, my - r, 1, 3);
    ctx.fillRect(mx + r - 2, my - r, 3, 1);
    ctx.fillRect(mx + r, my - r, 1, 3);
    ctx.fillRect(mx - r, my + r, 3, 1);
    ctx.fillRect(mx - r, my + r - 2, 1, 3);
    ctx.fillRect(mx + r - 2, my + r, 3, 1);
    ctx.fillRect(mx + r, my + r - 2, 1, 3);
    ctx.fillRect(mx, my, 1, 1);
  }
}
