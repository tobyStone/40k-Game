import { RetroAudio } from './audio.js';
import { PixelRenderer, WORLD_W, WORLD_H } from './renderer.js';
import {
  GameEngine,
  WEAPON_DEFS,
  UPGRADE_DEFS,
  ARMOURY_WEAPONS,
  ARMOURY_ARMOURS,
  CAPTAIN_QUEST,
  CAPTAIN_RANK,
  CHAPLAIN_QUEST,
  CHAPLAIN_RANK,
  MISSION_DEFS,
  GRENADE_CORE_COST,
  VEHICLE_UNLOCK_CLEARS,
} from './game.js';

const canvas = document.getElementById('game-canvas');
const viewportFrame = document.getElementById('viewport-frame');

const hud = {
  armourLabel: document.getElementById('armour-label'),
  hpText: document.getElementById('hp-text'),
  hpFill: document.getElementById('hp-fill'),
  weaponLabel: document.getElementById('weapon-label'),
  ammoText: document.getElementById('ammo-text'),
  ammoFill: document.getElementById('ammo-fill'),
  ammoMeter: document.querySelector('.meter-ammo'),
  dashLabel: document.getElementById('dash-label'),
  dashText: document.getElementById('dash-text'),
  dashFill: document.getElementById('dash-fill'),
  comboBadge: document.getElementById('combo-badge'),
  comboValue: document.getElementById('combo-value'),
  comboFill: document.getElementById('combo-fill'),
  waveValue: document.getElementById('wave-value'),
  remainingValue: document.getElementById('remaining-value'),
  creditsValue: document.getElementById('credits-value'),
  skullsValue: document.getElementById('skulls-value'),
  coresValue: document.getElementById('cores-value'),
  hornsValue: document.getElementById('horns-value'),
  scoreValue: document.getElementById('score-value'),
  bestValue: document.getElementById('best-value'),
  waveBanner: document.getElementById('wave-banner'),
  waveBannerKicker: document.querySelector('.wave-banner-kicker'),
  waveBannerTitle: document.getElementById('wave-banner-title'),
  bossHud: document.getElementById('boss-hud'),
  bossTag: document.querySelector('.boss-hud-tag'),
  bossIcon: document.getElementById('boss-icon'),
  bossName: document.getElementById('boss-name'),
  bossHpText: document.getElementById('boss-hp-text'),
  bossHpFill: document.getElementById('boss-hp-fill'),
  bossMeter: document.getElementById('boss-meter'),
  finalWave: document.getElementById('final-wave'),
  finalKills: document.getElementById('final-kills'),
  finalCredits: document.getElementById('final-credits'),
  finalSkulls: document.getElementById('final-skulls'),
  finalScore: document.getElementById('final-score'),
  finalBest: document.getElementById('final-best'),
  victoryKicker: document.getElementById('victory-kicker'),
  victoryHeading: document.getElementById('victory-heading'),
  victoryWave: document.getElementById('victory-wave'),
  victoryKills: document.getElementById('victory-kills'),
  victoryCredits: document.getElementById('victory-credits'),
  victoryTrophyLabel: document.getElementById('victory-trophy-label'),
  victorySkulls: document.getElementById('victory-skulls'),
  victoryScore: document.getElementById('victory-score'),
  victoryBest: document.getElementById('victory-best'),
  missionList: document.getElementById('mission-list'),
  armouryCredits: document.getElementById('armoury-credits'),
  armourySkulls: document.getElementById('armoury-skulls'),
  armouryCores: document.getElementById('armoury-cores'),
  armouryHorns: document.getElementById('armoury-horns'),
  armouryList: document.getElementById('armoury-list'),
  employmentSkulls: document.getElementById('employment-skulls'),
  employmentCores: document.getElementById('employment-cores'),
  employmentHorns: document.getElementById('employment-horns'),
  employmentBody: document.getElementById('employment-body'),
  slotBolterBtn: document.getElementById('slot-bolter-btn'),
  slotBolterIcon: document.getElementById('slot-bolter-icon'),
  slotBolterLabel: document.getElementById('slot-bolter-label'),
  slotBolterAmmo: document.getElementById('slot-bolter-ammo'),
  slotShotgunBtn: document.getElementById('slot-shotgun-btn'),
  slotShotgunIcon: document.getElementById('slot-shotgun-icon'),
  slotShotgunLabel: document.getElementById('slot-shotgun-label'),
  slotShotgunAmmo: document.getElementById('slot-shotgun-ammo'),
  slotSniperBtn: document.getElementById('slot-sniper-btn'),
  slotSniperIcon: document.getElementById('slot-sniper-icon'),
  slotSniperLabel: document.getElementById('slot-sniper-label'),
  slotSniperAmmo: document.getElementById('slot-sniper-ammo'),
  slotFlamerAmmo: document.getElementById('slot-flamer-ammo'),
  slotFlamerBtn: document.getElementById('slot-flamer-btn'),
  slotKnifeAmmo: document.getElementById('slot-knife-ammo'),
  slotKnifeBtn: document.getElementById('slot-knife-btn'),
  slotKnifeLabel: document.getElementById('slot-knife-label'),
  slotKnifeIcon: document.getElementById('slot-knife-icon'),
  slotGrenadeCount: document.getElementById('slot-grenade-count'),
  slotSummonIcon: document.getElementById('slot-summon-icon'),
  slotSummonLabel: document.getElementById('slot-summon-label'),
  slotSummonStatus: document.getElementById('slot-summon-status'),
  legendSummon: document.getElementById('legend-summon'),
  legendSummonLabel: document.getElementById('legend-summon-label'),
};

const overlays = {
  title: document.getElementById('overlay-title'),
  missions: document.getElementById('overlay-missions'),
  pause: document.getElementById('overlay-pause'),
  gameover: document.getElementById('overlay-gameover'),
  victory: document.getElementById('overlay-victory'),
  armoury: document.getElementById('overlay-armoury'),
  employment: document.getElementById('overlay-employment'),
};

const buttons = {
  missions: document.getElementById('btn-missions'),
  missionsBack: document.getElementById('btn-missions-back'),
  missionsDeath: document.getElementById('btn-missions-death'),
  missionsVictory: document.getElementById('btn-missions-victory'),
  gloriaTitle: document.getElementById('btn-gloria-title'),
  gloriaMissions: document.getElementById('btn-gloria-missions'),
  gloriaDeath: document.getElementById('btn-gloria-death'),
  victoryRestart: document.getElementById('btn-victory-restart'),
  gloriaVictory: document.getElementById('btn-gloria-victory'),
  tabArmour: document.getElementById('tab-armour'),
  tabWeapons: document.getElementById('tab-weapons'),
  armouryClose: document.getElementById('btn-armoury-close'),
  employmentClose: document.getElementById('btn-employment-close'),
  resume: document.getElementById('btn-resume'),
  restart: document.getElementById('btn-restart'),
  restartPause: document.getElementById('btn-restart-pause'),
  bgm: document.getElementById('btn-bgm'),
  mute: document.getElementById('btn-mute'),
  pause: document.getElementById('btn-pause'),
  grenade: document.getElementById('btn-grenade'),
  summon: document.getElementById('btn-summon'),
};

const weaponSlotButtons = [...document.querySelectorAll('.weapon-slot[data-weapon]')];

const audio = new RetroAudio();
const renderer = new PixelRenderer(canvas);

// Paint crisp 16-bit pixel sprites into the HTML Dossier and Weapon Dock!
function renderHtmlSpritePreviews() {
  const map = {
    scout: renderer.sprites.scout.down.frames[0],
    reiver: renderer.sprites.reiver.down.frames[0],
    tacticus: renderer.sprites.tacticus.down.frames[0],
    chaplain: renderer.sprites.chaplain.down.frames[0],
    razorback: renderer.sprites.razorback.h.frames[0],
    judiciar: renderer.sprites.judiciarIcon,
    hormagaunt: renderer.sprites.hormagaunt.frames[0],
    termagant: renderer.sprites.termagant.frames[0],
    genestealer: renderer.sprites.genestealer.frames[0],
    von_ryans_leaper: renderer.sprites.von_ryans_leaper.frames[0],
    warrior: renderer.sprites.warrior.frames[0],
    carnifex: renderer.sprites.carnifex.frames[0],
    deathleaper: renderer.sprites.deathleaper.frames[0],
    barbgaunt: renderer.sprites.barbgaunt.frames[0],
    scarab: renderer.sprites.scarab.frames[0],
    necron_warrior: renderer.sprites.necron_warrior.frames[0],
    flayed_one: renderer.sprites.flayed_one.frames[0],
    immortal: renderer.sprites.immortal.frames[0],
    skorpekh_destroyer: renderer.sprites.skorpekh_destroyer.frames[0],
    cryptek: renderer.sprites.cryptek.frames[0],
    doomstalker: renderer.sprites.doomstalker.frames[0],
    bloodletter: renderer.sprites.bloodletter.frames[0],
    flesh_hound: renderer.sprites.flesh_hound.frames[0],
    chaos_marine: renderer.sprites.chaos_marine.frames[0],
    berzerker: renderer.sprites.berzerker.frames[0],
    bloodthirster: renderer.sprites.bloodthirster.frames[0],
    daemon_prince: renderer.sprites.daemon_prince.frames[0],
    bolter: renderer.sprites.weapons.bolter.e,
    absolvor: renderer.sprites.weapons.absolvor.e,
    shotgun: renderer.sprites.weapons.shotgun.e,
    sniper: renderer.sprites.weapons.sniper.e,
    flamer: renderer.sprites.weapons.flamer.e,
    knife: renderer.sprites.weapons.knife.e,
    dualKnife: renderer.sprites.weapons.dualKnife.icon,
    relicBlade: renderer.sprites.weapons.relicBlade.icon,
    crozius: renderer.sprites.weapons.crozius.icon,
    stormBolter: renderer.sprites.weapons.stormBolter.icon,
    lascannon: renderer.sprites.weapons.lascannon.icon,
    flamestorm: renderer.sprites.weapons.flamestorm.icon,
    grenade: renderer.sprites.grenade,
    skull: renderer.sprites.skull,
    gaussCore: renderer.sprites.gaussCore,
    demonHorn: renderer.sprites.demonHorn,
  };

  for (const el of document.querySelectorAll('canvas[data-preview]')) {
    const sprite = map[el.dataset.preview];
    if (!sprite) continue;
    const ctx = el.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, el.width, el.height);
    const ox = Math.floor((el.width - sprite.width) / 2);
    const oy = Math.floor((el.height - sprite.height) / 2);
    ctx.drawImage(sprite, ox, oy);
  }
}

