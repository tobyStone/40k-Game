export class RetroAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.noiseBuffer = null;
  }

  unlock() {
    if (this.muted) return;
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

  setMuted(muted) {
    this.muted = Boolean(muted);
  }

  toggleMute() {
    this.muted = !this.muted;
    if (!this.muted) this.unlock();
    return this.muted;
  }

  _createNoiseBuffer() {
    const length = Math.floor(this.ctx.sampleRate * 0.25);
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  _tone({ type = 'square', freqStart, freqEnd, duration, gain = 0.08, delay = 0 }) {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const amp = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }
    amp.gain.setValueAtTime(gain, now);
    amp.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(amp).connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  _noise({ duration, gain = 0.08, filterFreq = 1200, filterType = 'bandpass', delay = 0 }) {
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
    this._tone({ type: 'sawtooth', freqStart: 190, freqEnd: 52, duration: 0.09, gain: 0.09 });
    this._noise({ duration: 0.06, gain: 0.08, filterFreq: 1600, filterType: 'bandpass' });
  }

  reload() {
    this._tone({ type: 'square', freqStart: 520, freqEnd: 380, duration: 0.05, gain: 0.05, delay: 0 });
    this._tone({ type: 'square', freqStart: 420, freqEnd: 680, duration: 0.06, gain: 0.06, delay: 0.09 });
  }

  dash() {
    this._noise({ duration: 0.12, gain: 0.07, filterFreq: 700, filterType: 'highpass' });
    this._tone({ type: 'triangle', freqStart: 220, freqEnd: 460, duration: 0.1, gain: 0.05 });
  }

  xenosHit() {
    this._tone({ type: 'square', freqStart: 310, freqEnd: 140, duration: 0.05, gain: 0.05 });
  }

  xenosDie() {
    this._tone({ type: 'sawtooth', freqStart: 460, freqEnd: 95, duration: 0.14, gain: 0.07 });
    this._noise({ duration: 0.09, gain: 0.05, filterFreq: 900, filterType: 'lowpass' });
  }

  acidSpit() {
    this._tone({ type: 'triangle', freqStart: 620, freqEnd: 240, duration: 0.1, gain: 0.05 });
  }

  playerHit() {
    this._tone({ type: 'sawtooth', freqStart: 130, freqEnd: 48, duration: 0.18, gain: 0.11 });
    this._noise({ duration: 0.12, gain: 0.08, filterFreq: 500, filterType: 'lowpass' });
  }

  pickup() {
    this._tone({ type: 'square', freqStart: 523, freqEnd: 523, duration: 0.06, gain: 0.06, delay: 0 });
    this._tone({ type: 'square', freqStart: 784, freqEnd: 784, duration: 0.09, gain: 0.06, delay: 0.06 });
  }

  waveStart() {
    this._tone({ type: 'sawtooth', freqStart: 220, freqEnd: 220, duration: 0.11, gain: 0.06, delay: 0 });
    this._tone({ type: 'sawtooth', freqStart: 294, freqEnd: 294, duration: 0.18, gain: 0.06, delay: 0.14 });
  }
}
