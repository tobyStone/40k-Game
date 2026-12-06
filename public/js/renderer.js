import { createSpriteSheet } from './sprites.js';

export const WORLD_W = 320;
export const WORLD_H = 180;
export const WALL_PAD = 12;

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

  bakeArena(obstacles, spawnVents) {
    const ctx = this.floorLayer.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    // Base dark steel deck
    ctx.fillStyle = '#141920';
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    // 16x16 deck plating tiles with subtle rivets & grates
    for (let ty = 0; ty < WORLD_H; ty += 16) {
      for (let tx = 0; tx < WORLD_W; tx += 16) {
        const checker = ((tx >> 4) + (ty >> 4)) & 1;
        ctx.fillStyle = checker ? '#192029' : '#161c24';
        ctx.fillRect(tx, ty, 16, 16);

        // Plate seam lines
        ctx.fillStyle = '#0f141a';
        ctx.fillRect(tx, ty, 16, 1);
        ctx.fillRect(tx, ty, 1, 16);

        // Corner rivets
        ctx.fillStyle = '#252f3d';
        ctx.fillRect(tx + 2, ty + 2, 1, 1);
        ctx.fillRect(tx + 13, ty + 2, 1, 1);
        ctx.fillRect(tx + 2, ty + 13, 1, 1);
        ctx.fillRect(tx + 13, ty + 13, 1, 1);

        // Occasional industrial floor grating
        if ((tx * 7 + ty * 13) % 11 === 0) {
          ctx.fillStyle = '#0d1117';
          for (let g = 4; g <= 10; g += 3) {
            ctx.fillRect(tx + 3, ty + g, 10, 1);
          }
        }
      }
    }

    // Perimeter bulkhead frame
    ctx.fillStyle = '#0b0e13';
    ctx.fillRect(0, 0, WORLD_W, WALL_PAD);
    ctx.fillRect(0, WORLD_H - WALL_PAD, WORLD_W, WALL_PAD);
    ctx.fillRect(0, 0, WALL_PAD, WORLD_H);
    ctx.fillRect(WORLD_W - WALL_PAD, 0, WALL_PAD, WORLD_H);

    // Inner metal trim
    ctx.strokeStyle = '#384454';
    ctx.lineWidth = 1;
    ctx.strokeRect(WALL_PAD - 0.5, WALL_PAD - 0.5, WORLD_W - WALL_PAD * 2 + 1, WORLD_H - WALL_PAD * 2 + 1);

    // Hazard stripe border dashes
    for (let x = WALL_PAD; x < WORLD_W - WALL_PAD; x += 8) {
      ctx.fillStyle = ((x >> 3) & 1) ? '#9a7a2c' : '#1d222b';
      ctx.fillRect(x, WALL_PAD - 3, 4, 2);
      ctx.fillRect(x, WORLD_H - WALL_PAD + 1, 4, 2);
    }

    // Center Imperium landing pad markings
    ctx.strokeStyle = '#26303d';
    ctx.strokeRect(WORLD_W / 2 - 22.5, WORLD_H / 2 - 22.5, 45, 45);
    ctx.fillStyle = '#26303d';
    ctx.fillRect(WORLD_W / 2 - 1, WORLD_H / 2 - 6, 2, 12);
    ctx.fillRect(WORLD_W / 2 - 6, WORLD_H / 2 - 1, 12, 2);

    // Perimeter breach vents
    for (const vent of spawnVents) {
      const vx = Math.round(vent.x - 6);
      const vy = Math.round(vent.y - 6);
      ctx.fillStyle = '#07090c';
      ctx.fillRect(vx, vy, 12, 12);
      ctx.fillStyle = '#4e2536';
      ctx.fillRect(vx + 1, vy + 1, 10, 1);
      ctx.fillRect(vx + 1, vy + 10, 10, 1);
      ctx.fillStyle = '#261822';
      for (let i = 3; i <= 8; i += 2) {
        ctx.fillRect(vx + 2, vy + i, 8, 1);
      }
    }

    // Tactical cover crates / armored bulkheads
    for (const obs of obstacles) {
      // Ground drop shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
      ctx.fillRect(obs.x + 2, obs.y + 3, obs.w, obs.h);

      // Side bevel
      ctx.fillStyle = '#1f2630';
      ctx.fillRect(obs.x, obs.y, obs.w, obs.h);

      // Top face
      ctx.fillStyle = '#333e4e';
      ctx.fillRect(obs.x + 1, obs.y + 1, obs.w - 2, obs.h - 4);

      // Top highlight edge
      ctx.fillStyle = '#4f5f75';
      ctx.fillRect(obs.x + 1, obs.y + 1, obs.w - 2, 1);

      // Imperium crate cross-brace & brass corner studs
      ctx.fillStyle = '#252e3a';
      ctx.fillRect(obs.x + 3, obs.y + 3, obs.w - 6, obs.h - 8);
      ctx.fillStyle = '#b5903c';
      ctx.fillRect(obs.x + 2, obs.y + 2, 1, 1);
      ctx.fillRect(obs.x + obs.w - 3, obs.y + 2, 1, 1);
    }

    this.clearDecals();
  }

  clearDecals() {
    this.decalCtx.clearRect(0, 0, WORLD_W, WORLD_H);
  }

  stampIchor(x, y, color = '#5e2382', count = 5) {
    const ctx = this.decalCtx;
    ctx.fillStyle = color;
    for (let i = 0; i < count; i++) {
      const dx = Math.round(x + (Math.random() - 0.5) * 9);
      const dy = Math.round(y + (Math.random() - 0.5) * 9);
      const size = Math.random() > 0.6 ? 2 : 1;
      ctx.fillRect(dx, dy, size, size);
    }
  }

  stampCasing(x, y) {
    const ctx = this.decalCtx;
    ctx.fillStyle = '#8f722d';
    ctx.fillRect(Math.round(x), Math.round(y), 2, 1);
  }

  render(state) {
    const ctx = this.ctx;
    ctx.imageSmoothingEnabled = false;

    const shakeX = state.shake > 0 ? Math.round((Math.random() - 0.5) * state.shake * 2) : 0;
    const shakeY = state.shake > 0 ? Math.round((Math.random() - 0.5) * state.shake * 2) : 0;

    ctx.save();
    ctx.translate(shakeX, shakeY);

    // 1. Pre-baked deck + accumulated battle decals
    ctx.drawImage(this.floorLayer, 0, 0);
    ctx.drawImage(this.decalLayer, 0, 0);

    // 2. Active breach vent pulses
    for (const vent of state.spawnVents) {
      if (vent.pulse > 0) {
        const alpha = Math.min(1, vent.pulse * 1.5);
        ctx.fillStyle = `rgba(189, 112, 235, ${(alpha * 0.65).toFixed(2)})`;
        ctx.fillRect(Math.round(vent.x - 4), Math.round(vent.y - 4), 8, 8);
      }
    }

    // 3. Pickups
    for (const item of state.pickups) {
      const bob = Math.round(Math.sin(state.time * 6 + item.x) * 1.2);
      const sprite = item.type === 'medkit' ? this.sprites.medkit : this.sprites.ammo;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
      ctx.fillRect(Math.round(item.x - 4), Math.round(item.y + 3), 8, 2);
      ctx.drawImage(sprite, Math.round(item.x - 4), Math.round(item.y - 5 + bob));
    }

    // 4. Dash afterimages
    for (const ghost of state.dashGhosts) {
      ctx.save();
      ctx.globalAlpha = ghost.alpha * 0.45;
      const sprite = this.sprites.scout.frames[0];
      this._drawFlipped(ctx, sprite, ghost.x, ghost.y, ghost.flip);
      ctx.restore();
    }

    // 5. Depth-sorted actors (Scout + Tyranids)
    const drawList = [...state.enemies, state.player];
    drawList.sort((a, b) => a.y - b.y);

    for (const actor of drawList) {
      if (actor === state.player) {
        this._drawScout(ctx, actor, state);
      } else {
        this._drawTyranid(ctx, actor, state.time);
      }
    }

    // 6. Projectiles
    for (const b of state.bullets) {
      // Tracer tail
      const tx = Math.round(b.x - b.vx * 0.02);
      const ty = Math.round(b.y - b.vy * 0.02);
      ctx.strokeStyle = b.fromPlayer ? '#ff9d2e' : '#6be019';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(tx + 0.5, ty + 0.5);
      ctx.lineTo(Math.round(b.x) + 0.5, Math.round(b.y) + 0.5);
      ctx.stroke();

      // Core pixel
      ctx.fillStyle = b.fromPlayer ? '#fff4b8' : '#d7ff70';
      ctx.fillRect(Math.round(b.x - 1), Math.round(b.y - 1), 2, 2);
    }

    // 7. Sparks & impact particles
    for (const p of state.particles) {
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    }

    ctx.restore();

    // 8. Crisp pixel Auspex crosshair (unshaken, shown during gameplay)
    if (state.mode === 'playing') {
      this._drawReticle(ctx, state);
    }
  }

  _drawFlipped(ctx, sprite, x, y, flip) {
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

  _drawScout(ctx, player, state) {
    // Ground shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(Math.round(player.x - 4), Math.round(player.y + 4), 8, 3);

    const frameIdx = player.moving ? (Math.floor(state.time * 10) & 1) : 0;
    const flip = Math.cos(player.aimAngle) < 0;
    const blinkInvuln = player.invulnTimer > 0 && (Math.floor(state.time * 24) & 1);
    const sprite = player.hitFlash > 0
      ? this.sprites.scout.flash[frameIdx]
      : this.sprites.scout.frames[frameIdx];

    ctx.save();
    if (blinkInvuln && player.dashTimer <= 0) {
      ctx.globalAlpha = 0.55;
    }
    this._drawFlipped(ctx, sprite, player.x, player.y, flip);
    ctx.restore();

    // Aimed pixel Bolter + muzzle flash
    const px = Math.round(player.x);
    const py = Math.round(player.y + 1);
    const recoil = player.muzzleTimer > 0 ? 1 : 0;

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(player.aimAngle);
    ctx.fillStyle = '#181d24';
    ctx.fillRect(2 - recoil, -2, 7, 3);
    ctx.fillStyle = '#6d7b8c';
    ctx.fillRect(3 - recoil, -1, 5, 1);
    ctx.fillStyle = '#c59f47';
    ctx.fillRect(4 - recoil, -2, 2, 1);

    if (player.muzzleTimer > 0) {
      ctx.fillStyle = '#fff3b0';
      ctx.fillRect(9, -2, 3, 3);
      ctx.fillStyle = '#ff8822';
      ctx.fillRect(11, -1, 2, 1);
    }
    ctx.restore();

    // Tiny reload progress bar right above Scout's head while reloading
    if (player.reloadTimer > 0) {
      const pct = 1 - player.reloadTimer / player.reloadDuration;
      const bx = px - 7;
      const by = py - 10;
      ctx.fillStyle = '#090c10';
      ctx.fillRect(bx, by, 14, 3);
      ctx.fillStyle = '#f0b23a';
      ctx.fillRect(bx + 1, by + 1, Math.round(12 * pct), 1);
    }
  }

  _drawTyranid(ctx, enemy, time) {
    const sheet = this.sprites[enemy.kind];
    const frameIdx = Math.floor(time * enemy.animSpeed + enemy.animOffset) & 1;
    const sprite = enemy.hitFlash > 0 ? sheet.flash[frameIdx] : sheet.frames[frameIdx];
    const flip = enemy.facingLeft;

    const shadowW = enemy.kind === 'warrior' ? 12 : 8;
    const shadowY = enemy.kind === 'warrior' ? 6 : 4;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(Math.round(enemy.x - shadowW / 2), Math.round(enemy.y + shadowY), shadowW, 3);

    this._drawFlipped(ctx, sprite, enemy.x, enemy.y, flip);

    // Health bar above damaged heavy enemies (Warriors)
    if (enemy.hp < enemy.maxHp && enemy.maxHp >= 60) {
      const w = 14;
      const bx = Math.round(enemy.x - w / 2);
      const by = Math.round(enemy.y - (sprite.height >> 1) - 4);
      ctx.fillStyle = '#090c10';
      ctx.fillRect(bx, by, w, 3);
      ctx.fillStyle = '#e04141';
      ctx.fillRect(bx + 1, by + 1, Math.max(1, Math.round((w - 2) * (enemy.hp / enemy.maxHp))), 1);
    }
  }

  _drawReticle(ctx, state) {
    const mx = Math.round(state.mouse.x);
    const my = Math.round(state.mouse.y);
    const gap = state.player.muzzleTimer > 0 ? 4 : 2;
    ctx.fillStyle = state.player.reloadTimer > 0 ? '#f0b23a' : '#4ae37b';

    ctx.fillRect(mx - gap - 3, my, 3, 1);
    ctx.fillRect(mx + gap + 1, my, 3, 1);
    ctx.fillRect(mx, my - gap - 3, 1, 3);
    ctx.fillRect(mx, my + gap + 1, 1, 3);
    ctx.fillRect(mx, my, 1, 1);
  }
}