renderHtmlSpritePreviews();

let hitFlashTimeout = null;
let bannerTimeout = null;

function padNumber(num, size) {
  return String(Math.max(0, Math.floor(num))).padStart(size, '0');
}

function fmtAmmo(slot) {
  if (slot.maxMag === Infinity) return 'MELEE';
  return slot.reserve === Infinity ? `${slot.mag}/INF` : `${slot.mag}/${slot.reserve}`;
}

function updateHud(state) {
  const p = state.player;
  const isVehicle = Boolean(state.isVehicleMission || p.isVehicle);
  const activeSlot = p.arsenal[p.weapon];
  const hpPct = (p.hp / p.maxHp) * 100;

  const venomTicks = p.venomTicksRemaining || 0;
  hud.armourLabel.classList.toggle('is-venom', venomTicks > 0);
  if (isVehicle) {
    hud.armourLabel.textContent = venomTicks > 0 ? `VENOM BURN ${venomTicks}S` : 'RAZORBACK -10%';
    hud.dashLabel.textContent = 'HULL RAM';
  } else {
    const rankPrefix = p.rank === 'captain'
      ? 'CPT. '
      : p.rank === 'lieutenant'
        ? 'LT. '
        : p.rank === 'chaplain'
          ? 'CHP. '
          : p.rank === 'judiciar'
            ? 'JUD. '
            : '';
    const armourText = p.armour === 'tacticus'
      ? 'TACTICUS -30%'
      : p.armour === 'reiver'
        ? 'REIVER -25%'
        : 'CARAPACE';
    hud.armourLabel.textContent = `${rankPrefix}${armourText}`;
    hud.dashLabel.textContent = 'DASH';
  }
  hud.hpText.textContent = `${Math.ceil(p.hp)}/${p.maxHp}`;
  hud.hpFill.style.setProperty('--pct', `${hpPct.toFixed(1)}%`);

  hud.weaponLabel.textContent = WEAPON_DEFS[p.weapon].label;
  if (p.weapon === 'lascannon') {
    const cd = p.lascannonCooldown || 0;
    const maxCd = p.lascannonCooldownMax || 10;
    const pct = cd > 0 ? (1 - cd / maxCd) * 100 : 100;
    hud.ammoText.textContent = cd > 0 ? `CHG ${Math.ceil(cd)}S` : 'READY';
    hud.ammoFill.style.setProperty('--pct', `${pct.toFixed(1)}%`);
    hud.ammoMeter.classList.toggle('is-reloading', cd > 0);
  } else if (p.reloadTimer > 0) {
    const reloadPct = (1 - p.reloadTimer / p.reloadDuration) * 100;
    hud.ammoText.textContent = 'RELOAD';
    hud.ammoFill.style.setProperty('--pct', `${reloadPct.toFixed(1)}%`);
    hud.ammoMeter.classList.add('is-reloading');
  } else {
    const ammoPct = activeSlot.maxMag === Infinity ? 100 : (activeSlot.mag / activeSlot.maxMag) * 100;
    hud.ammoText.textContent = fmtAmmo(activeSlot);
    hud.ammoFill.style.setProperty('--pct', `${ammoPct.toFixed(1)}%`);
    hud.ammoMeter.classList.remove('is-reloading');
  }

  const maxDashes = p.maxDashCharges || 1;
  const curDashes = p.dashCharges ?? (p.dashCooldown > 0 ? 0 : 1);
  if (maxDashes > 1) {
    const partial = curDashes < maxDashes ? (p.dashRecharge || 0) / Math.max(0.01, p.dashCooldownMax) : 0;
    const dashPct = Math.min(100, ((curDashes + partial) / maxDashes) * 100);
    hud.dashText.textContent = curDashes > 0 ? `${curDashes}/${maxDashes}` : 'CHG';
    hud.dashFill.style.setProperty('--pct', `${dashPct.toFixed(1)}%`);
  } else {
    const dashPct = p.dashCooldown > 0
      ? (1 - p.dashCooldown / p.dashCooldownMax) * 100
      : 100;
    hud.dashText.textContent = p.dashCooldown > 0 ? 'CHG' : 'RDY';
    hud.dashFill.style.setProperty('--pct', `${dashPct.toFixed(1)}%`);
  }

  // Combo streak display
  hud.comboValue.textContent = `x${state.combo}`;
  const comboPct = state.comboTimer > 0 ? (state.comboTimer / state.comboMaxTime) * 100 : 0;
  hud.comboFill.style.setProperty('--pct', `${comboPct.toFixed(1)}%`);
  hud.comboBadge.classList.toggle('is-hot', state.combo >= 2);

  if (isVehicle) {
    // Razorback Vehicle Weapon Dock: Slot 1 = Rapid Storm Bolter, Slot 2 = 10s Straight-Line Lascannon!
    if (hud.slotBolterBtn.dataset.weapon !== 'stormBolter') {
      hud.slotBolterBtn.dataset.weapon = 'stormBolter';
      hud.slotBolterLabel.textContent = 'STORM BOLT';
      hud.slotBolterIcon.width = 12;
      hud.slotBolterIcon.dataset.preview = 'stormBolter';
      renderHtmlSpritePreviews();
    }
    hud.slotBolterAmmo.textContent = fmtAmmo(p.arsenal.stormBolter);

    if (hud.slotShotgunBtn.dataset.weapon !== 'lascannon') {
      hud.slotShotgunBtn.dataset.weapon = 'lascannon';
      hud.slotShotgunLabel.textContent = 'LASCANNON';
      hud.slotShotgunIcon.width = 16;
      hud.slotShotgunIcon.classList.add('weapon-icon-wide');
      hud.slotShotgunIcon.dataset.preview = 'lascannon';
      renderHtmlSpritePreviews();
    }
    const lasCd = p.lascannonCooldown || 0;
    hud.slotShotgunAmmo.textContent = lasCd > 0 ? `${Math.ceil(lasCd)}S` : 'RDY [RMB]';

    hud.slotSniperBtn.hidden = false;
    if (hud.slotSniperBtn.dataset.weapon !== 'flamestorm') {
      hud.slotSniperBtn.dataset.weapon = 'flamestorm';
      hud.slotSniperLabel.textContent = 'FLAMESTORM';
      hud.slotSniperIcon.dataset.preview = 'flamestorm';
      renderHtmlSpritePreviews();
    }
    hud.slotSniperAmmo.textContent = fmtAmmo(p.arsenal.flamestorm);
    hud.slotFlamerBtn.hidden = true;
    hud.slotKnifeBtn.hidden = true;
    buttons.grenade.hidden = true;
    buttons.summon.hidden = true;
    hud.legendSummon.hidden = true;
  } else {
    // Infantry Weapon Dock (restores Shotgun, Sniper, Flamer, Melee, Frag & Class Abilities!)
    const isJudiciar = p.rank === 'judiciar';
    const isChaplain = p.rank === 'chaplain';
    const usesAbsolvor = isJudiciar || isChaplain;
    const primaryId = usesAbsolvor ? 'absolvor' : 'bolter';
    if (hud.slotBolterBtn.dataset.weapon !== primaryId) {
      hud.slotBolterBtn.dataset.weapon = primaryId;
      hud.slotBolterLabel.textContent = usesAbsolvor ? 'ABSOLVOR' : 'BOLTER';
      hud.slotBolterIcon.width = 12;
      hud.slotBolterIcon.dataset.preview = primaryId;
      renderHtmlSpritePreviews();
    }
    hud.slotBolterAmmo.textContent = fmtAmmo(p.arsenal[primaryId]);

    if (hud.slotShotgunBtn.dataset.weapon !== 'shotgun') {
      hud.slotShotgunBtn.dataset.weapon = 'shotgun';
      hud.slotShotgunLabel.textContent = 'SHOTGUN';
      hud.slotShotgunIcon.width = 12;
      hud.slotShotgunIcon.classList.remove('weapon-icon-wide');
      hud.slotShotgunIcon.dataset.preview = 'shotgun';
      renderHtmlSpritePreviews();
    }
    hud.slotShotgunAmmo.textContent = fmtAmmo(p.arsenal.shotgun);
    hud.slotSniperBtn.hidden = false;
    if (hud.slotSniperBtn.dataset.weapon !== 'sniper') {
      hud.slotSniperBtn.dataset.weapon = 'sniper';
      hud.slotSniperLabel.textContent = 'SNIPER';
      hud.slotSniperIcon.dataset.preview = 'sniper';
      renderHtmlSpritePreviews();
    }
    hud.slotSniperAmmo.textContent = fmtAmmo(p.arsenal.sniper);
    hud.slotFlamerAmmo.textContent = fmtAmmo(p.arsenal.flamer);
    hud.slotFlamerBtn.hidden = !state.equippedWeapons.flamer;

    const hasDual = Boolean(state.equippedWeapons.dualKnife);
    const hasKnife = Boolean(state.equippedWeapons.knife);
    const meleeWeaponId = isChaplain
      ? 'crozius'
      : isJudiciar
        ? 'relicBlade'
        : (hasDual ? 'dualKnife' : 'knife');
    hud.slotKnifeBtn.hidden = !usesAbsolvor && !hasDual && !hasKnife;
    if (hud.slotKnifeBtn.dataset.weapon !== meleeWeaponId) {
      hud.slotKnifeBtn.dataset.weapon = meleeWeaponId;
      hud.slotKnifeLabel.textContent = isChaplain
        ? 'CROZIUS'
        : isJudiciar
          ? 'RELIC BLADE'
          : (hasDual ? 'DUAL KNIFE' : 'KNIFE');
      hud.slotKnifeAmmo.textContent = isChaplain
        ? 'POWER MAUL'
        : isJudiciar
          ? 'HEAVY MELEE'
          : (hasDual ? '2X MELEE' : 'MELEE');
      hud.slotKnifeIcon.dataset.preview = meleeWeaponId;
      renderHtmlSpritePreviews();
    }

    buttons.grenade.hidden = false;
    hud.slotGrenadeCount.textContent = `x${p.grenades}`;
    buttons.grenade.classList.toggle('is-empty', p.grenades <= 0);

    const hasCommandRank = state.rank === 'lieutenant' || state.rank === 'captain' || state.rank === 'chaplain';
    const isCaptain = state.rank === 'captain';
    buttons.summon.hidden = !hasCommandRank;
    hud.legendSummon.hidden = !hasCommandRank;
    if (hasCommandRank) {
      const wantedPreview = isChaplain ? 'chaplain' : isCaptain ? 'tacticus' : 'reiver';
      if (hud.slotSummonIcon.dataset.preview !== wantedPreview) {
        hud.slotSummonIcon.dataset.preview = wantedPreview;
        hud.slotSummonLabel.textContent = isChaplain ? 'LITANY' : isCaptain ? 'TACTICUS' : 'REIVERS';
        hud.legendSummonLabel.textContent = isChaplain ? 'LITANY' : isCaptain ? 'TACTICUS' : 'REIVERS';
        buttons.summon.title = isChaplain
          ? 'Chaplain Ability: 15s Faster Attacks, More Damage & Speed (45s Recharge) (F)'
          : isCaptain
            ? 'Captain Ability: Summon 2 Tacticus Marines (F)'
            : 'Lieutenant Ability: Summon 2 Reivers (F)';
        renderHtmlSpritePreviews();
      }
      if (isChaplain) {
        if ((p.litanyTimer || 0) > 0) {
          hud.slotSummonStatus.textContent = `ON ${Math.ceil(p.litanyTimer)}S`;
          buttons.summon.classList.add('is-active');
          buttons.summon.classList.remove('is-empty');
        } else if ((p.litanyCooldown || 0) > 0) {
          hud.slotSummonStatus.textContent = `${Math.ceil(p.litanyCooldown)}S`;
          buttons.summon.classList.remove('is-active');
          buttons.summon.classList.add('is-empty');
        } else {
          hud.slotSummonStatus.textContent = 'RDY';
          buttons.summon.classList.remove('is-active');
          buttons.summon.classList.remove('is-empty');
        }
      } else {
        const activeAllies = (state.allies || []).length;
        if (activeAllies > 0) {
          hud.slotSummonStatus.textContent = `LIVE x${activeAllies}`;
          buttons.summon.classList.add('is-active');
          buttons.summon.classList.remove('is-empty');
        } else if (p.summonCooldown > 0) {
          hud.slotSummonStatus.textContent = `${Math.ceil(p.summonCooldown)}S`;
          buttons.summon.classList.remove('is-active');
          buttons.summon.classList.add('is-empty');
        } else {
          hud.slotSummonStatus.textContent = 'RDY';
          buttons.summon.classList.remove('is-active');
          buttons.summon.classList.remove('is-empty');
        }
      }
    }
  }

  for (const btn of weaponSlotButtons) {
    const id = btn.dataset.weapon;
    const slot = p.arsenal[id];
    if (!slot) continue;
    btn.classList.toggle('is-active', p.weapon === id);
    if (id === 'lascannon') {
      btn.classList.toggle('is-empty', (p.lascannonCooldown || 0) > 0);
    } else {
      btn.classList.toggle('is-empty', slot.mag === 0 && slot.reserve === 0);
    }
  }

  const remaining = state.enemies.length + state.spawnQueue.length;
  const missionWaves = engine.getMissionDef(state.missionId).waves;
  hud.waveValue.textContent = `${padNumber(state.wave, 2)}/${padNumber(missionWaves, 2)}`;
  hud.remainingValue.textContent = padNumber(remaining, 2);
  hud.creditsValue.textContent = String(state.credits);
  hud.skullsValue.textContent = String(state.skulls);
  hud.coresValue.textContent = String(state.gaussCores || 0);
  hud.hornsValue.textContent = String(state.demonHorns || 0);
  hud.scoreValue.textContent = padNumber(state.score, 5);
  hud.bestValue.textContent = padNumber(state.bestScore, 5);

  // Wave 8 Boss Health Bar HUD
  const activeBoss = state.mode === 'playing'
    ? (state.enemies || []).find((e) => e.isWaveBoss)
    : null;
  if (hud.bossHud) {
    if (activeBoss) {
      const bossPct = Math.max(0, Math.min(100, (activeBoss.hp / activeBoss.maxHp) * 100));
      const bossPreview = activeBoss.bossPreview || activeBoss.kind;
      hud.bossHud.hidden = false;
      hud.bossHud.classList.toggle('is-necron', activeBoss.kind === 'cryptek' || activeBoss.kind === 'doomstalker');
      if (hud.bossTag) {
        hud.bossTag.textContent = activeBoss.isStealthed ? 'WAVE 08 BOSS • CLOAKED' : 'WAVE 08 BOSS';
      }
      hud.bossName.textContent = activeBoss.bossTitle || 'WAVE 08 BOSS';
      hud.bossHpText.textContent = `${Math.max(0, Math.ceil(activeBoss.hp))} / ${activeBoss.maxHp}`;
      hud.bossHpFill.style.setProperty('--pct', `${bossPct.toFixed(1)}%`);
      if (hud.bossMeter) {
        hud.bossMeter.setAttribute('aria-valuemax', String(activeBoss.maxHp));
        hud.bossMeter.setAttribute('aria-valuenow', String(Math.max(0, Math.ceil(activeBoss.hp))));
      }
      if (hud.bossIcon && hud.bossIcon.dataset.preview !== bossPreview) {
        hud.bossIcon.dataset.preview = bossPreview;
        renderHtmlSpritePreviews();
      }
    } else {
      hud.bossHud.hidden = true;
    }
  }
}

