// Procedural ambient audio using WebAudio. No external files.
export class AmbientAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.enabled = true;
    this.started = false;
    this.rainGain = null;
    this.musicGain = null;
    this.cityGain = null;
    this._rainNodes = [];
    this._musicNodes = [];
    this._cityNodes = [];
    this._meowCooldown = 0;
  }

  async init() {
    if (this.started) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    this.ctx = new Ctx();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.72;
    this.master.connect(this.ctx.destination);

    this.cityGain = this.ctx.createGain();
    this.cityGain.gain.value = 0.55;
    this.cityGain.connect(this.master);

    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0.0;
    this.rainGain.connect(this.master);

    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = 0.22;
    this.musicGain.connect(this.master);

    this._buildCityHum();
    this._buildRain();
    this._buildMusic();
    this.started = true;
    if (this.ctx.state === 'suspended') await this.ctx.resume();
  }

  async ensureRunning() {
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') {
      try { await this.ctx.resume(); } catch { /* ignore */ }
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.master) {
      const t = this.ctx.currentTime;
      this.master.gain.setTargetAtTime(this.enabled ? 0.72 : 0.0001, t, 0.08);
    }
    return this.enabled;
  }

  setRain(amount) {
    if (!this.rainGain || !this.ctx) return;
    const v = Math.max(0, Math.min(1, amount));
    this.rainGain.gain.setTargetAtTime(v * 0.55, this.ctx.currentTime, 0.6);
  }

  _buildCityHum() {
    const ctx = this.ctx;
    // Low urban hum (filtered noise)
    const noise = this._makeNoiseBuffer(4);
    const src = ctx.createBufferSource();
    src.buffer = noise; src.loop = true;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 220; lp.Q.value = 0.4;
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 35;
    const g = ctx.createGain(); g.gain.value = 0.16;
    src.connect(hp).connect(lp).connect(g).connect(this.cityGain);
    src.start();
    this._cityNodes.push(src);

    // Distant traffic whoosh (slowly modulated bandpass noise)
    const src2 = ctx.createBufferSource(); src2.buffer = noise; src2.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 480; bp.Q.value = 0.8;
    const g2 = ctx.createGain(); g2.gain.value = 0.035;
    const lfo = ctx.createOscillator(); lfo.type = 'sine'; lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain(); lfoGain.gain.value = 180;
    lfo.connect(lfoGain).connect(bp.frequency);
    src2.connect(bp).connect(g2).connect(this.cityGain);
    src2.start(); lfo.start();
    this._cityNodes.push(src2, lfo);

    // Electric hum
    const hum = ctx.createOscillator(); hum.type = 'sine'; hum.frequency.value = 60;
    const hum2 = ctx.createOscillator(); hum2.type = 'sine'; hum2.frequency.value = 120;
    const hg = ctx.createGain(); hg.gain.value = 0.012;
    const hg2 = ctx.createGain(); hg2.gain.value = 0.006;
    hum.connect(hg).connect(this.cityGain);
    hum2.connect(hg2).connect(this.cityGain);
    hum.start(); hum2.start();
    this._cityNodes.push(hum, hum2);
  }

  _buildRain() {
    const ctx = this.ctx;
    const noise = this._makeNoiseBuffer(4);
    const src = ctx.createBufferSource();
    src.buffer = noise; src.loop = true;
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 900;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 7000;
    const g = ctx.createGain(); g.gain.value = 0.45;
    src.connect(hp).connect(lp).connect(g).connect(this.rainGain);
    src.start();
    this._rainNodes.push(src);

    // softer patter layer
    const src2 = ctx.createBufferSource(); src2.buffer = noise; src2.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2400; bp.Q.value = 0.5;
    const g2 = ctx.createGain(); g2.gain.value = 0.18;
    src2.connect(bp).connect(g2).connect(this.rainGain);
    src2.start();
    this._rainNodes.push(src2);
  }

  _buildMusic() {
    const ctx = this.ctx;
    // Gentle ambient pad: a few detuned oscillators through slow filter
    const notes = [130.81, 196.00, 261.63, 329.63]; // C3 G3 C4 E4
    notes.forEach((freq, i) => {
      const o = ctx.createOscillator();
      o.type = i % 2 === 0 ? 'sine' : 'triangle';
      o.frequency.value = freq * (1 + (i - 1.5) * 0.002);
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 900;
      filter.Q.value = 0.2;
      const g = ctx.createGain();
      g.gain.value = 0.035 / (i + 1);
      // slow tremolo
      const lfo = ctx.createOscillator(); lfo.type = 'sine'; lfo.frequency.value = 0.05 + i * 0.013;
      const lg = ctx.createGain(); lg.gain.value = 0.25;
      const base = ctx.createGain(); base.gain.value = 0.8;
      lfo.connect(lg).connect(base.gain);
      o.connect(filter).connect(g).connect(base).connect(this.musicGain);
      o.start(); lfo.start();
      this._musicNodes.push(o, lfo);
    });

    // occasional soft bell tones
    this._scheduleBell();
  }

  _scheduleBell() {
    if (!this.ctx) return;
    const delay = 6000 + Math.random() * 10000;
    setTimeout(() => {
      if (this.ctx && this.enabled) this._playBell();
      this._scheduleBell();
    }, delay);
  }

  _playBell() {
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const freqs = [523.25, 659.25, 783.99, 1046.5, 392.0];
    const freq = freqs[Math.floor(Math.random() * freqs.length)];
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(freq, t);
    const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.setValueAtTime(freq * 2.01, t);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.04, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.8);
    const g2 = ctx.createGain(); g2.gain.value = 0.25;
    o.connect(g); o2.connect(g2).connect(g);
    g.connect(this.musicGain);
    o.start(t); o2.start(t);
    o.stop(t + 3.0); o2.stop(t + 3.0);
  }

  playMeow() {
    if (!this.ctx || !this.enabled) return;
    const now = performance.now();
    if (now - this._meowCooldown < 900) return;
    this._meowCooldown = now;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.setValueAtTime(520, t);
    o.frequency.exponentialRampToValueAtTime(780, t + 0.08);
    o.frequency.exponentialRampToValueAtTime(420, t + 0.32);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.12, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.38);
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1200; f.Q.value = 1.2;
    o.connect(f).connect(g).connect(this.master);
    o.start(t); o.stop(t + 0.4);
  }

  playStep(soft = false) {
    if (!this.ctx || !this.enabled) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const noise = this._makeNoiseBuffer(0.2);
    const src = ctx.createBufferSource(); src.buffer = noise;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = soft ? 700 : 1200; bp.Q.value = 0.8;
    const g = ctx.createGain();
    g.gain.setValueAtTime(soft ? 0.018 : 0.032, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
    src.connect(bp).connect(g).connect(this.master);
    src.start(t); src.stop(t + 0.07);
  }

  _makeNoiseBuffer(seconds) {
    const ctx = this.ctx;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }
}
