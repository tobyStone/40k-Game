import { createSpriteSheet } from './sprites.js';

export const TILE_SIZE = 16;
export const WORLD_W = 256; // 16 tiles wide (classic NES 256px width in 16:9!)
export const WORLD_H = 144; // 9 tiles tall
export const WALL_PAD = 16;

// Compact 3x5 8-bit bitmap font for crisp floating score & combat popups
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
  '!': ['010', '010', '010', '000', '010'],
  'A': ['010', '101', '111', '101', '101'],
  'D': ['110', '101', '101', '101', '110'],
  'E': ['111', '100', '110', '100', '111'],
  'H': ['101', '101', '111', '101', '101'],
  'L': ['100', '100', '100', '100', '111'],
  'M': ['101', '111', '101', '101', '101'],
  'O': ['111', '101', '101', '101', '111'],
  'P': ['111', '101', '111', '100', '100'],
  'R': ['110', '101', '110', '101', '101'],
  'V': ['101', '101', '101', '101', '010'],
  'W': ['101', '101', '101', '111', '101'],
  ' ': ['000', '000', '000', '000', '000'],
};

function makeLayer(width, height) {
  if (typeof OffscreenCanvas !== 'undefined') {
    return new OffscreenCanvas(width, height);
  }
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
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
    this.floorLayer = makeLayer(WORLD_W, WORLD_H);
    this.decalLayer = makeLayer(WORLD_W, WORLD_H);
    this.decalCtx = this.decalLayer.getContext('2d');
    this.decalCtx.imageSmoothingEnabled = false;
  }

  bakeArena(obstacles) {
    const ctx = this.floorLayer.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    const cols = WORLD_W / TILE_SIZE;
    const rows = WORLD_H / TILE_SIZE;
    const { floorA, floorB, grate, wallTop, wallSide, wallBottom, crate } = this.sprites.tiles;

    // 1. Lay 16x16 8-bit tiles across the 16x9 battlefield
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
          const isGrate =
            ((r === 2 || r === 6) && (c === 6 || c === 9)) ||
            (r === 4 && (c === 3 || c === 12));
          const tile = isGrate ? grate : (((r + c) & 1) === 0 ? floorA : floorB);
          ctx.drawImage(tile, x, y);
        }
      }
    }

    // 2. Inner crisp 1px dark rim around walkable deck
    ctx.fillStyle = '#090a14';
    ctx.fillRect(WALL_PAD, WALL_PAD, WORLD_W - WALL_PAD * 2, 1);
    ctx.fillRect(WALL_PAD, WORLD_H - WALL_PAD - 1, WORLD_W - WALL_PAD * 2, 1);
    ctx.fillRect(WALL_PAD, WALL_PAD, 1, WORLD_H - WALL_PAD * 2);
    ctx.fillRect(WORLD_W - WALL_PAD - 1, WALL_PAD, 1, WORLD_H - WALL_PAD * 2);

    // 3. Central Imperial drop-pad markings (pixel-crisp gold/steel emblem)
    const cx = WORLD_W >> 1;
    const cy = WORLD_H >> 1;
    ctx.fillStyle = '#39486b';
    // Outer corner brackets
    ctx.fillRect(cx - 18, cy - 14, 6, 1);
    ctx.fillRect(cx - 18, cy - 14, 1, 6);
    ctx.fillRect(cx + 12, cy - 14, 6, 1);
    ctx.fillRect(cx + 17, cy - 14, 1, 6);
    ctx.fillRect(cx - 18, cy + 13, 6, 1);
    ctx.fillRect(cx - 18, cy + 8, 1, 6);
    ctx.fillRect(cx + 12, cy + 13, 6, 1);
    ctx.fillRect(cx + 17, cy + 8, 1, 6);
    // Subtle gold Imperial wing mark at center
    ctx.fillStyle = '#6b5324';
    ctx.fillRect(cx - 7, cy - 1, 14, 2);
    ctx.fillRect(cx - 5, cy - 3, 10, 1);
    ctx.fillRect(cx - 3, cy + 2, 6, 1);
    ctx.fillRect(cx - 1, cy - 4, 2, 8);

    // 4. Armored Munitorum crates with 8-bit stepped shadow
    for (const obs of obstacles) {
      // Crisp 8-bit dark shadow
      ctx.fillStyle = '#090a14';
      ctx.fillRect(obs.x + 2, obs.y + obs.h, obs.w - 1, 2);
      ctx.fillRect(obs.x + obs.w, obs.y + 2, 2, obs.h);
      ctx.drawImage(crate, obs.x, obs.y);
    }

    this.clearDecals();
  }

  clearDecals() {
    this.decalCtx.clearRect(0, 0, WORLD_W, WORLD_H);
  }

  stampIchor(x, y, primary = '#6a228f', highlight = '#a742db', count = 6) {
    const ctx = this.decalCtx;
    const bx = Math.round(x);
    const by = Math.round(y);
    // Center pixel splat
    ctx.fillStyle = '#090a14';
    ctx.fillRect(bx - 2, by - 1, 5, 3);
    ctx.fillStyle = primary;
    ctx.fillRect(bx - 1, by - 1, 3, 2);

    for (let i = 0; i < count; i++) {
      const dx = bx + Math.round((Math.random() - 0.5) * 10);
      const dy = by + Math.round((Math.random() - 0.5) * 8);
      ctx.fillStyle = i % 3 === 0 ? highlight : primary;
      ctx.fillRect(dx, dy, i % 2 === 0 ? 2 : 1, 1);
    }
  }

  stampCasing(x, y) {
    const ctx = this.decalCtx;
    const cx = Math.round(x);
    const cy = Math.round(y);
    ctx.fillStyle = '#090a14';
    ctx.fillRect(cx, cy + 1, 2, 1);
    ctx.fillStyle = '#d49d35';
    ctx.fillRect(cx, cy, 2, 1);
  }

  render(state) {
    const ctx = this.ctx;
    ctx.imageSmoothingEnabled = false;

    const shakeX = state.shake > 0 ? Math.round((Math.random() - 0.5) * state.shake * 2) : 0;
    const shakeY = state.shake > 0 ? Math.round((Math.random() - 0.5) * state.shake * 2) : 0;

    ctx.save();
    ctx.translate(shakeX, shakeY);

    // 1. Pre-baked 8-bit tilemap + battle decals
    ctx.drawImage(this.floorLayer, 0, 0);
    ctx.drawImage(this.decalLayer, 0, 0);

    // 2. Animated top bulkhead alarm beacons
    const alarmOn = state.spawnQueue.length > 0 && ((Math.floor(state.time * 6) & 1) === 0);
    for (const bx of [22, 126, 230]) {
      ctx.fillStyle = '#090a14';
      ctx.fillRect(bx - 1, 4, 6, 4);
      ctx.fillStyle = alarmOn ? '#ff334b' : '#4a1820';
      ctx.fillRect(bx, 5, 4, 2);
      if (alarmOn) {
        ctx.fillStyle = '#ffd54a';
        ctx.fillRect(bx + 1, 5, 2, 1);
      }
    }

    // 3. Animated Tyranid bio-breach vents
    for (const vent of state.spawnVents) {
      const pulsing = vent.pulse > 0 && ((Math.floor(state.time * 14) & 1) === 0);
      const sprite = this.sprites.tiles.vent[pulsing ? 1 : 0];
      ctx.drawImage(sprite, Math.round(vent.x - 8), Math.round(vent.y - 8));
    }

    // 4. Pickups (crisp bobbing 8-bit sprites with sparkle)
    for (const item of state.pickups) {
      const bob = (Math.floor(state.time * 5 + item.x) & 1) ? -1 : 0;
      const sprite = item.type === 'medkit' ? this.sprites.medkit : this.sprites.ammo;
      const ix = Math.round(item.x);
      const iy = Math.round(item.y);
      this._drawPixelShadow(ctx, ix, iy + 5, 8);
      ctx.drawImage(sprite, ix - 5, iy - 5 + bob);
    }

    // 5. Crisp 8-bit dash afterimage ghosts (solid sky-blue silhouette)
    for (const ghost of state.dashGhosts) {
      const blink = Math.floor(state.time * 30) & 1;
      if (ghost.alpha > 0.35 || blink) {
        const sprite = this.sprites.scout[ghost.facing].flash[0];
        ctx.save();
        ctx.globalAlpha = 0.35;
        this._drawSprite(ctx, sprite, ghost.x, ghost.y, ghost.flip);
        ctx.restore();
      }
    }

    // 6. Depth-sorted actors (Space Marine Scout + Tyranids)
    const actors = [...state.enemies, state.player];
    actors.sort((a, b) => a.y - b.y);

    for (const actor of actors) {
      if (actor === state.player) {
        this._drawScout(ctx, actor, state);
      } else {
        this._drawTyranid(ctx, actor, state.time);
      }
    }

    // 7. Chunky 8-bit projectiles (zero anti-aliased strokes!)
    for (const b of state.bullets) {
      const bx = Math.round(b.x);
      const by = Math.round(b.y);
      if (b.fromPlayer) {
        // Stepped 8-bit glowing bolt trail
        const tx = Math.round(b.x - b.vx * 0.014);
        const ty = Math.round(b.y - b.vy * 0.014);
        ctx.fillStyle = '#ff8a24';
        ctx.fillRect(tx - 1, ty - 1, 2, 2);
        // Dark 1px outline + gold/white core
        ctx.fillStyle = '#090a14';
        ctx.fillRect(bx - 2, by - 2, 4, 4);
        ctx.fillStyle = '#ffd54a';
        ctx.fillRect(bx - 1, by - 1, 3, 2);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(bx - 1, by - 1, 2, 1);
      } else {
        const frame = this.sprites.acid[Math.floor(state.time * 12) & 1];
        ctx.drawImage(frame, bx - 2, by - 2);
      }
    }

    // 8. 3-frame 8-bit pixel explosions
    for (const exp of state.explosions) {
      const frameIdx = Math.min(2, Math.floor((1 - exp.life / exp.maxLife) * 3));
      const sprite = this.sprites.boom[frameIdx];
      ctx.drawImage(sprite, Math.round(exp.x - 4), Math.round(exp.y - 4));
    }

    // 9. Crisp 1px & 2px square sparks/ichor particles
    for (const p of state.particles) {
      const px = Math.round(p.x);
      const py = Math.round(p.y);
      ctx.fillStyle = '#090a14';
      ctx.fillRect(px, py + p.size, p.size, 1);
      ctx.fillStyle = p.color;
      ctx.fillRect(px, py, p.size, p.size);
    }

    // 10. Floating 8-bit arcade score & status popups
    for (const pop of state.popups) {
      this._drawPixelText(ctx, pop.text, Math.round(pop.x), Math.round(pop.y), pop.color);
    }

    ctx.restore();

    // 11. Chunky 8-bit corner-bracket Auspex reticle
    if (state.mode === 'playing') {
      this._drawReticle(ctx, state);
    }
  }

  _drawPixelShadow(ctx, x, y, width) {
    const hw = width >> 1;
    ctx.fillStyle = '#090a14';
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

  _getAimOctant(angle) {
    // Snap angle to 8 discrete 45-degree 8-bit directions (0=E, 1=SE, 2=S, 3=SW, 4=W, 5=NW, 6=N, 7=NE)
    return ((Math.round(angle / (Math.PI / 4)) % 8) + 8) % 8;
  }

  _drawScout(ctx, player, state) {
    const px = Math.round(player.x);
    const py = Math.round(player.y);

    this._drawPixelShadow(ctx, px, py + 6, 10);

    const octant = this._getAimOctant(player.aimAngle);
    const facing = octant === 6 ? 'up' : octant === 2 ? 'down' : 'side';
    const flipBody = octant === 3 || octant === 4 || octant === 5;
    player.lastFacing = facing;
    player.lastFlip = flipBody;

    const frameIdx = player.moving ? (Math.floor(state.time * 9) & 1) : 0;
    const sheet = this.sprites.scout[facing];
    const sprite = player.hitFlash > 0 ? sheet.flash[frameIdx] : sheet.frames[frameIdx];

    // Authentic 8-bit NES invulnerability flicker (skip drawing on alternating frames)
    const invulnSkip =
      player.invulnTimer > 0 &&
      player.dashTimer <= 0 &&
      player.hitFlash <= 0 &&
      ((Math.floor(state.time * 24) & 1) === 1);

    const bolterBeforeBody = octant === 6 || octant === 5 || octant === 7;
    if (bolterBeforeBody) {
      this._drawBolter(ctx, px, py, octant, player.muzzleTimer > 0);
    }

    if (!invulnSkip) {
      this._drawSprite(ctx, sprite, px, py, facing === 'side' && flipBody);
    }

    if (!bolterBeforeBody) {
      this._drawBolter(ctx, px, py, octant, player.muzzleTimer > 0);
    }

    // Crisp 8-bit reload bar above Scout head
    if (player.reloadTimer > 0) {
      const pct = 1 - player.reloadTimer / player.reloadDuration;
      const bx = px - 7;
      const by = py - 12;
      ctx.fillStyle = '#090a14';
      ctx.fillRect(bx, by, 14, 4);
      ctx.fillStyle = '#26314a';
      ctx.fillRect(bx + 1, by + 1, 12, 2);
      ctx.fillStyle = '#ffd54a';
      ctx.fillRect(bx + 1, by + 1, Math.round(12 * pct), 2);
    }
  }

  _drawBolter(ctx, px, py, octant, firing) {
    // 8 discrete pixel offsets + pre-baked sprite (zero blurry rotation!)
    const configs = [
      { key: 'e', flip: false, ox: 5, oy: 1, mx: 10, my: 0, rx: -1, ry: 0 },   // 0: E
      { key: 'se', flip: false, ox: 4, oy: 3, mx: 8, my: 7, rx: -1, ry: -1 }, // 1: SE
      { key: 's', flip: false, ox: 0, oy: 5, mx: 0, my: 10, rx: 0, ry: -1 },  // 2: S
      { key: 'se', flip: true, ox: -4, oy: 3, mx: -8, my: 7, rx: 1, ry: -1 }, // 3: SW
      { key: 'e', flip: true, ox: -5, oy: 1, mx: -10, my: 0, rx: 1, ry: 0 },  // 4: W
      { key: 'ne', flip: true, ox: -4, oy: -3, mx: -8, my: -7, rx: 1, ry: 1 },// 5: NW
      { key: 'n', flip: false, ox: 0, oy: -5, mx: 0, my: -10, rx: 0, ry: 1 }, // 6: N
      { key: 'ne', flip: false, ox: 4, oy: -3, mx: 8, my: -7, rx: -1, ry: 1 },// 7: NE
    ];
    const cfg = configs[octant];
    const bx = px + cfg.ox + (firing ? cfg.rx : 0);
    const by = py + cfg.oy + (firing ? cfg.ry : 0);

    this._drawSprite(ctx, this.sprites.bolter[cfg.key], bx, by, cfg.flip);

    if (firing) {
      ctx.drawImage(this.sprites.muzzle, px + cfg.mx - 3, py + cfg.my - 3);
    }
  }

  _drawTyranid(ctx, enemy, time) {
    const px = Math.round(enemy.x);
    const py = Math.round(enemy.y);
    const sheet = this.sprites[enemy.kind];
    const frameIdx = Math.floor(time * enemy.animSpeed + enemy.animOffset) & 1;
    const sprite = enemy.hitFlash > 0 ? sheet.flash[frameIdx] : sheet.frames[frameIdx];
    const isWarrior = enemy.kind === 'warrior';

    this._drawPixelShadow(ctx, px, py + (isWarrior ? 8 : 6), isWarrior ? 14 : 10);
    this._drawSprite(ctx, sprite, px, py, enemy.facingLeft);

    // Chunky 8-bit HP bar above damaged Warriors
    if (enemy.hp < enemy.maxHp && isWarrior) {
      const w = 16;
      const bx = px - (w >> 1);
      const by = py - 14;
      ctx.fillStyle = '#090a14';
      ctx.fillRect(bx, by, w, 4);
      ctx.fillStyle = '#3b1524';
      ctx.fillRect(bx + 1, by + 1, w - 2, 2);
      ctx.fillStyle = '#ff334b';
      ctx.fillRect(bx + 1, by + 1, Math.max(1, Math.round((w - 2) * (enemy.hp / enemy.maxHp))), 2);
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
          ctx.fillStyle = '#090a14';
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
    const r = state.player.muzzleTimer > 0 ? 5 : 4;
    const color = state.player.reloadTimer > 0 ? '#ffd54a' : '#4dff88';

    // Dark pixel shadow for crisp visibility on bright tiles
    ctx.fillStyle = '#090a14';
    ctx.fillRect(mx - r, my - r + 1, 2, 1);
    ctx.fillRect(mx + r - 1, my - r + 1, 2, 1);
    ctx.fillRect(mx - r, my + r + 1, 2, 1);
    ctx.fillRect(mx + r - 1, my + r + 1, 2, 1);

    // 4 crisp corner brackets + center dot
    ctx.fillStyle = color;
    // Top-left
    ctx.fillRect(mx - r, my - r, 2, 1);
    ctx.fillRect(mx - r, my - r, 1, 2);
    // Top-right
    ctx.fillRect(mx + r - 1, my - r, 2, 1);
    ctx.fillRect(mx + r, my - r, 1, 2);
    // Bottom-left
    ctx.fillRect(mx - r, my + r, 2, 1);
    ctx.fillRect(mx - r, my + r - 1, 1, 2);
    // Bottom-right
    ctx.fillRect(mx + r - 1, my + r, 2, 1);
    ctx.fillRect(mx + r, my + r - 1, 1, 2);
    // Center dot
    ctx.fillRect(mx, my, 1, 1);
  }
}
