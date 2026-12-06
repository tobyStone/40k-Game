import { WORLD_W, WORLD_H, WALL_PAD } from './renderer.js';

const HIGH_SCORE_KEY = '40k_scout_perimeter_best';

// 4 symmetrical 24x16 armored Munitorum cover crates on the 256x144 (16x9 tile) deck
const OBSTACLES = [
  { x: 48, y: 34, w: 24, h: 16 },
  { x: 184, y: 34, w: 24, h: 16 },
  { x: 48, y: 94, w: 24, h: 16 },
  { x: 184, y: 94, w: 24, h: 16 },
];

// 4 cardinal 16x16 bio-breach vents aligned flush to the deck perimeter
function createSpawnVents() {
  return [
    { x: 128, y: 24, pulse: 0 },
    { x: 128, y: 120, pulse: 0 },
    { x: 24, y: 72, pulse: 0 },
    { x: 232, y: 72, pulse: 0 },
  ];
}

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
    // Ignore storage errors in restricted contexts
  }
}

export class GameEngine {
  constructor({ audio, renderer, hooks }) {
    this.audio = audio;
    this.renderer = renderer;
    this.hooks = hooks;

    this.obstacles = OBSTACLES;
    this.state = this._createInitialState();
    this.renderer.bakeArena(this.obstacles);
  }

  _createInitialState() {
    return {
      mode: 'title', // 'title' | 'playing' | 'paused' | 'gameover'
      time: 0,
      shake: 0,
      wave: 1,
      score: 0,
      bestScore: loadHighScore(),
      kills: 0,
      spawnQueue: [],
      spawnTimer: 0,
      waveClearTimer: 0,
      spawnVents: createSpawnVents(),
      mouse: { x: WORLD_W / 2 + 24, y: WORLD_H / 2, down: false },
      keys: new Set(),
      player: this._createPlayer(),
      enemies: [],
      bullets: [],
      particles: [],
      explosions: [],
      popups: [],
      pickups: [],
      dashGhosts: [],
    };
  }

  _createPlayer() {
    return {
      x: WORLD_W / 2,
      y: WORLD_H / 2,
      radius: 5,
      speed: 68,
      hp: 100,
      maxHp: 100,
      mag: 24,
      maxMag: 24,
      fireCooldown: 0,
      reloadTimer: 0,
      reloadDuration: 1.0,
      muzzleTimer: 0,
      hitFlash: 0,
      invulnTimer: 0,
      dashTimer: 0,
      dashCooldown: 0,
      dashCooldownMax: 1.35,
      dashVx: 0,
      dashVy: 0,
      dashGhostTimer: 0,
      aimAngle: 0,
      moving: false,
      lastFacing: 'side',
      lastFlip: false,
    };
  }