function showWaveBanner(waveNum, missionId = engine.state.missionId) {
  const diff = engine.getMissionDifficulty(missionId);
  let subtitle;
  if (missionId === 'tyranid_vehicle') {
    subtitle = waveNum >= 8
      ? (diff.useDeathleaperBoss ? 'BOSS: HIVE FLEET DEATHLEAPER!' : 'BOSS: HIVE FLEET CARNIFEX!')
      : waveNum === 7
        ? 'HEAVY RAZORBACK TYRANID SWARM!'
        : 'RAZORBACK ARMORED SPEARHEAD';
  } else if (missionId === 'necron_vehicle') {
    subtitle = waveNum >= 8
      ? 'BOSS: CANOPTEK DOOMSTALKER!'
      : waveNum === 7
        ? 'HEAVY RAZORBACK NECRON PHALANX!'
        : 'RAZORBACK TOMB ASSAULT';
  } else if (missionId === 'chaos_vehicle') {
    subtitle = waveNum >= 8
      ? 'BOSS: DAEMON PRINCE OF KHORNE!'
      : waveNum === 7
        ? 'HEAVY RAZORBACK WARP BREACH!'
        : 'RAZORBACK KHORNE CHARGE';
  } else if (missionId === 'chaos_incursion') {
    subtitle = waveNum === 1
      ? 'BLOODLETTERS & CHAOS MARINES'
      : waveNum === 2
        ? 'FLESH HOUNDS OF KHORNE'
        : waveNum === 3
          ? 'KHORNE BERZERKER ASSAULT'
          : waveNum === 4
            ? 'BLOODMASTER MANIFESTS!'
            : 'FINAL KHORNE WARP BREACH!';
  } else if (missionId === 'necron_incursion') {
    subtitle = waveNum === 1
      ? 'SCARAB SWARM & NECRON WARRIORS'
      : waveNum === 2
        ? 'FLAYED ONE AMBUSH'
        : waveNum === 3
          ? (diff.useSkorpekhDestroyers ? 'SKORPEKH DESTROYER ASSAULT!' : 'IMMORTAL GAUSS PHALANX')
          : waveNum === 4
            ? 'NECRON CRYPTEK AWAKENS'
            : 'FINAL NECRON INCURSION!';
  } else {
    subtitle = waveNum === 1
      ? 'HORMAGAUNT SWARM'
      : waveNum === 2
        ? (diff.useVonRyanLeapers ? "VON RYAN'S LEAPERS & TERMAGANTS" : 'GENESTEALERS & TERMAGANTS')
        : waveNum >= 5
          ? 'FINAL TYRANID ASSAULT - BARBGAUNTS!'
          : 'SYNAPSE WARRIOR BREACH';
  }
  if (hud.waveBannerKicker) {
    if (diff.useVonRyanLeapers) {
      hud.waveBannerKicker.textContent = `! THREAT LV.${diff.level} // VON RYAN'S LEAPERS !`;
    } else if (diff.useSkorpekhDestroyers) {
      hud.waveBannerKicker.textContent = `! THREAT LV.${diff.level} // SKORPEKH DESTROYERS !`;
    } else if (diff.clears > 0) {
      hud.waveBannerKicker.textContent = `! THREAT LV.${diff.level} (+${Math.round((diff.hpScale - 1) * 100)}% HP) !`;
    } else {
      hud.waveBannerKicker.textContent = '! AUSPEX BREACH ALERT !';
    }
  }
  hud.waveBannerTitle.textContent = `WAVE ${padNumber(waveNum, 2)} - ${subtitle}`;
  hud.waveBanner.hidden = false;
  clearTimeout(bannerTimeout);
  bannerTimeout = setTimeout(() => {
    hud.waveBanner.hidden = true;
  }, 2400);
}

