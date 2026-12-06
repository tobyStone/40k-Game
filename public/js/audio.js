// Authentic 8-bit NES-style pulse/triangle SFX + procedural chiptune battle loop
export class RetroAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.bgmEnabled = true;
    this.bgmPlaying = false;
    this.bgmTimer = null;
    this.bgmStep = 0;
    this.noiseBuffer = null;
  }

  unlock() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.noiseBuffer = this._createNoiseBuffer();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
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
    // 144 BPM sixteenth/eighth-note grimdark 8-bit chiptune loop (E minor Phrygian)
    const bassLine = [
      82.41, 82.41, 98.0, 82.41, 110.0, 82.41, 98.0, 87.31,
      82.41, 82.41, 123.47, 110.0, 98.0, 87.31, 82.41, 73.42,
    ];
    const leadLine = [
      329.63, 0, 349.23, 329.63, 0, 293.66, 329.63, 0,
      392.0, 0, 349.23, 329.63, 293.66, 0, 246.94, 0,
    ];

    const stepMs = 175;
    this.bgmTimer = setInterval(() => {
      if (this.muted || !this.bgmEnabled || !this.bgmPlaying || !this.ctx) return;
      if (this.ctx.state !== 'running') return;

      const idx = this.bgmStep % bassLine.length;
      const bass = bassLine[idx];
      const lead = leadLine[idx];

      // NES Triangle bass pulse
      if (bass > 0) {
        this._steppedTone('triangle', [bass], 0.14, 0.055);
      }
      // NES Square lead arpeggio (plays every second bar for tension)
      if (lead > 0 && Math.floor(this.bgmStep / 16) % 2 === 1) {
        this._steppedTone('square', [lead], 0.11, 0.022);
      }
      // Crisp 8-bit hi-hat tick on offbeats
      if (idx % 2 === 1) {
        this._noise(0.025, 0.018, 4200, 'highpass');
      }

      this.bgmStep += 1;
    }, stepMs);
  }

  _stopBgmClock() {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  _createNoiseBuffer() {
    // Low-rate stepped LFSR-like retro 8-bit noise buffer
    const length = Math.floor(this.ctx.sampleRate * 0.25);
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let held = 0;
    for (let i = 0; i < length; i++) {
      if (i % 6 === 0) held = Math.random() > 0.5 ? 1 : -1;
      data[i] = held;
    }
    return buffer;
  }

  _steppedTone(type, freqs, stepDuration, gain = 0.065, startDelay = 0) {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime + startDelay;
    const osc = this.ctx.createOscillator();
    const amp = this.ctx.createGain();
    osc.type = type;

    freqs.forEach((f, i) => {
      osc.frequency.setValueAtTime(f, now + i * stepDuration);
    });

    const totalDur = freqs.length * stepDuration;
    amp.gain.setValueAtTime(gain, now);
    amp.gain.setValueAtTime(gain * 0.6, now + totalDur * 0.7);
    amp.gain.exponentialRampToValueAtTime(0.001, now + totalDur);

    osc.connect(amp).connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + totalDur + 0.01);
  }

  _noise(duration, gain = 0.07, filterFreq = 1600, filterType = 'bandpass', delay = 0) {
    if (this.muted || !this.ctx || !this.noiseBuffer) return;
    const now = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(filterFreq, now);

    const amp = this.ctx.createGain();
    amp.gain.setValueAtTime(gain, now);
    amp.gain.exponentialRampToValueAtTime(0.001, now + duration);

    src.connect(filter).connect(amp).connect(this.ctx.destination);
    src.start(now);
    src.stop(now + duration);
  }

  bolter() {
    this._steppedTone('square', [260, 175, 95, 58], 0.018, 0.07);
    this._noise(0.055, 0.07, 1900, 'bandpass');
  }

  reload() {
    this._steppedTone('square', [440, 330], 0.035, 0.05, 0);
    this._steppedTone('square', [523, 784], 0.035, 0.055, 0.09);
  }

  dash() {
    this._steppedTone('square', [240, 360, 520, 680], 0.022, 0.045);
    this._noise(0.08, 0.05, 1100, 'highpass');
  }

  xenosHit() {
    this._steppedTone('square', [390, 240, 160], 0.016, 0.05);
  }

  xenosDie() {
    this._steppedTone('square', [580, 420, 290, 180, 95], 0.025, 0.065);
    this._noise(0.09, 0.06, 900, 'lowpass');
  }

  acidSpit() {
    this._steppedTone('triangle', [720, 510, 340], 0.028, 0.06);
  }

  playerHit() {
    this._steppedTone('square', [160, 110, 82, 55], 0.04, 0.09);
    this._noise(0.12, 0.08, 600, 'lowpass');
  }

  pickup() {
    this._steppedTone('square', [523, 659, 784, 1046], 0.038, 0.055);
  }

  waveStart() {
    this._steppedTone('square', [220, 261, 329, 440], 0.055, 0.06);
  }
}
