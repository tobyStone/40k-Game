import { RetroAudio } from './audio.js';
import { PixelRenderer, WORLD_W, WORLD_H } from './renderer.js';
import { GameEngine } from './game.js';

const canvas = document.getElementById('game-canvas');
const viewportFrame = document.getElementById('viewport-frame');

const hud = {
  hpText: document.getElementById('hp-text'),
  hpFill: document.getElementById('hp-fill'),
  ammoText: document.getElementById('ammo-text'),
  ammoFill: document.getElementById('ammo-fill'),
  ammoMeter: document.querySelector('.meter-ammo'),
  dashText: document.getElementById('dash-text'),
  dashFill: document.getElementById('dash-fill'),
  waveValue: document.getElementById('wave-value'),
  remainingValue: document.getElementById('remaining-value'),
  scoreValue: document.getElementById('score-value'),
  bestValue: document.getElementById('best-value'),
  waveBanner: document.getElementById('wave-banner'),
  waveBannerTitle: document.getElementById('wave-banner-title'),
  finalWave: document.getElementById('final-wave'),
  finalKills: document.getElementById('final-kills'),
  finalScore: document.getElementById('final-score'),
  finalBest: document.getElementById('final-best'),
};

const overlays = {
  title: document.getElementById('overlay-title'),
  pause: document.getElementById('overlay-pause'),
  gameover: document.getElementById('overlay-gameover'),
};

const buttons = {
  start: document.getElementById('btn-start'),
  resume: document.getElementById('btn-resume'),
  restart: document.getElementById('btn-restart'),
  restartPause: document.getElementById('btn-restart-pause'),
  mute: document.getElementById('btn-mute'),
  pause: document.getElementById('btn-pause'),
};

const audio = new RetroAudio();
const renderer = new PixelRenderer(canvas);

let hitFlashTimeout = null;
let bannerTimeout = null;

function padNumber(num, size) {
  return String(Math.max(0, Math.floor(num))).padStart(size, '0');
}

function updateHud(state) {
  const p = state.player;
  const hpPct = (p.hp / p.maxHp) * 100;
  hud.hpText.textContent = `${Math.ceil(p.hp)}/${p.maxHp}`;
  hud.hpFill.style.setProperty('--pct', `${hpPct.toFixed(1)}%`);

  if (p.reloadTimer > 0) {
    const reloadPct = (1 - p.reloadTimer / p.reloadDuration) * 100;
    hud.ammoText.textContent = 'RELOAD';
    hud.ammoFill.style.setProperty('--pct', `${reloadPct.toFixed(1)}%`);
    hud.ammoMeter.classList.add('is-reloading');
  } else {
    const ammoPct = (p.mag / p.maxMag) * 100;
    hud.ammoText.textContent = `${p.mag}/${p.maxMag}`;
    hud.ammoFill.style.setProperty('--pct', `${ammoPct.toFixed(1)}%`);
    hud.ammoMeter.classList.remove('is-reloading');
  }

  const dashPct = p.dashCooldown > 0
    ? (1 - p.dashCooldown / p.dashCooldownMax) * 100
    : 100;
  hud.dashText.textContent = p.dashCooldown > 0 ? 'CHARGE' : 'READY';
  hud.dashFill.style.setProperty('--pct', `${dashPct.toFixed(1)}%`);

  const remaining = state.enemies.length + state.spawnQueue.length;
  hud.waveValue.textContent = padNumber(state.wave, 2);
  hud.remainingValue.textContent = padNumber(remaining, 2);
  hud.scoreValue.textContent = padNumber(state.score, 5);
  hud.bestValue.textContent = padNumber(state.bestScore, 5);
}

function showWaveBanner(waveNum) {
  const subtitle = waveNum === 1
    ? 'HORMAGAUNT SWARM'
    : waveNum === 2
      ? 'TERMAGANTS DETECTED'
      : 'SYNAPSE WARRIOR INBOUND';
  hud.waveBannerTitle.textContent = `WAVE ${padNumber(waveNum, 2)} // ${subtitle}`;
  hud.waveBanner.hidden = false;
  clearTimeout(bannerTimeout);
  bannerTimeout = setTimeout(() => {
    hud.waveBanner.hidden = true;
  }, 2200);
}