let activeArmouryTab = 'armour'; // 'armour' | 'weapons'

function setArmouryTab(tab) {
  activeArmouryTab = tab;
  const isArmour = tab === 'armour';
  buttons.tabArmour.classList.toggle('is-active', isArmour);
  buttons.tabArmour.setAttribute('aria-selected', String(isArmour));
  buttons.tabWeapons.classList.toggle('is-active', !isArmour);
  buttons.tabWeapons.setAttribute('aria-selected', String(!isArmour));
  if (engine.state.shipModal === 'armoury') {
    renderArmouryShop(engine.state);
  }
}

function renderArmouryShop(state) {
  hud.armouryCredits.textContent = String(state.credits);
  hud.armourySkulls.textContent = String(state.skulls);
  hud.armouryCores.textContent = String(state.gaussCores || 0);
  hud.armouryHorns.textContent = String(state.demonHorns || 0);
  hud.armouryList.innerHTML = '';

  // Armour tab starts with featured equipable armours (Reiver Armour; Tacticus Armour takes its spot once bought!)
  if (activeArmouryTab === 'armour') {
    for (const a of ARMOURY_ARMOURS) {
      if (a.requiresArmour && !state.unlockedArmour[a.requiresArmour]) continue;
      if (a.replacedBy && state.unlockedArmour[a.id]) continue;

      const unlocked = Boolean(state.unlockedArmour[a.id]);
      const equipped = Boolean(state.equippedArmour[a.id]);
      const canAfford = !unlocked && state.credits >= a.creditCost && state.skulls >= a.skullCost;

      const card = document.createElement('div');
      card.className = a.id === 'tacticus'
        ? 'upgrade-card upgrade-card-tacticus'
        : 'upgrade-card upgrade-card-armour';

      const equippedTag = a.id === 'tacticus' ? 'EQUIPPED (-30% DMG)' : 'EQUIPPED (-25% DMG)';
      const statusText = unlocked
        ? (equipped ? equippedTag : 'OWNED - STOWED')
        : `${a.creditCost} CR + ${a.skullCost} SKULLS`;

      const actionBtn = unlocked
        ? `<button class="upgrade-equip-btn${equipped ? ' is-equipped' : ''}" type="button" data-equip-armour="${a.id}">${equipped ? 'EQUIPPED' : 'EQUIP'}</button>`
        : `<button class="upgrade-buy-btn" type="button" data-buy-armour="${a.id}" ${canAfford ? '' : 'disabled'}>BUY</button>`;

      card.innerHTML = `
        <div>
          <div class="weapon-card-head">
            <canvas class="armoury-armour-preview" data-preview="${a.id}" width="20" height="20"></canvas>
            <strong>${a.name}</strong>
          </div>
          <small>${a.desc}</small>
        </div>
        <div class="upgrade-footer">
          <span class="upgrade-cost">${statusText}</span>
          ${actionBtn}
        </div>
      `;
      hud.armouryList.appendChild(card);
    }
  }

  // Weapons tab starts with special unlockable/equipable weapons
  // (Hand Flamer; Combat Knife after Reiver Armour; Dual Combat Knife replaces Combat Knife's spot once bought!)
  if (activeArmouryTab === 'weapons') {
    for (const w of ARMOURY_WEAPONS) {
      if (w.requiresArmour && !state.unlockedArmour[w.requiresArmour]) continue;
      if (w.requiresWeapon && !state.unlockedWeapons[w.requiresWeapon]) continue;
      if (w.replacedBy && state.unlockedWeapons[w.id]) continue;

      const unlocked = Boolean(state.unlockedWeapons[w.id]);
      const equipped = Boolean(state.equippedWeapons[w.id]);
      const canAfford = !unlocked && state.credits >= w.creditCost && state.skulls >= w.skullCost;
      const slotNum = (w.id === 'knife' || w.id === 'dualKnife') ? 5 : 4;

      const card = document.createElement('div');
      card.className = 'upgrade-card upgrade-card-featured';

      const statusText = unlocked
        ? (equipped ? `EQUIPPED (SLOT ${slotNum})` : 'OWNED - STOWED')
        : `${w.creditCost} CR + ${w.skullCost} SKULLS`;

      const actionBtn = unlocked
        ? `<button class="upgrade-equip-btn${equipped ? ' is-equipped' : ''}" type="button" data-equip-weapon="${w.id}">${equipped ? 'EQUIPPED' : 'EQUIP'}</button>`
        : `<button class="upgrade-buy-btn" type="button" data-buy-weapon="${w.id}" ${canAfford ? '' : 'disabled'}>BUY</button>`;

      card.innerHTML = `
        <div>
          <div class="weapon-card-head">
            <canvas class="armoury-weapon-preview" data-preview="${w.id}" width="12" height="8"></canvas>
            <strong>${w.name}</strong>
          </div>
          <small>${w.desc}</small>
        </div>
        <div class="upgrade-footer">
          <span class="upgrade-cost">${statusText}</span>
          ${actionBtn}
        </div>
      `;
      hud.armouryList.appendChild(card);
    }

    // Frag Grenade Requisition card — grenades are ONLY refilled by buying them with Necron Gauss Cores!
    const heldFrags = state.player.grenades;
    const maxFrags = state.player.maxGrenades;
    const fragsFull = heldFrags >= maxFrags;
    const canBuyFrag = !fragsFull && (state.gaussCores || 0) >= GRENADE_CORE_COST;
    const fragCard = document.createElement('div');
    fragCard.className = 'upgrade-card upgrade-card-grenade';
    fragCard.innerHTML = `
      <div>
        <div class="weapon-card-head">
          <canvas class="armoury-grenade-preview" data-preview="grenade" width="7" height="7"></canvas>
          <strong>FRAG GRENADE (${heldFrags}/${maxFrags})</strong>
        </div>
        <small>REQUISITION +1 FRAG GRENADE USING NECRON GAUSS CORES (NO FREE REFILLS)</small>
      </div>
      <div class="upgrade-footer">
        <span class="upgrade-cost">${fragsFull ? 'MAX CAPACITY' : `${GRENADE_CORE_COST} GAUSS CORES`}</span>
        <button class="upgrade-buy-btn" type="button" data-buy-grenade ${canBuyFrag ? '' : 'disabled'}>
          ${fragsFull ? 'FULL' : 'BUY +1'}
        </button>
      </div>
    `;
    hud.armouryList.appendChild(fragCard);
  }

  for (const def of UPGRADE_DEFS) {
    if (def.category !== activeArmouryTab) continue;
    const rank = state.upgrades[def.id] || 0;
    const maxed = rank >= def.maxRank;
    const crCost = maxed ? 0 : def.creditCosts[rank];
    const skCost = maxed ? 0 : def.skullCosts[rank];
    const canAfford = !maxed && state.credits >= crCost && state.skulls >= skCost;

    const card = document.createElement('div');
    card.className = 'upgrade-card';

    const pips = Array.from({ length: def.maxRank }, (_, i) =>
      `<span class="rank-pip${i < rank ? ' is-filled' : ''}"></span>`
    ).join('');

    const costText = maxed
      ? 'MAX RANK'
      : skCost > 0
        ? `${crCost} CR + ${skCost} SKULL${skCost > 1 ? 'S' : ''}`
        : `${crCost} CR`;

    card.innerHTML = `
      <div>
        <strong>${def.name}</strong>
        <small>${def.desc}</small>
        <div class="upgrade-ranks">${pips}</div>
      </div>
      <div class="upgrade-footer">
        <span class="upgrade-cost">${costText}</span>
        <button class="upgrade-buy-btn" type="button" data-upgrade="${def.id}" ${canAfford ? '' : 'disabled'}>
          ${maxed ? 'MAXED' : 'UPGRADE'}
        </button>
      </div>
    `;
    hud.armouryList.appendChild(card);
  }

  renderHtmlSpritePreviews();
}

