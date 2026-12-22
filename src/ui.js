// UI wiring: title screen, HUD, toasts, zone banners, help/photo toggles.
export class UI {
  constructor() {
    this.els = {
      loading: document.getElementById('loading'),
      loadingFill: document.getElementById('loading-fill'),
      loadingSub: document.getElementById('loading-sub'),
      title: document.getElementById('title-screen'),
      startBtn: document.getElementById('start-btn'),
      hud: document.getElementById('hud'),
      zone: document.getElementById('hud-zone'),
      zoneBanner: document.getElementById('zone-banner'),
      zoneBannerTitle: document.getElementById('zone-banner-title'),
      zoneBannerSub: document.getElementById('zone-banner-sub'),
      toast: document.getElementById('toast'),
      timeChip: document.getElementById('time-text'),
      timeGlyph: document.getElementById('time-glyph'),
      weatherChip: document.getElementById('weather-chip'),
      weatherText: document.getElementById('weather-text'),
      weatherGlyph: document.getElementById('weather-glyph'),
      soundBtn: document.getElementById('sound-btn'),
      helpBtn: document.getElementById('help-btn'),
      helpPanel: document.getElementById('help-panel'),
      helpClose: document.getElementById('help-close'),
      photoBtn: document.getElementById('photo-btn'),
      whisperCount: document.getElementById('whisper-count'),
      whisperLatest: document.getElementById('whisper-latest'),
    };

    this.toastTimer = null;
    this.zoneTimer = null;
    this.lastZone = '';
    this.seenZones = new Set();
    this.totalZones = 9;
    this._onStart = null;
    this._onToggleSound = null;
    this._onTogglePhoto = null;
    this._photo = false;

    this.els.startBtn.addEventListener('click', (e) => {
      e.preventDefault();
      this._onStart?.();
    });
    this.els.soundBtn.addEventListener('click', () => this._onToggleSound?.());
    this.els.helpBtn.addEventListener('click', () => this.toggleHelp());
    this.els.helpClose.addEventListener('click', () => this.hideHelp());
    this.els.photoBtn.addEventListener('click', () => this._onTogglePhoto?.());

    window.addEventListener('keydown', (e) => {
      if (e.code === 'Escape') this.hideHelp();
      if (e.code === 'Slash' && e.shiftKey) { e.preventDefault(); this.toggleHelp(); }
    });
  }

  onStart(fn) { this._onStart = fn; }
  onToggleSound(fn) { this._onToggleSound = fn; }
  onTogglePhoto(fn) { this._onTogglePhoto = fn; }

  setLoading(progress, label) {
    this.els.loadingFill.style.width = Math.round(progress * 100) + '%';
    if (label) this.els.loadingSub.textContent = label;
  }

  hideLoading() {
    this.els.loading.classList.add('is-done');
  }

  enterGame() {
    this.els.title.classList.add('is-leaving');
    this.els.title.setAttribute('aria-hidden', 'true');
    this.els.hud.classList.remove('is-hidden');
    // keep title in DOM for a moment for fade
    setTimeout(() => { this.els.title.style.display = 'none'; }, 900);
  }

  showHelp() { this.els.helpPanel.classList.remove('is-hidden'); }
  hideHelp() { this.els.helpPanel.classList.add('is-hidden'); }
  toggleHelp() {
    if (this.els.helpPanel.classList.contains('is-hidden')) this.showHelp(); else this.hideHelp();
  }
  isHelpOpen() { return !this.els.helpPanel.classList.contains('is-hidden'); }

  setSound(on) {
    this.els.soundBtn.classList.toggle('is-off', !on);
    this.els.soundBtn.textContent = on ? '♪' : '×';
    this.els.soundBtn.title = on ? 'Sound on (M)' : 'Sound off (M)';
  }

  setPhoto(on) {
    this._photo = on;
    document.body.classList.toggle('photo-mode', on);
    this.els.photoBtn.title = on ? 'Exit photo mode (P)' : 'Photo mode (P)';
  }
  isPhoto() { return this._photo; }

  toggleHud() {
    if (this._photo) { this.setPhoto(false); this._onTogglePhoto?.(false); return; }
    document.body.classList.toggle('hud-off');
  }

  setTime(label, glyph) {
    this.els.timeChip.textContent = label;
    this.els.timeGlyph.textContent = glyph;
  }

  setWeather(raining) {
    this.els.weatherChip.classList.toggle('is-rain', raining);
    this.els.weatherText.textContent = raining ? 'Soft rain' : 'Clear skies';
    this.els.weatherGlyph.textContent = raining ? '☂' : '☁';
  }

  announceZone(zone) {
    if (!zone || zone.id === this.lastZone) return;
    this.lastZone = zone.id;
    this.els.zone.textContent = zone.name;
    this.els.zoneBannerTitle.textContent = zone.name;
    this.els.zoneBannerSub.textContent = zone.subtitle || '';
    this.els.zoneBanner.classList.add('is-showing');
    clearTimeout(this.zoneTimer);
    this.zoneTimer = setTimeout(() => this.els.zoneBanner.classList.remove('is-showing'), 4200);

    if (!this.seenZones.has(zone.id)) {
      this.seenZones.add(zone.id);
      this.els.whisperCount.textContent = `${this.seenZones.size} / ${this.totalZones} quiet places found`;
      this.els.whisperLatest.textContent = zone.name;
      this.toast(zone.discovery || `You found ${zone.name}.`);
      this.saveSeen();
    }
  }

  toast(msg, ms = 2600) {
    this.els.toast.textContent = msg;
    this.els.toast.classList.add('is-showing');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.els.toast.classList.remove('is-showing'), ms);
  }

  loadSeen() {
    try {
      const raw = localStorage.getItem('neon-whispers-seen');
      if (raw) JSON.parse(raw).forEach((id) => this.seenZones.add(id));
    } catch { /* ignore */ }
    this.els.whisperCount.textContent = `${this.seenZones.size} / ${this.totalZones} quiet places found`;
  }
  saveSeen() {
    try { localStorage.setItem('neon-whispers-seen', JSON.stringify([...this.seenZones])); } catch { /* ignore */ }
  }
}