function handleModeChange(mode) {
  overlays.title.hidden = mode !== 'title';
  overlays.pause.hidden = mode !== 'paused';
  overlays.gameover.hidden = mode !== 'gameover';
  viewportFrame.classList.toggle('is-playing', mode === 'playing');
  buttons.pause.textContent = mode === 'paused' ? 'RESUME' : 'PAUSE';

  if (mode === 'gameover') {
    const s = engine.state;
    hud.finalWave.textContent = padNumber(s.wave, 2);
    hud.finalKills.textContent = String(s.kills);
    hud.finalScore.textContent = padNumber(s.score, 5);
    hud.finalBest.textContent = padNumber(s.bestScore, 5);
  }
}

function handlePlayerHit() {
  viewportFrame.classList.add('is-hit');
  clearTimeout(hitFlashTimeout);
  hitFlashTimeout = setTimeout(() => {
    viewportFrame.classList.remove('is-hit');
  }, 160);
}

const engine = new GameEngine({
  audio,
  renderer,
  hooks: {
    onHudUpdate: updateHud,
    onWaveStart: showWaveBanner,
    onPlayerHit: handlePlayerHit,
    onModeChange: handleModeChange,
  },
});

// Initial HUD hydration
updateHud(engine.state);
handleModeChange('title');

// ---------- INPUT BINDINGS ----------
function updateMousePos(event) {
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const x = ((event.clientX - rect.left) / rect.width) * WORLD_W;
  const y = ((event.clientY - rect.top) / rect.height) * WORLD_H;
  engine.state.mouse.x = Math.max(0, Math.min(WORLD_W, x));
  engine.state.mouse.y = Math.max(0, Math.min(WORLD_H, y));
}

canvas.addEventListener('pointermove', updateMousePos);
canvas.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  audio.unlock();
  updateMousePos(e);
  engine.state.mouse.down = true;
});

window.addEventListener('pointerup', () => {
  engine.state.mouse.down = false;
});

canvas.addEventListener('contextmenu', (e) => e.preventDefault());

window.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
    e.preventDefault();
  }

  audio.unlock();
  engine.state.keys.add(e.code);

  if (e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
    engine.triggerDash();
  } else if (e.code === 'KeyR') {
    engine.triggerReload();
  } else if (e.code === 'KeyP' || e.code === 'Escape') {
    engine.togglePause();
  } else if (e.code === 'KeyM') {
    const muted = audio.toggleMute();
    buttons.mute.textContent = muted ? 'SFX: OFF' : 'SFX: ON';
  } else if (e.code === 'Enter' && (engine.state.mode === 'title' || engine.state.mode === 'gameover')) {
    engine.startNewGame();
  }
});

window.addEventListener('keyup', (e) => {
  engine.state.keys.delete(e.code);
});

window.addEventListener('blur', () => {
  engine.state.keys.clear();
  engine.state.mouse.down = false;
  if (engine.state.mode === 'playing') {
    engine.togglePause();
  }
});

// UI Buttons
buttons.start.addEventListener('click', () => {
  audio.unlock();
  engine.startNewGame();
});

buttons.resume.addEventListener('click', () => {
  audio.unlock();
  engine.togglePause();
});

buttons.restart.addEventListener('click', () => {
  audio.unlock();
  engine.startNewGame();
});

buttons.restartPause.addEventListener('click', () => {
  audio.unlock();
  engine.startNewGame();
});

buttons.pause.addEventListener('click', () => {
  audio.unlock();
  engine.togglePause();
});

buttons.mute.addEventListener('click', () => {
  const muted = audio.toggleMute();
  buttons.mute.textContent = muted ? 'SFX: OFF' : 'SFX: ON';
});

// ---------- MAIN ANIMATION LOOP ----------
let lastTime = performance.now();

function frame(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  engine.update(dt);
  renderer.render(engine.state);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