function renderEmploymentOffice(state) {
  hud.employmentSkulls.textContent = String(state.skulls);
  hud.employmentCores.textContent = String(state.gaussCores || 0);
  hud.employmentHorns.textContent = String(state.demonHorns || 0);
  const body = hud.employmentBody;

  if (!state.unlockedArmour.tacticus) {
    body.innerHTML = `
      <div class="coming-soon-box">
        <strong class="coming-soon-tag">CHAPTER COMMAND // CLEARANCE REQUIRED</strong>
        <p class="coming-soon-copy">
          Purchase <strong>TACTICUS ARMOUR</strong> in the Gloria-X Armoury to unlock
          <strong>PATH OF THE CAPTAIN</strong> and <strong>PATH OF THE CHAPLAIN</strong> career trials.
        </p>
      </div>
    `;
    return;
  }

  const activePath = state.employmentPath;

  // No path chosen yet: present both mutually exclusive Chapter career paths side-by-side!
  if (!activePath) {
    body.innerHTML = `
      <div class="path-choice-grid">
        <div class="path-choice-card">
          <div>
            <div class="quest-head">
              <div class="quest-title-wrap">
                <canvas class="armoury-armour-preview" data-preview="tacticus" width="20" height="20"></canvas>
                <div>
                  <span class="quest-kicker">COMMAND CAREER PATH</span>
                  <strong class="quest-title">PATH OF THE CAPTAIN</strong>
                </div>
              </div>
            </div>
            <ul class="path-choice-list">
              <li><strong>STAGE 1 (200 SKULLS):</strong> Lieutenant — Summon 2 Reivers [F], +25% Melee DMG.</li>
              <li><strong>STAGE 2 (500 SKULLS + 500 CORES):</strong> Captain — 2 Dashes, +50 HP, +10% Speed, +5 DMG, 2 Tacticus [F].</li>
            </ul>
          </div>
          <button class="path-choice-btn" type="button" data-choose-path="captain">► START CAPTAIN PATH</button>
        </div>

        <div class="path-choice-card path-choice-chaplain">
          <div>
            <div class="quest-head">
              <div class="quest-title-wrap">
                <canvas class="armoury-armour-preview" data-preview="judiciar" width="20" height="20"></canvas>
                <div>
                  <span class="quest-kicker">RECLUSIAM CAREER PATH</span>
                  <strong class="quest-title">PATH OF THE CHAPLAIN</strong>
                </div>
              </div>
            </div>
            <ul class="path-choice-list">
              <li><strong>STAGE 1 (100 HORNS):</strong> Judiciar — Absolvor, ultra-wide Relic Blade &amp; 15% Block (0.3s Stun).</li>
              <li><strong>STAGE 2 (310 HORNS):</strong> Chaplain — Full Black Tacticus Suit, Crozius Arcanum, Absolvor &amp; 15s Litany [F].</li>
            </ul>
          </div>
          <button class="path-choice-btn" type="button" data-choose-path="chaplain">► START CHAPLAIN PATH</button>
        </div>
      </div>
      <div class="path-locked-note">
        You may only follow one Chapter path at a time. Switching later requires quitting your current path and resetting its progress.
      </div>
    `;
    renderHtmlSpritePreviews();
    return;
  }

  // ==================== PATH OF THE CHAPLAIN ====================
  if (activePath === 'chaplain') {
    const judiciarUnlocked = Boolean(state.unlockedRanks?.judiciar);
    const chaplainUnlocked = Boolean(state.unlockedRanks?.chaplain);
    const judiciarEquipped = state.rank === 'judiciar';
    const chaplainEquipped = state.rank === 'chaplain';
    const hasTacticusOn = Boolean(state.equippedArmour?.tacticus);
    const pathBar = `
      <div class="path-active-bar is-chaplain">
        <span>ACTIVE PATH: PATH OF THE CHAPLAIN</span>
        <button class="path-quit-btn" type="button" data-quit-path>QUIT PATH (RESETS PROGRESS)</button>
      </div>
    `;
    const lockedOther = `
      <div class="path-locked-note">
        <strong>PATH OF THE CAPTAIN LOCKED:</strong> Quit Path of the Chaplain above (resetting Chaplain progress) to start Path of the Captain.
      </div>
    `;

    // Stage 1: Judiciar Trial (100 Chaos Demon Horns)
    if (!judiciarUnlocked) {
      const reqHorns = CHAPLAIN_QUEST.requiredHorns;
      const delHorns = Math.min(reqHorns, state.chaplainQuestHorns || 0);
      const pctHorns = Math.min(100, (delHorns / reqHorns) * 100);
      const remHorns = reqHorns - delHorns;
      const giveHorns = Math.min(state.demonHorns || 0, remHorns);
      const willPromote = delHorns + giveHorns >= reqHorns;
      const btnText = giveHorns <= 0
        ? `NEED ${remHorns} MORE HORNS`
        : willPromote
          ? `GIVE ${giveHorns} HORNS -> JUDICIAR`
          : `GIVE ${giveHorns} HORNS (${delHorns + giveHorns}/${reqHorns})`;

      body.innerHTML = `
        <div class="rank-roster">
          ${pathBar}
          <div class="quest-card quest-card-chaplain">
            <div class="quest-head">
              <div class="quest-title-wrap">
                <canvas class="armoury-armour-preview" data-preview="judiciar" width="20" height="20"></canvas>
                <div>
                  <span class="quest-kicker">RECLUSIAM PROMOTION QUEST</span>
                  <strong class="quest-title">${CHAPLAIN_QUEST.name}</strong>
                </div>
              </div>
              <span class="quest-badge">${reqHorns} HORNS</span>
            </div>

            <div class="quest-progress-wrap">
              <div class="quest-progress-label">
                <span>CHAOS DEMON HORNS DELIVERED</span>
                <span>${delHorns} / ${reqHorns} HORNS</span>
              </div>
              <div class="quest-progress-bar">
                <div class="quest-progress-fill quest-progress-fill-horn" style="--pct: ${pctHorns.toFixed(1)}%"></div>
              </div>
            </div>

            <ul class="quest-perks">
              <li>
                <strong>ABSOLVOR BOLT PISTOL</strong>
                High-damage Chaplain bolt pistol replacing standard Bolter on Slot [1].
              </li>
              <li>
                <strong>EXECUTIONER RELIC BLADE</strong>
                Slow, massive-damage melee blade with ultra-wide sweep on Slot [5].
              </li>
              <li>
                <strong>15% ATTACK BLOCK + 0.3S STUN</strong>
                15% chance to negate any incoming attack and stun the attacker for 0.3 seconds.
              </li>
              <li>
                <strong>REWARD: JUDICIAR RANK</strong>
                Consume 100 Chaos Demon Horns to ascend as a Chapter Judiciar.
              </li>
            </ul>

            <div class="quest-footer">
              <span class="quest-note">Giving Demon Horns consumes them toward your Judiciar oath.</span>
              <button class="quest-donate-btn" type="button" data-donate-horns ${giveHorns <= 0 ? 'disabled' : ''}>
                ${btnText}
              </button>
            </div>
          </div>
          ${lockedOther}
        </div>
      `;
      renderHtmlSpritePreviews();
      return;
    }

    const judiciarCompactHtml = `
      <div class="quest-card quest-card-chaplain quest-card-compact${judiciarEquipped ? ' quest-card-complete' : ''}">
        <div class="quest-head">
          <div class="quest-title-wrap">
            <canvas class="armoury-armour-preview" data-preview="judiciar" width="20" height="20"></canvas>
            <div>
              <span class="quest-kicker">UNLOCKED RANK // PATH OF THE CHAPLAIN</span>
              <strong class="quest-title">PRIMARIS JUDICIAR</strong>
              <span class="quest-subcopy">ABSOLVOR [1] · ULTRA-WIDE RELIC BLADE [5] · 15% BLOCK (0.3S STUN)</span>
            </div>
          </div>
          <button class="upgrade-equip-btn${judiciarEquipped ? ' is-equipped' : ''}" type="button" data-equip-rank="judiciar">
            ${judiciarEquipped ? 'EQUIPPED' : 'EQUIP'}
          </button>
        </div>
      </div>
    `;

    // Stage 3: Primaris Chaplain Unlocked!
    if (chaplainUnlocked) {
      const equipChapLabel = chaplainEquipped
        ? 'EQUIPPED'
        : hasTacticusOn
          ? 'EQUIP'
          : 'NEED TACTICUS';
      body.innerHTML = `
        <div class="rank-roster">
          ${pathBar}
          <div class="quest-card quest-card-chaplain${chaplainEquipped ? ' quest-card-complete' : ''}">
            <div class="quest-head">
              <div class="quest-title-wrap">
                <canvas class="armoury-armour-preview" data-preview="chaplain" width="20" height="20"></canvas>
                <div>
                  <span class="quest-kicker">RECLUSIAM MASTER // FULL BLACK TACTICUS SUIT</span>
                  <strong class="quest-title">${CHAPLAIN_RANK.name}</strong>
                </div>
              </div>
              <button class="upgrade-equip-btn${chaplainEquipped ? ' is-equipped' : ''}" type="button" data-equip-rank="chaplain" ${(!chaplainEquipped && !hasTacticusOn) ? 'disabled' : ''}>
                ${equipChapLabel}
              </button>
            </div>

            <ul class="quest-perks">
              <li>
                <strong>CROZIUS ARCANUM [5]</strong>
                129 DMG (6 less than Relic Blade), Dual Knife range (44px) &amp; quicker swing.
              </li>
              <li>
                <strong>ABSOLVOR BOLT PISTOL [1]</strong>
                High-damage heavy Chaplain bolt pistol (42 DMG/shot).
              </li>
              <li>
                <strong>LITANY OF HATE [F] (15S / 45S CD)</strong>
                15s of faster attacks, +30% damage &amp; +25% speed with 45s recharge.
              </li>
              <li>
                <strong>FULL BLACK SUIT (TACTICUS ONLY)</strong>
                Jet-black Chaplain armour; requires Tacticus Armour equipped.
              </li>
            </ul>
          </div>
          ${judiciarCompactHtml}
          ${lockedOther}
        </div>
      `;
      renderHtmlSpritePreviews();
      return;
    }

    // Stage 2: Primaris Chaplain Trial (310 Chaos Demon Horns)
    const reqChapHorns = CHAPLAIN_RANK.requiredHorns;
    const delChapHorns = Math.min(reqChapHorns, state.chaplainRankHorns || 0);
    const pctChapHorns = Math.min(100, (delChapHorns / reqChapHorns) * 100);
    const remChapHorns = reqChapHorns - delChapHorns;
    const giveChapHorns = Math.min(state.demonHorns || 0, remChapHorns);
    const willPromoteChap = delChapHorns + giveChapHorns >= reqChapHorns;
    const chapBtnText = giveChapHorns <= 0
      ? `NEED ${remChapHorns} MORE HORNS`
      : willPromoteChap
        ? `GIVE ${giveChapHorns} HORNS -> CHAPLAIN`
        : `GIVE ${giveChapHorns} HORNS (${delChapHorns + giveChapHorns}/${reqChapHorns})`;

    body.innerHTML = `
      <div class="rank-roster">
        ${pathBar}
        ${judiciarCompactHtml}
        <div class="quest-card quest-card-chaplain">
          <div class="quest-head">
            <div class="quest-title-wrap">
              <canvas class="armoury-armour-preview" data-preview="chaplain" width="20" height="20"></canvas>
              <div>
                <span class="quest-kicker">RECLUSIAM ASCENSION // TACTICUS ONLY</span>
                <strong class="quest-title">${CHAPLAIN_RANK.name}</strong>
              </div>
            </div>
            <span class="quest-badge">${reqChapHorns} HORNS</span>
          </div>

          <div class="quest-progress-wrap">
            <div class="quest-progress-label">
              <span>CHAOS DEMON HORNS DELIVERED</span>
              <span>${delChapHorns} / ${reqChapHorns} HORNS</span>
            </div>
            <div class="quest-progress-bar">
              <div class="quest-progress-fill quest-progress-fill-horn" style="--pct: ${pctChapHorns.toFixed(1)}%"></div>
            </div>
          </div>

          <ul class="quest-perks">
            <li>
              <strong>CROZIUS ARCANUM &amp; ABSOLVOR</strong>
              Crozius power maul (129 DMG, 44px range, quicker than Relic Blade) + Absolvor Pistol.
            </li>
            <li>
              <strong>FULL BLACK SUIT &amp; 15S LITANY [F]</strong>
              Tacticus-only black suit + 15s faster attacks, more damage &amp; speed (45s recharge).
            </li>
          </ul>

          <div class="quest-footer">
            <span class="quest-note">Requires 310 Chaos Demon Horns. Usable only while wearing Tacticus Armour.</span>
            <button class="quest-donate-btn" type="button" data-donate-chaplain ${giveChapHorns <= 0 ? 'disabled' : ''}>
              ${chapBtnText}
            </button>
          </div>
        </div>
        ${lockedOther}
      </div>
    `;
    renderHtmlSpritePreviews();
    return;
  }

  // ==================== PATH OF THE CAPTAIN ====================
  const pathBar = `
    <div class="path-active-bar">
      <span>ACTIVE PATH: PATH OF THE CAPTAIN</span>
      <button class="path-quit-btn" type="button" data-quit-path>QUIT PATH (RESETS PROGRESS)</button>
    </div>
  `;
  const lockedOther = `
    <div class="path-locked-note">
      <strong>PATH OF THE CHAPLAIN LOCKED:</strong> Quit Path of the Captain above (resetting Captain progress) to pursue Judiciar (100 Demon Horns).
    </div>
  `;

  const ltUnlocked = Boolean(state.unlockedRanks?.lieutenant);
  const capUnlocked = Boolean(state.unlockedRanks?.captain);

  // Stage 1: Lieutenant Trial (200 Tyranid Skulls)
  if (!ltUnlocked) {
    const required = CAPTAIN_QUEST.requiredSkulls;
    const delivered = Math.min(required, state.captainQuestSkulls || 0);
    const pct = Math.min(100, (delivered / required) * 100);
    const remaining = required - delivered;
    const canGive = Math.min(state.skulls, remaining);
    const willPromote = delivered + canGive >= required;
    const btnText = canGive <= 0
      ? `NEED ${remaining} MORE SKULLS`
      : willPromote
        ? `GIVE ${canGive} SKULLS -> LIEUTENANT`
        : `GIVE ${canGive} SKULLS (${delivered + canGive}/${required})`;

    body.innerHTML = `
      <div class="rank-roster">
        ${pathBar}
        <div class="quest-card">
          <div class="quest-head">
            <div class="quest-title-wrap">
              <canvas class="armoury-armour-preview" data-preview="reiver" width="20" height="20"></canvas>
              <div>
                <span class="quest-kicker">CHAPTER PROMOTION QUEST</span>
                <strong class="quest-title">${CAPTAIN_QUEST.name}</strong>
              </div>
            </div>
            <span class="quest-badge">${required} SKULLS</span>
          </div>

          <div class="quest-progress-wrap">
            <div class="quest-progress-label">
              <span>SKULLS DELIVERED TO EMPLOYMENT</span>
              <span>${delivered} / ${required} SKULLS</span>
            </div>
            <div class="quest-progress-bar">
              <div class="quest-progress-fill" style="--pct: ${pct.toFixed(1)}%"></div>
            </div>
          </div>

          <ul class="quest-perks">
            <li>
              <strong>REWARD: LIEUTENANT RANK</strong>
              Summon 2 Allied Reivers to fight alongside you with [F].
            </li>
            <li>
              <strong>+25% MELEE DAMAGE</strong>
              Deal 25% extra damage with all melee knife attacks.
            </li>
          </ul>

          <div class="quest-footer">
            <span class="quest-note">Giving skulls consumes them from your collection toward promotion.</span>
            <button class="quest-donate-btn" type="button" data-donate-skulls ${canGive <= 0 ? 'disabled' : ''}>
              ${btnText}
            </button>
          </div>
        </div>
        ${lockedOther}
      </div>
    `;
    renderHtmlSpritePreviews();
    return;
  }

  // Stage 2 & 3: Lieutenant unlocked -> Captain Rank trial (500 Skulls + 500 Gauss Cores) & Rank Equip!
  const ltEquipped = state.rank === 'lieutenant';
  const capEquipped = state.rank === 'captain';

  const ltCardHtml = `
    <div class="quest-card quest-card-compact${ltEquipped ? ' quest-card-complete' : ''}">
      <div class="quest-head">
        <div class="quest-title-wrap">
          <canvas class="armoury-armour-preview" data-preview="reiver" width="20" height="20"></canvas>
          <div>
            <span class="quest-kicker">UNLOCKED RANK // PATH OF THE CAPTAIN</span>
            <strong class="quest-title">PRIMARIS LIEUTENANT</strong>
            <span class="quest-subcopy">SUMMON 2 REIVERS [F] · +25% MELEE DAMAGE</span>
          </div>
        </div>
        <button class="upgrade-equip-btn${ltEquipped ? ' is-equipped' : ''}" type="button" data-equip-rank="lieutenant">
          ${ltEquipped ? 'EQUIPPED' : 'EQUIP'}
        </button>
      </div>
    </div>
  `;

  if (capUnlocked) {
    body.innerHTML = `
      <div class="rank-roster">
        ${pathBar}
        <div class="quest-card quest-card-captain${capEquipped ? ' quest-card-complete' : ''}">
          <div class="quest-head">
            <div class="quest-title-wrap">
              <canvas class="armoury-armour-preview" data-preview="tacticus" width="20" height="20"></canvas>
              <div>
                <span class="quest-kicker">COMPANY COMMANDER // COMMISSION GRANTED</span>
                <strong class="quest-title">${CAPTAIN_RANK.name}</strong>
              </div>
            </div>
            <button class="upgrade-equip-btn${capEquipped ? ' is-equipped' : ''}" type="button" data-equip-rank="captain">
              ${capEquipped ? 'EQUIPPED' : 'EQUIP'}
            </button>
          </div>

          <ul class="quest-perks">
            <li>
              <strong>2 DASHES + +10% SPEED</strong>
              2 dashes before recharge (1st dash recharges slower while 2nd is unused).
            </li>
            <li>
              <strong>+50 MAX HP &amp; +5 DAMAGE</strong>
              Extra 50 Health and +5 extra damage on attacks.
            </li>
            <li>
              <strong>SUMMON 2 TACTICUS MARINES [F]</strong>
              Deploy 2 heavy Tacticus Marines into battle with [F].
            </li>
            <li>
              <strong>IRON HALO CREST</strong>
              Golden Captain helm insignia active in battle &amp; Gloria-X.
            </li>
          </ul>
        </div>
        ${ltCardHtml}
        ${lockedOther}
      </div>
    `;
    renderHtmlSpritePreviews();
    return;
  }

  const reqSkulls = CAPTAIN_RANK.requiredSkulls;
  const reqCores = CAPTAIN_RANK.requiredCores;
  const delSkulls = Math.min(reqSkulls, state.captainRankSkulls || 0);
  const delCores = Math.min(reqCores, state.captainRankCores || 0);
  const pctSkulls = Math.min(100, (delSkulls / reqSkulls) * 100);
  const pctCores = Math.min(100, (delCores / reqCores) * 100);
  const remSkulls = reqSkulls - delSkulls;
  const remCores = reqCores - delCores;
  const giveSkulls = Math.min(state.skulls, remSkulls);
  const giveCores = Math.min(state.gaussCores || 0, remCores);
  const canGiveAny = giveSkulls > 0 || giveCores > 0;
  const willPromote = delSkulls + giveSkulls >= reqSkulls && delCores + giveCores >= reqCores;

  let capBtnText = 'NEED SKULLS & CORES';
  if (willPromote) {
    capBtnText = 'PROMOTE TO CAPTAIN';
  } else if (canGiveAny) {
    const parts = [];
    if (giveSkulls > 0) parts.push(`${giveSkulls} SKULLS`);
    if (giveCores > 0) parts.push(`${giveCores} CORES`);
    capBtnText = `GIVE ${parts.join(' & ')}`;
  }

  body.innerHTML = `
    <div class="rank-roster">
      ${pathBar}
      ${ltCardHtml}
      <div class="quest-card quest-card-captain">
        <div class="quest-head">
          <div class="quest-title-wrap">
            <canvas class="armoury-armour-preview" data-preview="tacticus" width="20" height="20"></canvas>
            <div>
              <span class="quest-kicker">COMPANY COMMAND PROMOTION</span>
              <strong class="quest-title">${CAPTAIN_RANK.name}</strong>
            </div>
          </div>
          <span class="quest-badge">500 SKULLS + 500 CORES</span>
        </div>

        <div class="quest-progress-wrap">
          <div class="quest-progress-label">
            <span>TYRANID SKULLS</span>
            <span>${delSkulls} / ${reqSkulls}</span>
          </div>
          <div class="quest-progress-bar">
            <div class="quest-progress-fill" style="--pct: ${pctSkulls.toFixed(1)}%"></div>
          </div>
        </div>

        <div class="quest-progress-wrap">
          <div class="quest-progress-label">
            <span>NECRON GAUSS CORES</span>
            <span>${delCores} / ${reqCores}</span>
          </div>
          <div class="quest-progress-bar">
            <div class="quest-progress-fill quest-progress-fill-core" style="--pct: ${pctCores.toFixed(1)}%"></div>
          </div>
        </div>

        <ul class="quest-perks">
          <li>
            <strong>2 DASHES &amp; +10% SPEED</strong>
            2 dashes before recharge (1st dash recharges slower if 2nd unused).
          </li>
          <li>
            <strong>+50 HP, +5 DMG &amp; 2 TACTICUS [F]</strong>
            Summon 2 Tacticus Marines, +50 extra Health &amp; +5 extra Damage.
          </li>
        </ul>

        <div class="quest-footer">
          <span class="quest-note">Requires 500 Tyranid Skulls &amp; 500 Gauss Cores.</span>
          <button class="quest-donate-btn" type="button" data-donate-captain ${canGiveAny ? '' : 'disabled'}>
            ${capBtnText}
          </button>
        </div>
      </div>
      ${lockedOther}
    </div>
  `;
  renderHtmlSpritePreviews();
}