  startNewGame() {
    const best = this.state.bestScore;
    const keys = this.state.keys;
    const mouse = this.state.mouse;

    this.state = this._createInitialState();
    this.state.bestScore = best;
    this.state.keys = keys;
    this.state.mouse = mouse;
    this.state.mode = 'playing';

    this.renderer.clearDecals();
    this.audio.setBattleBgm(true);
    this._startWave(1);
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

  triggerReload() {
    if (this.state.mode !== 'playing') return;
    const p = this.state.player;
    if (p.reloadTimer > 0 || p.mag >= p.maxMag) return;
    p.reloadTimer = p.reloadDuration;
    this.audio.reload();
    this._spawnPopup(p.x, p.y - 12, 'RELOAD', '#ffd54a');
  }

  triggerDash() {
    if (this.state.mode !== 'playing') return;
    const p = this.state.player;
    if (p.dashCooldown > 0 || p.dashTimer > 0) return;

    const { ix, iy } = this._getMoveInput();
    let dx = ix;
    let dy = iy;
    if (dx === 0 && dy === 0) {
      dx = Math.cos(p.aimAngle);
      dy = Math.sin(p.aimAngle);
    }
    const len = Math.hypot(dx, dy) || 1;
    p.dashVx = (dx / len) * 185;
    p.dashVy = (dy / len) * 185;
    p.dashTimer = 0.14;
    p.dashCooldown = p.dashCooldownMax;
    p.invulnTimer = Math.max(p.invulnTimer, 0.24);
    p.dashGhostTimer = 0;

    this.audio.dash();
    this._spawnParticles(p.x, p.y + 3, '#6cb0ff', 6, 36);
  }

  _startWave(waveNum) {
    this.state.wave = waveNum;
    const total = 6 + waveNum * 3;
    const queue = [];

    for (let i = 0; i < total; i++) {
      if (waveNum >= 3 && i > 0 && i % 7 === 0) {
        queue.push('warrior');
      } else if (waveNum >= 2 && Math.random() < Math.min(0.42, 0.22 + waveNum * 0.04)) {
        queue.push('termagant');
      } else {
        queue.push('hormagaunt');
      }
    }

    this.state.spawnQueue = queue;
    this.state.spawnTimer = 0.45;
    this.audio.waveStart();
    this.hooks.onWaveStart(waveNum);
    this._spawnPopup(WORLD_W / 2, WORLD_H / 2 - 18, `WAVE ${waveNum}!`, '#ffd54a');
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

    if (s.mode !== 'playing') {
      // Subtle ambient vent pulsing on title screen
      for (let i = 0; i < s.spawnVents.length; i++) {
        s.spawnVents[i].pulse = Math.sin(s.time * 2 + i) > 0.7 ? 0.2 : 0;
      }
      return;
    }

    s.shake = Math.max(0, s.shake - dt * 14);
    for (const vent of s.spawnVents) {
      vent.pulse = Math.max(0, vent.pulse - dt);
    }

    this._updatePlayer(dt);
    this._updateSpawning(dt);
    this._updateEnemies(dt);
    this._updateBullets(dt);
    this._updatePickups(dt);
    this._updateEffects(dt);

    this.hooks.onHudUpdate(s);
  }

  _updatePlayer(dt) {
    const s = this.state;
    const p = s.player;

    p.fireCooldown = Math.max(0, p.fireCooldown - dt);
    p.muzzleTimer = Math.max(0, p.muzzleTimer - dt);
    p.hitFlash = Math.max(0, p.hitFlash - dt);
    p.invulnTimer = Math.max(0, p.invulnTimer - dt);
    p.dashCooldown = Math.max(0, p.dashCooldown - dt);

    if (p.reloadTimer > 0) {
      p.reloadTimer -= dt;
      if (p.reloadTimer <= 0) {
        p.reloadTimer = 0;
        p.mag = p.maxMag;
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
        p.dashGhostTimer = 0.032;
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
      }
    }

    this._constrainEntity(p);

    if (s.mouse.down && p.fireCooldown <= 0 && p.reloadTimer <= 0) {
      if (p.mag > 0) {
        this._fireBolter();
      } else {
        this.triggerReload();
      }
    }
  }

  _fireBolter() {
    const s = this.state;
    const p = s.player;
    const spread = (Math.random() - 0.5) * 0.06;
    const angle = p.aimAngle + spread;
    const speed = 220;

    const muzzleX = p.x + Math.cos(p.aimAngle) * 9;
    const muzzleY = p.y + Math.sin(p.aimAngle) * 9;

    s.bullets.push({
      x: muzzleX,
      y: muzzleY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      damage: 22,
      fromPlayer: true,
      life: 1.4,
    });

    p.mag -= 1;
    p.fireCooldown = 0.13;
    p.muzzleTimer = 0.05;
    s.shake = Math.max(s.shake, 1.2);
    this.audio.bolter();

    const perpAngle = p.aimAngle + Math.PI * 0.5;
    const cx = p.x + Math.cos(perpAngle) * (4 + Math.random() * 4);
    const cy = p.y + 4 + Math.sin(perpAngle) * (3 + Math.random() * 4);
    this.renderer.stampCasing(cx, cy);

    if (p.mag === 0) {
      this.triggerReload();
    }
  }

  _updateSpawning(dt) {
    const s = this.state;

    if (s.spawnQueue.length > 0) {
      s.spawnTimer -= dt;
      if (s.spawnTimer <= 0 && s.enemies.length < 22) {
        const kind = s.spawnQueue.shift();
        this._spawnEnemy(kind);
        s.spawnTimer = Math.max(0.32, 1.15 - s.wave * 0.08);
      }
    } else if (s.enemies.length === 0) {
      if (s.waveClearTimer <= 0) {
        s.waveClearTimer = 1.9;
        const healed = Math.min(15, s.player.maxHp - s.player.hp);
        s.player.hp += healed;
        if (healed > 0) {
          this._spawnPopup(s.player.x, s.player.y - 12, `+${Math.round(healed)}HP`, '#4dff88');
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

    const candidates = s.spawnVents.filter((v) => Math.hypot(v.x - p.x, v.y - p.y) > 48);
    const pool = candidates.length > 0 ? candidates : s.spawnVents;
    const vent = pool[Math.floor(Math.random() * pool.length)];
    vent.pulse = 0.75;

    const wave = s.wave;
    const templates = {
      hormagaunt: {
        hp: 24 + Math.floor(wave * 1.5),
        speed: 38 + Math.min(22, wave * 1.7),
        radius: 5,
        contactDamage: 14,
        score: 100,
        animSpeed: 9,
      },
      termagant: {
        hp: 34 + wave * 2,
        speed: 29 + Math.min(15, wave * 1.1),
        radius: 5,
        contactDamage: 12,
        score: 160,
        animSpeed: 7,
        shootCooldown: 1.2 + Math.random() * 0.8,
      },
      warrior: {
        hp: 110 + wave * 14,
        speed: 24 + Math.min(12, wave * 0.8),
        radius: 7.5,
        contactDamage: 24,
        score: 400,
        animSpeed: 6,
        shootCooldown: 2.0,
      },
    };

    const cfg = templates[kind];
    s.enemies.push({
      kind,
      x: vent.x + (Math.random() - 0.5) * 4,
      y: vent.y + (Math.random() - 0.5) * 4,
      vx: 0,
      vy: 0,
      hp: cfg.hp,
      maxHp: cfg.hp,
      speed: cfg.speed,
      radius: cfg.radius,
      contactDamage: cfg.contactDamage,
      score: cfg.score,
      animSpeed: cfg.animSpeed,
      animOffset: Math.random() * 10,
      shootCooldown: cfg.shootCooldown || 0,
      hitFlash: 0,
      facingLeft: vent.x > p.x,
    });
  }

  _updateEnemies(dt) {
    const s = this.state;
    const p = s.player;

    for (let i = 0; i < s.enemies.length; i++) {
      const e = s.enemies[i];
      e.hitFlash = Math.max(0, e.hitFlash - dt);

      const dx = p.x - e.x;
      const dy = p.y - e.y;
      const dist = Math.hypot(dx, dy) || 1;
      const dirX = dx / dist;
      const dirY = dy / dist;
      e.facingLeft = dx < 0;

      let moveScale = 1;
      if (e.kind === 'termagant') {
        if (dist < 52) moveScale = -0.55;
        else if (dist < 78) moveScale = 0.15;
      }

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
          sepX += (sx / d) * (minD - d) * 3.5;
          sepY += (sy / d) * (minD - d) * 3.5;
        }
      }

      e.x += (dirX * e.speed * moveScale + sepX + e.vx) * dt;
      e.y += (dirY * e.speed * moveScale + sepY + e.vy) * dt;
      e.vx *= Math.pow(0.02, dt);
      e.vy *= Math.pow(0.02, dt);

      this._constrainEntity(e);

      if (e.kind === 'termagant' || e.kind === 'warrior') {
        e.shootCooldown -= dt;
        if (e.shootCooldown <= 0 && dist < 145) {
          const baseAngle = Math.atan2(dy, dx);
          if (e.kind === 'termagant') {
            this._fireAcid(e.x, e.y, baseAngle, 94, 13);
            e.shootCooldown = 1.9 + Math.random() * 0.6;
          } else {
            this._fireAcid(e.x, e.y, baseAngle - 0.14, 104, 16);
            this._fireAcid(e.x, e.y, baseAngle + 0.14, 104, 16);
            e.shootCooldown = 2.4 + Math.random() * 0.6;
          }
          this.audio.acidSpit();
        }
      }

      const touchDist = e.radius + p.radius - 1;
      if (Math.hypot(p.x - e.x, p.y - e.y) < touchDist) {
        this._damagePlayer(e.contactDamage);
      }
    }
  }

  _fireAcid(x, y, angle, speed, damage) {
    this.state.bullets.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      damage,
      fromPlayer: false,
      life: 2.2,
    });
  }

