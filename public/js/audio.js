// 16-Bit Sega Genesis / SNES inspired layered Web Audio synthesizer + multi-track BGM
export class RetroAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.bgmEnabled = true;
    this.bgmPlaying = false;
    this.bgmTimer = null;
    this.bgmStep = 0;
    this.noiseBuffer = null;
    this._sfxTimestamps = {};
  }

  _allowSfx(key, minGapSec = 0.03) {
    if (this.muted || !this.ctx) return false;
    const now = this.ctx.currentTime;
    const last = this._sfxTimestamps[key] || -1;
    if (now - last < minGapSec) return false;
    this._sfxTimestamps[key] = now;
    return true;
  }

  unlock() {
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();
        this.noiseBuffer = this._createNoiseBuffer();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    } catch {
      // Ignore Web Audio initialization issues
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) {
      this._stopBgmClock();
    } else {
      this.unlock();
      if (this.bgmPlaying && this.bgmEnabled) this._startBgmClock();
    }
    return this.muted;
  }

  toggleBgm() {
    this.bgmEnabled = !this.bgmEnabled;
    if (!this.bgmEnabled) {
      this._stopBgmClock();
    } else if (this.bgmPlaying && !this.muted) {
      this.unlock();
      this._startBgmClock();
    }
    return this.bgmEnabled;
  }

  setBattleBgm(active) {
    this.bgmPlaying = Boolean(active);
    if (this.bgmPlaying && this.bgmEnabled && !this.muted) {
      this.unlock();
      this._startBgmClock();
    } else {
      this._stopBgmClock();
    }
  }

  _startBgmClock() {
    if (this.bgmTimer || !this.ctx) return;
    // 16-Bit Industrial Grimdark Synth Loop (146 BPM, D minor / Phrygian)
    const bass = [
      73.42, 73.42, 87.31, 73.42, 110.0, 73.42, 98.0, 82.41,
      73.42, 73.42, 116.54, 110.0, 98.0, 87.31, 82.41, 65.41,
    ];
    const lead = [
      293.66, 0, 349.23, 329.63, 0, 293.66, 440.0, 0,
      392.0, 0, 349.23, 329.63, 293.66, 261.63, 293.66, 0,
    ];
    const arp = [
      146.83, 220.0, 293.66, 220.0, 174.61, 220.0, 349.23, 220.0,
      146.83, 220.0, 293.66, 220.0, 164.81, 220.0, 329.63, 220.0,
    ];

    this.bgmTimer = setInterval(() => {
      if (this.muted || !this.bgmEnabled || !this.bgmPlaying || !this.ctx) return;
      if (this.ctx.state !== 'running') return;

      const step = this.bgmStep % 16;
      const bar = Math.floor(this.bgmStep / 16) % 4;

      // 16-bit FM-style punchy filtered sawtooth bass
      this._synthVoice({
        type: 'sawtooth',
        freq: bass[step],
        duration: 0.14,
        gain: 0.048,
        cutoff: 420,
      });

      // Subtle 16-bit pulsing synth arp
      if (bar >= 1) {
        this._synthVoice({
          type: 'triangle',
          freq: arp[step],
          duration: 0.1,
          gain: 0.022,
          cutoff: 1400,
        });
      }

      // Heroic detuned dual-saw lead on bars 2 & 3
      if (lead[step] > 0 && bar >= 2) {
        this._synthVoice({
          type: 'square',
          freq: lead[step],
          duration: 0.13,
          gain: 0.019,
          cutoff: 2000,
          detune: 6,
        });
      }

      // 16-bit percussion: kick on 0/4/8/12, snappy snare on 4/12, hat on odd steps
      if (step % 4 === 0) {
        this._toneDrop('sine', 135, 42, 0.09, 0.065);
      }
      if (step === 4 || step === 12) {
        this._noise(0.065, 0.036, 1800, 'bandpass');
      } else if (step % 2 === 1) {
        this._noise(0.02, 0.016, 5200, 'highpass');
      }

      this.bgmStep += 1;
    }, 155);
  }

  _stopBgmClock() {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  _createNoiseBuffer() {
    const length = Math.floor(this.ctx.sampleRate * 0.4);
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let held = 0;
    for (let i = 0; i < length; i++) {
      if (i % 3 === 0) held = Math.random() * 2 - 1;
      data[i] = held;
    }
    return buffer;
  }

  _synthVoice({ type = 'sawtooth', freq, duration, gain = 0.05, cutoff = 1800, detune = 0, delay = 0 }) {
    if (this.muted || !this.ctx) return;
    try {
      const now = this.ctx.currentTime + Math.max(0, delay);
      const dur = Math.max(0.015, duration);
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const amp = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(24, freq), now);
      if (detune) osc.detune.setValueAtTime(detune, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(Math.max(80, cutoff), now);
      filter.frequency.exponentialRampToValueAtTime(Math.max(160, cutoff * 0.35), now + dur);

      amp.gain.setValueAtTime(Math.max(0.002, gain), now);
      amp.gain.exponentialRampToValueAtTime(0.001, now + dur);

      osc.connect(filter).connect(amp).connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.01);
    } catch {
      // Ignore transient Web Audio scheduling errors
    }
  }

  _toneDrop(type, fStart, fEnd, duration, gain = 0.08, delay = 0) {
    if (this.muted || !this.ctx) return;
    try {
      const now = this.ctx.currentTime + Math.max(0, delay);
      const dur = Math.max(0.015, duration);
      const osc = this.ctx.createOscillator();
      const amp = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(24, fStart), now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(24, fEnd), now + dur);
      amp.gain.setValueAtTime(Math.max(0.002, gain), now);
      amp.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(amp).connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.01);
    } catch {
      // Ignore transient Web Audio scheduling errors
    }
  }

  _noise(duration, gain = 0.08, filterFreq = 1600, filterType = 'bandpass', delay = 0) {
    if (this.muted || !this.ctx || !this.noiseBuffer) return;
    try {
      const now = this.ctx.currentTime + Math.max(0, delay);
      const dur = Math.max(0.015, duration);
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.setValueAtTime(Math.max(80, filterFreq), now);

      const amp = this.ctx.createGain();
      amp.gain.setValueAtTime(Math.max(0.002, gain), now);
      amp.gain.exponentialRampToValueAtTime(0.001, now + dur);

      src.connect(filter).connect(amp).connect(this.ctx.destination);
      src.start(now);
      src.stop(now + dur);
    } catch {
      // Ignore transient Web Audio scheduling errors
    }
  }

  bolter() {
    if (!this._allowSfx('bolter', 0.04)) return;
    this._toneDrop('sawtooth', 240, 56, 0.085, 0.075);
    this._toneDrop('square', 140, 48, 0.07, 0.045);
    this._noise(0.06, 0.08, 1750, 'bandpass');
  }

  absolvor() {
    // Deep heavy-caliber Primaris Chaplain Absolvor Bolt Pistol roar!
    if (!this._allowSfx('absolvor', 0.045)) return;
    this._toneDrop('sawtooth', 195, 42, 0.125, 0.095);
    this._toneDrop('square', 118, 36, 0.11, 0.06);
    this._noise(0.09, 0.1, 1300, 'bandpass');
  }

  stormBolter() {
    // Blistering rapid-fire twin-linked Razorback Storm Bolter chatter!
    if (!this._allowSfx('stormBolter', 0.035)) return;
    this._toneDrop('sawtooth', 290, 72, 0.06, 0.065);
    this._toneDrop('square', 180, 58, 0.055, 0.045);
    this._noise(0.045, 0.065, 2100, 'bandpass');
  }

  lascannon() {
    // Massive roaring anti-armor Twin Lascannon straight-line energy discharge!
    this._toneDrop('sawtooth', 1480, 95, 0.42, 0.13);
    this._toneDrop('square', 920, 62, 0.38, 0.09);
    this._toneDrop('sine', 140, 32, 0.44, 0.12);
    this._noise(0.32, 0.12, 1650, 'bandpass');
  }

  flamestorm() {
    // Deep heavy Razorback Flamestorm Cannon inferno jet roar!
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (this._lastFlamestormAt && now - this._lastFlamestormAt < 0.075) return;
    this._lastFlamestormAt = now;
    this._noise(0.14, 0.095, 480 + Math.random() * 220, 'bandpass');
    this._toneDrop('sawtooth', 95 + Math.random() * 20, 46, 0.12, 0.045);
  }

  hullRam() {
    // Heavy armored Razorback dozer-blade ram crunch!
    if (!this._allowSfx('hullRam', 0.05)) return;
    this._toneDrop('sawtooth', 145, 34, 0.22, 0.12);
    this._noise(0.18, 0.12, 720, 'lowpass');
  }

  shotgun() {
    this._toneDrop('sawtooth', 165, 36, 0.19, 0.11);
    this._toneDrop('triangle', 110, 32, 0.16, 0.09);
    this._noise(0.18, 0.12, 950, 'lowpass');
    this._noise(0.08, 0.08, 2400, 'bandpass', 0.02);
  }

  sniper() {
    this._toneDrop('sawtooth', 980, 140, 0.18, 0.085);
    this._toneDrop('square', 620, 90, 0.16, 0.05);
    this._noise(0.14, 0.09, 2800, 'highpass');
  }

  flamer() {
    // Soft continuous roaring flame puff (throttled cleanly in audio clock)
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (this._lastFlamerAt && now - this._lastFlamerAt < 0.075) return;
    this._lastFlamerAt = now;
    this._noise(0.11, 0.065, 650 + Math.random() * 280, 'bandpass');
    this._toneDrop('sawtooth', 120 + Math.random() * 25, 65, 0.09, 0.025);
  }

  knifeSlash(isFollowup = false) {
    // Sharp 16-bit metallic mono-blade cleave *SHING!* (higher harmonic on 2nd dual cross-slash)
    this._noise(0.085, 0.08, isFollowup ? 4200 : 3400, 'highpass');
    this._toneDrop('triangle', isFollowup ? 1780 : 1480, isFollowup ? 410 : 320, 0.095, 0.065);
  }

  relicBladeSlash() {
    // Heavy Executioner Relic Blade sweeping greatsword cleave!
    this._noise(0.16, 0.105, 1950, 'bandpass');
    this._toneDrop('sawtooth', 640, 115, 0.19, 0.085);
    this._toneDrop('triangle', 1120, 210, 0.16, 0.06);
  }

  croziusSlash() {
    // Crackling golden Crozius Arcanum power-maul smash!
    this._noise(0.12, 0.095, 2500, 'bandpass');
    this._toneDrop('sawtooth', 880, 165, 0.14, 0.08);
    this._toneDrop('square', 1320, 310, 0.11, 0.05);
  }

  chaplainLitany() {
    // Heroic booming Litany of Hate battle chant chord!
    this._noise(0.15, 0.075, 1100, 'bandpass');
    [220, 329.63, 440, 554.37, 659.25].forEach((f, idx) => {
      this._synthVoice({ type: 'sawtooth', freq: f, duration: 0.22, gain: 0.06, cutoff: 2600, delay: idx * 0.055 });
    });
  }

  judiciarBlock() {
    // Crisp metallic Tempormortis parry *CLANG!* + stasis chime
    if (!this._allowSfx('judiciarBlock', 0.06)) return;
    this._toneDrop('triangle', 1960, 740, 0.16, 0.09);
    this._synthVoice({ type: 'square', freq: 1318.5, duration: 0.11, gain: 0.065, cutoff: 3400, delay: 0.015 });
    this._noise(0.08, 0.085, 3600, 'highpass');
  }

  weaponSwap() {
    this._synthVoice({ type: 'square', freq: 520, duration: 0.04, gain: 0.04, cutoff: 2600 });
    this._synthVoice({ type: 'square', freq: 740, duration: 0.045, gain: 0.04, cutoff: 2600, delay: 0.045 });
  }

  grenadeThrow() {
    this._toneDrop('triangle', 280, 520, 0.09, 0.055);
  }

  explosion() {
    if (!this._allowSfx('explosion', 0.06)) return;
    this._toneDrop('sawtooth', 120, 26, 0.36, 0.14);
    this._toneDrop('sine', 95, 24, 0.38, 0.13);
    this._noise(0.36, 0.14, 520, 'lowpass');
    this._noise(0.18, 0.09, 1400, 'bandpass', 0.03);
  }

  reload() {
    this._synthVoice({ type: 'square', freq: 440, duration: 0.05, gain: 0.05, cutoff: 1800, delay: 0 });
    this._synthVoice({ type: 'square', freq: 660, duration: 0.06, gain: 0.055, cutoff: 2200, delay: 0.085 });
  }

  dash() {
    this._toneDrop('triangle', 220, 620, 0.11, 0.055);
    this._noise(0.1, 0.065, 1300, 'highpass');
  }

  xenosHit() {
    if (!this._allowSfx('xenosHit', 0.035)) return;
    this._toneDrop('square', 360, 130, 0.055, 0.05);
  }

  xenosDie() {
    if (!this._allowSfx('xenosDie', 0.04)) return;
    this._toneDrop('sawtooth', 540, 88, 0.16, 0.07);
    this._noise(0.1, 0.06, 950, 'lowpass');
  }

  acidSpit() {
    this._toneDrop('triangle', 740, 260, 0.1, 0.06);
  }

  barbShot() {
    // Heavy slow Barblauncher bio-artillery thump!
    this._toneDrop('sawtooth', 190, 56, 0.22, 0.095);
    this._noise(0.14, 0.075, 420, 'lowpass');
  }

  carnifexCleave() {
    // Massive Scything Talon close-range wide cleave crunch!
    if (!this._allowSfx('carnifexCleave', 0.08)) return;
    this._toneDrop('sawtooth', 380, 62, 0.22, 0.11);
    this._noise(0.16, 0.1, 1450, 'bandpass');
  }

  venomCannon() {
    // Blistering Heavy Venom Cannon straight-line bio-beam hiss & blast!
    this._toneDrop('sawtooth', 1120, 88, 0.40, 0.12);
    this._toneDrop('triangle', 680, 120, 0.36, 0.09);
    this._noise(0.28, 0.11, 2100, 'bandpass');
  }

  devourerBurst() {
    // Rapid chattering Bio-Devourer 10-bullet wave spray!
    if (!this._allowSfx('devourerBurst', 0.06)) return;
    this._toneDrop('square', 620, 180, 0.09, 0.065);
    this._noise(0.07, 0.07, 1850, 'bandpass');
  }

  sporeBombLaunch() {
    // Wet organic bio-mortar launch for Tracking Spore Bombs!
    if (!this._allowSfx('sporeBombLaunch', 0.08)) return;
    this._toneDrop('triangle', 170, 340, 0.15, 0.08);
    this._noise(0.1, 0.06, 650, 'lowpass');
  }

  gaussFire() {
    // Crisp high-tech Necron Gauss Flayer energy beam zap!
    this._toneDrop('sawtooth', 1320, 310, 0.1, 0.055);
    this._synthVoice({ type: 'square', freq: 880, duration: 0.05, gain: 0.035, cutoff: 3200, delay: 0.015 });
  }

  gaussHeavy() {
    // Deep crackling Necron Overlord / Immortal Gauss Orb blast!
    this._toneDrop('sawtooth', 620, 110, 0.2, 0.085);
    this._synthVoice({ type: 'triangle', freq: 1180, duration: 0.11, gain: 0.05, cutoff: 2800 });
  }

  reanimate() {
    // Eerie rising living-metal Reanimation Protocols hum!
    [220, 329.63, 440, 659.25].forEach((f, idx) => {
      this._synthVoice({ type: 'triangle', freq: f, duration: 0.09, gain: 0.05, cutoff: 2400, delay: idx * 0.045 });
    });
  }

  chaosBolter() {
    if (!this._allowSfx('chaosBolter', 0.05)) return;
    // Heavy raspy Heretic Astartes Bolter bark!
    this._toneDrop('sawtooth', 180, 44, 0.11, 0.08);
    this._noise(0.075, 0.075, 1100, 'bandpass');
  }

  warpfire() {
    if (!this._allowSfx('warpfire', 0.07)) return;
    // Roaring Khorne Bloodthirster warpfire blast!
    this._toneDrop('sawtooth', 260, 48, 0.25, 0.1);
    this._noise(0.2, 0.085, 650, 'lowpass');
  }

  doomstalkerSwing() {
    if (!this._allowSfx('doomstalkerSwing', 0.1)) return;
    // Giant metallic Necron stilt-scythe sweep!
    this._toneDrop('sawtooth', 420, 68, 0.22, 0.11);
    this._noise(0.18, 0.1, 1400, 'bandpass');
  }

  teslaCannon() {
    if (!this._allowSfx('teslaCannon', 0.04)) return;
    // Snappy crackling rapid-fire Necron Tesla arc zap!
    this._toneDrop('square', 1180, 260, 0.075, 0.075);
    this._noise(0.055, 0.05, 3200, 'highpass');
  }

  doomsdayLaser() {
    if (!this._allowSfx('doomsdayLaser', 0.12)) return;
    // Booming wide-spread Necron Doomsday Blaster multi-beam discharge!
    this._toneDrop('sawtooth', 880, 72, 0.42, 0.13);
    this._toneDrop('square', 520, 54, 0.38, 0.09);
    this._noise(0.32, 0.12, 1800, 'bandpass');
  }

  infernalCannon() {
    if (!this._allowSfx('infernalCannon', 0.08)) return;
    // Heavy booming Chaos Infernal Cannon explosive artillery launch!
    this._toneDrop('sawtooth', 240, 42, 0.24, 0.13);
    this._noise(0.18, 0.11, 680, 'lowpass');
  }

  daemonDash() {
    if (!this._allowSfx('daemonDash', 0.12)) return;
    // Ferocious tearing warp-wing dash toward the Razorback!
    this._toneDrop('sawtooth', 160, 460, 0.18, 0.10);
    this._noise(0.22, 0.11, 1400, 'bandpass');
  }

  daemonSwordSlash() {
    if (!this._allowSfx('daemonSwordSlash', 0.08)) return;
    // Massive molten Hellforged Warp Greatsword cleave!
    this._toneDrop('sawtooth', 360, 56, 0.24, 0.13);
    this._noise(0.19, 0.12, 1100, 'bandpass');
  }

  daemonTailSlash() {
    if (!this._allowSfx('daemonTailSlash', 0.08)) return;
    // Wicked snapping Daemon tail whip slash!
    this._toneDrop('square', 640, 120, 0.15, 0.10);
    this._noise(0.13, 0.10, 2200, 'highpass');
  }

  leaperPounce() {
    if (!this._allowSfx('leaperPounce', 0.09)) return;
    // Predatory chittering Von Ryan's Leaper mantis ambush leap!
    this._toneDrop('sawtooth', 780, 240, 0.14, 0.085);
    this._noise(0.11, 0.08, 2400, 'highpass');
  }

  deathleaperDash() {
    if (!this._allowSfx('deathleaperDash', 0.1)) return;
    // Razor-fast shadowed Lictor apex predator burst out of invisibility!
    this._toneDrop('sawtooth', 940, 180, 0.2, 0.11);
    this._noise(0.18, 0.1, 2600, 'bandpass');
  }

  deathleaperSlash() {
    if (!this._allowSfx('deathleaperSlash', 0.08)) return;
    // Savage wide dual mantis-scythe cleave!
    this._toneDrop('sawtooth', 620, 82, 0.22, 0.12);
    this._noise(0.16, 0.11, 2100, 'highpass');
  }

  skorpekhSlash() {
    if (!this._allowSfx('skorpekhSlash', 0.08)) return;
    // Resonant emerald Necron Hyperphase blade slice!
    this._toneDrop('sawtooth', 760, 140, 0.16, 0.10);
    this._noise(0.12, 0.08, 2500, 'bandpass');
  }

  playerHit() {
    this._toneDrop('sawtooth', 160, 44, 0.2, 0.11);
    this._noise(0.14, 0.09, 550, 'lowpass');
  }

  pickup() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      this._synthVoice({ type: 'square', freq: f, duration: 0.065, gain: 0.05, cutoff: 2600, delay: idx * 0.045 });
    });
  }

  skullPickup() {
    [440, 554.37, 659.25, 880].forEach((f, idx) => {
      this._synthVoice({ type: 'triangle', freq: f, duration: 0.08, gain: 0.065, cutoff: 2400, delay: idx * 0.04 });
    });
  }

  gaussCorePickup() {
    [523.25, 698.46, 880, 1174.66].forEach((f, idx) => {
      this._synthVoice({ type: 'sawtooth', freq: f, duration: 0.075, gain: 0.05, cutoff: 2800, delay: idx * 0.038 });
    });
  }

  demonHornPickup() {
    [293.66, 369.99, 440, 587.33].forEach((f, idx) => {
      this._synthVoice({ type: 'sawtooth', freq: f, duration: 0.085, gain: 0.055, cutoff: 1900, delay: idx * 0.04 });
    });
  }

  waveStart() {
    [220, 261.63, 329.63, 440].forEach((f, idx) => {
      this._synthVoice({ type: 'sawtooth', freq: f, duration: 0.12, gain: 0.055, cutoff: 1600, delay: idx * 0.07 });
    });
  }

  summonReivers() {
    // 16-bit grav-chute drop-in whoosh + tactical Imperium vox chime
    this._noise(0.16, 0.08, 1200, 'highpass');
    [329.63, 440, 659.25].forEach((f, idx) => {
      this._synthVoice({ type: 'sawtooth', freq: f, duration: 0.13, gain: 0.06, cutoff: 2000, delay: idx * 0.065 });
    });
  }

  promotion() {
    // Heroic 16-bit Lieutenant promotion fanfare!
    [293.66, 369.99, 440, 587.33, 739.99].forEach((f, idx) => {
      this._synthVoice({ type: 'square', freq: f, duration: 0.16, gain: 0.06, cutoff: 2600, delay: idx * 0.085 });
    });
  }

  victory() {
    // Triumphant Imperium fanfare when Wave 5 Tyranids are purged!
    const notes = [261.63, 329.63, 392.0, 523.25, 392.0, 523.25, 659.25];
    notes.forEach((f, idx) => {
      this._synthVoice({
        type: idx === notes.length - 1 ? 'sawtooth' : 'square',
        freq: f,
        duration: idx === notes.length - 1 ? 0.42 : 0.14,
        gain: 0.065,
        cutoff: 2800,
        delay: idx * 0.11,
      });
    });
  }
}