let missionListOpen = false;

function renderMissionList(state) {
  hud.missionList.innerHTML = '';
  const standardMissions = MISSION_DEFS.filter((m) => !m.isVehicle);
  const ordered = [];
  for (const base of standardMissions) {
    ordered.push(base);
    const veh = MISSION_DEFS.find((v) => v.isVehicle && v.baseMissionId === base.id);
    if (veh) ordered.push(veh);
  }

  for (const m of ordered) {
    const cleared = Boolean(state.completedMissions?.[m.id]);
    const clears = state.missionClears?.[m.id] || 0;
    const diff = engine.getMissionDifficulty(m.id);
    const threatTag = diff.clears > 0
      ? `<span class="mission-threat">THREAT LV.${diff.level} (+${Math.round((diff.hpScale - 1) * 100)}% HP)</span>`
      : '';
    const accentClass = m.accent === 'necron' ? ' is-necron' : m.accent === 'chaos' ? ' is-chaos' : '';

    if (m.isVehicle) {
      const baseClears = state.missionClears?.[m.baseMissionId] || 0;
      const unlocked = baseClears >= VEHICLE_UNLOCK_CLEARS;
      const baseDef = MISSION_DEFS.find((b) => b.id === m.baseMissionId);
      const deathleaperTag = diff.useDeathleaperBoss
        ? `<span class="mission-leaper-badge">DEATHLEAPER BOSS</span>`
        : '';
      const vehicleDesc = diff.useDeathleaperBoss
        ? '8 waves of massive Tyranid swarms + Wave 8 Invisible Deathleaper Boss! Pilot a 1000 HP Razorback.'
        : m.desc;
      const card = document.createElement('div');
      card.className = `mission-card is-vehicle${accentClass}${unlocked ? '' : ' is-locked'}`;
      card.innerHTML = `
        <div class="mission-card-left">
          <canvas class="mission-preview" data-preview="razorback" width="34" height="24"></canvas>
          <div>
            <div class="mission-kicker-row">
              <span class="mission-code">${m.code}</span>
              <span class="mission-waves">${m.waves} WAVES</span>
              <span class="mission-clears">${unlocked ? `WINS ${clears}` : `UNLOCK: ${baseClears}/${VEHICLE_UNLOCK_CLEARS}`}</span>
              ${unlocked ? threatTag : ''}
              ${unlocked ? deathleaperTag : ''}
              ${cleared ? '<span class="mission-status">CLEARED</span>' : ''}
            </div>
            <strong>${m.name}</strong>
            <small>${unlocked ? vehicleDesc : `Beat ${baseDef?.name || 'base mission'} ${VEHICLE_UNLOCK_CLEARS} times to start & unlock this ${m.waves}-wave Razorback assault + Boss.`}</small>
          </div>
        </div>
        <button class="mission-deploy-btn" type="button" data-mission="${m.id}" ${unlocked ? '' : 'disabled'}>
          ${unlocked ? '► DEPLOY' : `LOCKED ${baseClears}/${VEHICLE_UNLOCK_CLEARS}`}
        </button>
      `;
      hud.missionList.appendChild(card);
    } else {
      const leaperTag = diff.useVonRyanLeapers
        ? `<span class="mission-leaper-badge">VON RYAN'S LEAPERS</span>`
        : diff.useSkorpekhDestroyers
          ? `<span class="mission-skorpekh-badge">SKORPEKH DESTROYERS</span>`
          : '';
      const missionDesc = diff.useVonRyanLeapers
        ? "Purge 5 waves of Hormagaunts, Termagants, Von Ryan's Leapers, Synapse Warriors & Barbgaunts."
        : diff.useSkorpekhDestroyers
          ? 'Crush 5 waves of Canoptek Scarabs, Gauss Warriors, Flayed Ones, Skorpekh Destroyers & Necron Crypteks.'
          : m.desc;
      const previewKey = diff.useVonRyanLeapers
        ? 'von_ryans_leaper'
        : diff.useSkorpekhDestroyers
          ? 'skorpekh_destroyer'
          : m.preview;
      const card = document.createElement('div');
      card.className = `mission-card${accentClass}`;
      card.innerHTML = `
        <div class="mission-card-left">
          <canvas class="mission-preview" data-preview="${previewKey}" width="26" height="26"></canvas>
          <div>
            <div class="mission-kicker-row">
              <span class="mission-code">${m.code}</span>
              <span class="mission-waves">${m.waves} WAVES</span>
              <span class="mission-clears">WINS ${clears}</span>
              ${threatTag}
              ${leaperTag}
              ${cleared ? '<span class="mission-status">CLEARED</span>' : ''}
            </div>
            <strong>${m.name}</strong>
            <small>${missionDesc}</small>
          </div>
        </div>
        <button class="mission-deploy-btn" type="button" data-mission="${m.id}">► DEPLOY</button>
      `;
      hud.missionList.appendChild(card);
    }
  }
  buttons.gloriaMissions.hidden = state.mode === 'ship';
  buttons.missionsBack.textContent = state.mode === 'ship' ? 'EXIT [E]' : 'BACK';
  renderHtmlSpritePreviews();
}