  _updateBullets(dt) {
    const s = this.state;
    const p = s.player;

    for (let i = s.bullets.length - 1; i >= 0; i--) {
      const b = s.bullets[i];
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
        this._spawnParticles(b.x, b.y, b.fromPlayer ? '#ffd54a' : '#8fff24', 3, 38);
        s.bullets.splice(i, 1);
        continue;
      }

      let hitWall = false;
      for (const obs of this.obstacles) {
        if (circleIntersectsRect(b.x, b.y, 1.5, obs)) {
          hitWall = true;
          break;
        }
      }
      if (hitWall) {
        this._spawnParticles(b.x, b.y, b.fromPlayer ? '#ffd54a' : '#8fff24', 4, 44);
        this._spawnExplosion(b.x, b.y, 0.14);
        s.bullets.splice(i, 1);
        continue;
      }

      if (b.fromPlayer) {
        let hitEnemy = false;
        for (let j = s.enemies.length - 1; j >= 0; j--) {
          const e = s.enemies[j];
          if (Math.hypot(b.x - e.x, b.y - e.y) <= e.radius + 2.5) {
            e.hp -= b.damage;
            e.hitFlash = 0.08;
            const len = Math.hypot(b.vx, b.vy) || 1;
            const kb = e.kind === 'warrior' ? 24 : 58;
            e.vx += (b.vx / len) * kb;
            e.vy += (b.vy / len) * kb;

            this._spawnParticles(b.x, b.y, '#e070ff', 4, 50);
            hitEnemy = true;

            if (e.hp <= 0) {
              this._killEnemy(j);
            } else {
              this.audio.xenosHit();
            }
            break;
          }
        }
        if (hitEnemy) {
          s.bullets.splice(i, 1);
        }
      } else {
        if (Math.hypot(b.x - p.x, b.y - p.y) <= p.radius + 2) {
          this._damagePlayer(b.damage);
          this._spawnParticles(b.x, b.y, '#8fff24', 5, 45);
          this._spawnExplosion(b.x, b.y, 0.16);
          s.bullets.splice(i, 1);
        }
      }
    }
  }

  _killEnemy(index) {
    const s = this.state;
    const e = s.enemies[index];
    s.enemies.splice(index, 1);

    s.kills += 1;
    s.score += e.score;
    if (s.score > s.bestScore) {
      s.bestScore = s.score;
      saveHighScore(s.bestScore);
    }

    const isAcid = e.kind === 'termagant';
    this.renderer.stampIchor(
      e.x,
      e.y,
      isAcid ? '#389c14' : '#6a228f',
      isAcid ? '#8fff24' : '#e070ff',
      e.kind === 'warrior' ? 12 : 6
    );
    this._spawnExplosion(e.x, e.y, e.kind === 'warrior' ? 0.28 : 0.2);
    this._spawnParticles(e.x, e.y, isAcid ? '#8fff24' : '#e070ff', e.kind === 'warrior' ? 12 : 7, 65);
    this._spawnPopup(e.x, e.y - 8, `+${e.score}`, e.kind === 'warrior' ? '#ffd54a' : '#ffffff');
    s.shake = Math.max(s.shake, e.kind === 'warrior' ? 3.5 : 1.8);
    this.audio.xenosDie();

    const lowHp = s.player.hp < 55;
    if (e.kind === 'warrior' || Math.random() < (lowHp ? 0.22 : 0.15)) {
      const type = (lowHp && Math.random() < 0.72) || Math.random() < 0.5 ? 'medkit' : 'ammo';
      s.pickups.push({ x: e.x, y: e.y, type, life: 12 });
    }
  }

  _damagePlayer(amount) {
    const s = this.state;
    const p = s.player;
    if (p.invulnTimer > 0 || s.mode !== 'playing') return;

    p.hp = Math.max(0, p.hp - amount);
    p.hitFlash = 0.14;
    p.invulnTimer = 0.55;
    s.shake = Math.max(s.shake, 4.0);

    this.audio.playerHit();
    this.hooks.onPlayerHit();
    this._spawnParticles(p.x, p.y, '#ff334b', 8, 58);

    if (p.hp <= 0) {
      s.mode = 'gameover';
      this.audio.setBattleBgm(false);
      this.hooks.onHudUpdate(s);
      this.hooks.onModeChange('gameover');
    }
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

      if (dist < 24 && dist > 0.1) {
        item.x += (dx / dist) * 65 * dt;
        item.y += (dy / dist) * 65 * dt;
      }

      if (dist < p.radius + 5) {
        if (item.type === 'medkit') {
          p.hp = Math.min(p.maxHp, p.hp + 25);
          this._spawnParticles(p.x, p.y, '#4dff88', 6, 42);
          this._spawnPopup(p.x, p.y - 10, '+25HP', '#4dff88');
        } else {
          p.mag = p.maxMag;
          p.reloadTimer = 0;
          s.score += 50;
          this._spawnParticles(p.x, p.y, '#ffd54a', 6, 42);
          this._spawnPopup(p.x, p.y - 10, 'AMMO!', '#ffd54a');
        }
        this.audio.pickup();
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

    for (let i = s.popups.length - 1; i >= 0; i--) {
      const pop = s.popups[i];
      pop.y -= 16 * dt;
      pop.life -= dt;
      if (pop.life <= 0) s.popups.splice(i, 1);
    }

    for (let i = s.dashGhosts.length - 1; i >= 0; i--) {
      const g = s.dashGhosts[i];
      g.alpha -= dt * 5;
      if (g.alpha <= 0) s.dashGhosts.splice(i, 1);
    }
  }

  _spawnExplosion(x, y, duration = 0.2) {
    this.state.explosions.push({ x, y, life: duration, maxLife: duration });
  }

  _spawnPopup(x, y, text, color = '#ffffff') {
    this.state.popups.push({ x, y, text, color, life: 0.65 });
  }

  _spawnParticles(x, y, color, count, speed) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = speed * (0.35 + Math.random() * 0.75);
      this.state.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        color,
        size: Math.random() > 0.55 ? 2 : 1,
        life: 0.16 + Math.random() * 0.2,
      });
    }
  }

  _constrainEntity(entity) {
    entity.x = clamp(entity.x, WALL_PAD + entity.radius, WORLD_W - WALL_PAD - entity.radius);
    entity.y = clamp(entity.y, WALL_PAD + entity.radius, WORLD_H - WALL_PAD - entity.radius);
    for (const obs of this.obstacles) {
      resolveCircleRect(entity, obs);
    }
  }
}