function openMissionList() {
  missionListOpen = true;
  overlays.title.hidden = true;
  overlays.gameover.hidden = true;
  overlays.victory.hidden = true;
  overlays.missions.hidden = false;
  renderMissionList(engine.state);
}

function closeMissionList() {
  missionListOpen = false;
  if (engine.state.mode === 'ship') {
    engine.closeShipModal();
    return;
  }
  overlays.missions.hidden = true;
  handleModeChange(engine.state.mode);
}

function handleShipModalChange(modal) {
  overlays.armoury.hidden = modal !== 'armoury';
  overlays.employment.hidden = modal !== 'employment';
  overlays.missions.hidden = modal !== 'missions';
  missionListOpen = modal === 'missions';
  if (modal === 'armoury') {
    renderArmouryShop(engine.state);
  } else if (modal === 'employment') {
    renderEmploymentOffice(engine.state);
  } else if (modal === 'missions') {
    renderMissionList(engine.state);
  }
}

function handleModeChange(mode) {
  missionListOpen = false;
  overlays.title.hidden = mode !== 'title';
  overlays.missions.hidden = true;
  overlays.pause.hidden = mode !== 'paused';
  overlays.gameover.hidden = mode !== 'gameover';
  overlays.victory.hidden = mode !== 'victory';
  if (mode !== 'ship') {
    overlays.armoury.hidden = true;
    overlays.employment.hidden = true;
  }
  if (mode !== 'playing' && hud.bossHud) {
    hud.bossHud.hidden = true;
  }
  viewportFrame.classList.toggle('is-playing', mode === 'playing');
  buttons.pause.textContent = mode === 'paused' ? 'PLAY' : 'PAUSE';

  const mission = engine.getMissionDef(engine.state.missionId);
  if (mode === 'gameover') {
    const s = engine.state;
    hud.finalWave.textContent = `${padNumber(s.wave, 2)}/${padNumber(mission.waves, 2)}`;
    hud.finalKills.textContent = String(s.kills);
    hud.finalCredits.textContent = String(s.credits);
    hud.finalSkulls.textContent = String(s.skulls);
    hud.finalScore.textContent = padNumber(s.score, 5);
    hud.finalBest.textContent = padNumber(s.bestScore, 5);
  } else if (mode === 'victory') {
    const s = engine.state;
    hud.victoryKicker.textContent = s.victoryBonusText
      ? `${mission.victoryKicker} // REWARD: ${s.victoryBonusText}`
      : mission.victoryKicker;
    hud.victoryHeading.textContent = mission.victoryTitle;
    hud.victoryWave.textContent = `${padNumber(s.wave, 2)}/${padNumber(mission.waves, 2)}`;
    hud.victoryKills.textContent = String(s.kills);
    hud.victoryCredits.textContent = String(s.credits);
    if (mission.theme === 'necron') {
      if (hud.victoryTrophyLabel) hud.victoryTrophyLabel.textContent = 'CORES';
      hud.victorySkulls.textContent = String(s.gaussCores || 0);
    } else if (mission.theme === 'chaos') {
      if (hud.victoryTrophyLabel) hud.victoryTrophyLabel.textContent = 'HORNS';
      hud.victorySkulls.textContent = String(s.demonHorns || 0);
    } else {
      if (hud.victoryTrophyLabel) hud.victoryTrophyLabel.textContent = 'SKULLS';
      hud.victorySkulls.textContent = String(s.skulls);
    }
    hud.victoryScore.textContent = padNumber(s.score, 5);
    hud.victoryBest.textContent = padNumber(s.bestScore, 5);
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
    onShipModalChange: handleShipModalChange,
  },
});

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
  audio.unlock();
  updateMousePos(e);
  if (engine.state.mode === 'ship') {
    if (e.button === 0 && engine.state.activeShipZone && !engine.state.shipModal) {
      engine.interactShipZone();
    }
    return;
  }
  if (e.button === 0) {
    engine.state.mouse.down = true;
  } else if (e.button === 2) {
    engine.triggerGrenade();
  }
});

window.addEventListener('pointerup', (e) => {
  if (e.button === 0) engine.state.mouse.down = false;
});

canvas.addEventListener('wheel', (e) => {
  if (engine.state.mode !== 'playing') return;
  e.preventDefault();
  engine.cycleWeapon(e.deltaY > 0 ? 1 : -1);
}, { passive: false });

canvas.addEventListener('contextmenu', (e) => e.preventDefault());

function syncBgmButton(enabled) {
  buttons.bgm.textContent = enabled ? 'BGM:ON' : 'BGM:OFF';
}

function syncMuteButton(muted) {
  buttons.mute.textContent = muted ? 'SFX:OFF' : 'SFX:ON';
}

window.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
    e.preventDefault();
  }

  audio.unlock();
  engine.state.keys.add(e.code);

  if (e.code === 'KeyE' && engine.state.mode === 'ship') {
    engine.interactShipZone();
  } else if (e.code === 'Escape' && missionListOpen) {
    closeMissionList();
  } else if (e.code === 'Escape' && engine.state.mode === 'ship' && engine.state.shipModal) {
    engine.closeShipModal();
  } else if (e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
    engine.triggerDash();
  } else if (e.code === 'KeyR') {
    engine.triggerReload();
  } else if (e.code === 'Digit1') {
    engine.selectWeapon(
      engine.state.isVehicleMission
        ? 'stormBolter'
        : (engine.state.rank === 'judiciar' || engine.state.rank === 'chaplain')
          ? 'absolvor'
          : 'bolter'
    );
  } else if (e.code === 'Digit2') {
    engine.selectWeapon(engine.state.isVehicleMission ? 'lascannon' : 'shotgun');
  } else if (e.code === 'Digit3') {
    engine.selectWeapon(engine.state.isVehicleMission ? 'flamestorm' : 'sniper');
  } else if (e.code === 'Digit4') {
    if (!engine.state.isVehicleMission) engine.selectWeapon('flamer');
  } else if (e.code === 'Digit5') {
    if (!engine.state.isVehicleMission) {
      engine.selectWeapon(
        engine.state.rank === 'chaplain'
          ? 'crozius'
          : engine.state.rank === 'judiciar'
            ? 'relicBlade'
            : (engine.state.equippedWeapons.dualKnife ? 'dualKnife' : 'knife')
      );
    }
  } else if (e.code === 'KeyQ') {
    engine.cycleWeapon(1);
  } else if (e.code === 'KeyG') {
    engine.triggerGrenade();
  } else if (e.code === 'KeyF') {
    engine.triggerSummonReivers();
  } else if (e.code === 'KeyP' || e.code === 'Escape') {
    engine.togglePause();
  } else if (e.code === 'KeyM') {
    syncMuteButton(audio.toggleMute());
  } else if (e.code === 'KeyB') {
    syncBgmButton(audio.toggleBgm());
  } else if (e.code === 'Enter') {
    if (engine.state.mode === 'title' && !missionListOpen) {
      openMissionList();
    } else if (engine.state.mode === 'gameover' || engine.state.mode === 'victory') {
      engine.startNewGame();
    } else if (engine.state.mode === 'ship' && !engine.state.shipModal) {
      engine.interactShipZone();
    }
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

// Weapon dock & UI buttons
for (const btn of weaponSlotButtons) {
  btn.addEventListener('click', () => {
    audio.unlock();
    engine.selectWeapon(btn.dataset.weapon);
  });
}

buttons.grenade.addEventListener('click', () => {
  audio.unlock();
  engine.triggerGrenade();
});

buttons.summon.addEventListener('click', () => {
  audio.unlock();
  engine.triggerSummonReivers();
});

buttons.missions.addEventListener('click', () => {
  audio.unlock();
  openMissionList();
});

buttons.missionsBack.addEventListener('click', () => {
  audio.unlock();
  closeMissionList();
});

buttons.missionsDeath.addEventListener('click', () => {
  audio.unlock();
  openMissionList();
});

buttons.missionsVictory.addEventListener('click', () => {
  audio.unlock();
  openMissionList();
});

buttons.gloriaTitle.addEventListener('click', () => {
  audio.unlock();
  engine.enterGloriaShip();
});

buttons.gloriaMissions.addEventListener('click', () => {
  audio.unlock();
  engine.enterGloriaShip();
});

hud.missionList.addEventListener('click', (e) => {
  const deployBtn = e.target.closest('button[data-mission]');
  if (!deployBtn || deployBtn.disabled) return;
  if (!engine.isVehicleMissionUnlocked(deployBtn.dataset.mission)) return;
  audio.unlock();
  missionListOpen = false;
  engine.startNewGame(deployBtn.dataset.mission);
});

buttons.gloriaDeath.addEventListener('click', () => {
  audio.unlock();
  engine.enterGloriaShip();
});

buttons.victoryRestart.addEventListener('click', () => {
  audio.unlock();
  engine.startNewGame();
});

buttons.gloriaVictory.addEventListener('click', () => {
  audio.unlock();
  engine.enterGloriaShip();
});

buttons.armouryClose.addEventListener('click', () => {
  engine.closeShipModal();
});

buttons.employmentClose.addEventListener('click', () => {
  engine.closeShipModal();
});

buttons.tabArmour.addEventListener('click', () => {
  audio.unlock();
  setArmouryTab('armour');
});

buttons.tabWeapons.addEventListener('click', () => {
  audio.unlock();
  setArmouryTab('weapons');
});

hud.armouryList.addEventListener('click', (e) => {
  const buyArmourBtn = e.target.closest('button[data-buy-armour]');
  if (buyArmourBtn) {
    audio.unlock();
    engine.buyArmouryArmour(buyArmourBtn.dataset.buyArmour);
    return;
  }
  const equipArmourBtn = e.target.closest('button[data-equip-armour]');
  if (equipArmourBtn) {
    audio.unlock();
    engine.toggleEquipArmour(equipArmourBtn.dataset.equipArmour);
    return;
  }
  const buyWeaponBtn = e.target.closest('button[data-buy-weapon]');
  if (buyWeaponBtn) {
    audio.unlock();
    engine.buyArmouryWeapon(buyWeaponBtn.dataset.buyWeapon);
    return;
  }
  const equipWeaponBtn = e.target.closest('button[data-equip-weapon]');
  if (equipWeaponBtn) {
    audio.unlock();
    engine.toggleEquipWeapon(equipWeaponBtn.dataset.equipWeapon);
    return;
  }
  const buyGrenadeBtn = e.target.closest('button[data-buy-grenade]');
  if (buyGrenadeBtn) {
    audio.unlock();
    engine.buyGrenade();
    return;
  }
  const btn = e.target.closest('button[data-upgrade]');
  if (!btn) return;
  audio.unlock();
  engine.purchaseUpgrade(btn.dataset.upgrade);
});

hud.employmentBody.addEventListener('click', (e) => {
  const choosePathBtn = e.target.closest('button[data-choose-path]');
  if (choosePathBtn) {
    audio.unlock();
    engine.chooseEmploymentPath(choosePathBtn.dataset.choosePath);
    return;
  }
  const quitPathBtn = e.target.closest('button[data-quit-path]');
  if (quitPathBtn) {
    audio.unlock();
    engine.quitEmploymentPath();
    return;
  }
  const donateHornsBtn = e.target.closest('button[data-donate-horns]');
  if (donateHornsBtn) {
    audio.unlock();
    engine.donateChaplainQuestHorns();
    return;
  }
  const donateChapBtn = e.target.closest('button[data-donate-chaplain]');
  if (donateChapBtn) {
    audio.unlock();
    engine.donateChaplainRankHorns();
    return;
  }
  const donateBtn = e.target.closest('button[data-donate-skulls]');
  if (donateBtn) {
    audio.unlock();
    engine.donateCaptainQuestSkulls();
    return;
  }
  const donateCapBtn = e.target.closest('button[data-donate-captain]');
  if (donateCapBtn) {
    audio.unlock();
    engine.donateCaptainRankResources();
    return;
  }
  const equipRankBtn = e.target.closest('button[data-equip-rank]');
  if (equipRankBtn) {
    audio.unlock();
    engine.equipRank(equipRankBtn.dataset.equipRank);
  }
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

buttons.bgm.addEventListener('click', () => {
  audio.unlock();
  syncBgmButton(audio.toggleBgm());
});

buttons.mute.addEventListener('click', () => {
  syncMuteButton(audio.toggleMute());
});

// ---------- MAIN ANIMATION LOOP ----------
let lastTime = performance.now();

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.max(0, Math.min(0.05, (now - lastTime) / 1000));
  lastTime = now;

  try {
    engine.update(dt);
    renderer.render(engine.state);
  } catch (err) {
    console.error('Frame error recovered:', err);
  }
}

requestAnimationFrame(frame);
