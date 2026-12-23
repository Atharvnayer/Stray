// Unified keyboard + mouse + touch input.
import * as THREE from 'three';

export class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.keys = new Set();
    this.pointerLocked = false;
    this.dragging = false;
    this.lookDelta = new THREE.Vector2();
    this.zoomDelta = 0;
    this.pointerPos = new THREE.Vector2();
    this.justPressed = new Set();

    // touch
    this.touchMove = { x: 0, y: 0, active: false, id: null, startX: 0, startY: 0 };
    this.touchLook = { active: false, id: null, lastX: 0, lastY: 0 };
    this.touchFreeLook = { active: false, id: null, lastX: 0, lastY: 0 };
    this.cameraSensitivity = 0.0032;
    try {
      const savedSensitivity = Number(localStorage.getItem('neon-whispers-sensitivity'));
      if (savedSensitivity > 0) this.cameraSensitivity = savedSensitivity;
    } catch { /* storage is optional */ }
    this.cameraSensitivity = THREE.MathUtils.clamp(this.cameraSensitivity, 0.001, 0.008);
    this.brightness = 100;
    try {
      const savedBrightness = Number(localStorage.getItem('neon-whispers-brightness'));
      if (savedBrightness >= 50 && savedBrightness <= 200) this.brightness = savedBrightness;
    } catch { /* storage is optional */ }
    this.touchJump = false;
    this.touchRun = false;
    this.touchMeow = false;

    this.enabled = false;

    window.addEventListener('keydown', (e) => this.onKeyDown(e));
    window.addEventListener('keyup', (e) => this.onKeyUp(e));
    window.addEventListener('blur', () => {
      this.keys.clear();
      this.dragging = false;
      this.touchMove.active = false;
      this.touchMove.x = this.touchMove.y = 0;
      this.touchLook.active = false;
      this.touchFreeLook.active = false;
      document.getElementById('touch-free-look')?.classList.remove('is-down');
    });

    canvas.addEventListener('pointerdown', (e) => this.onPointerDown(e));
    window.addEventListener('pointermove', (e) => this.onPointerMove(e));
    window.addEventListener('pointerup', (e) => this.onPointerUp(e));
    canvas.addEventListener('wheel', (e) => { this.zoomDelta += e.deltaY * 0.002; e.preventDefault(); }, { passive: false });
    document.addEventListener('pointerlockchange', () => {
      this.pointerLocked = document.pointerLockElement === this.canvas;
      document.body.classList.toggle('pointer-locked', this.pointerLocked);
    });

    // prevent context menu on long-press
    window.addEventListener('contextmenu', (e) => { if (e.target === this.canvas) e.preventDefault(); });

    this._setupTouch();
  }

  onKeyDown(e) {
    if (!this.enabled) return;
    const tag = (e.target?.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || e.target?.isContentEditable) return;
    const code = e.code;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) e.preventDefault();
    if (!this.keys.has(code)) this.justPressed.add(code);
    this.keys.add(code);
  }
  onKeyUp(e) { this.keys.delete(e.code); }

  onPointerDown(e) {
    if (!this.enabled) return;
    if (e.pointerType === 'touch') return; // handled separately
    if (e.button !== 0) return;
    // If not locked, try to lock on click (unless user is interacting with UI)
    if (e.target.closest('button, a, .help-panel, .joy-zone, .touch-btn')) return;
    this.dragging = true;
    this.pointerPos.set(e.clientX, e.clientY);
    this.canvas.classList.add('dragging');
    // attempt pointer lock for nicer look-around on desktop
    if (!this.pointerLocked && window.matchMedia('(pointer: fine)').matches) {
      this.canvas.requestPointerLock?.();
    }
  }
  onPointerMove(e) {
    if (e.pointerType === 'touch') return;
    if (this.pointerLocked) {
      this.lookDelta.x += e.movementX || 0;
      this.lookDelta.y += e.movementY || 0;
      return;
    }
    if (!this.dragging) return;
    const dx = e.clientX - this.pointerPos.x;
    const dy = e.clientY - this.pointerPos.y;
    this.pointerPos.set(e.clientX, e.clientY);
    this.lookDelta.x += dx;
    this.lookDelta.y += dy;
  }
  onPointerUp(e) {
    if (e.pointerType === 'touch') return;
    this.dragging = false;
    this.canvas.classList.remove('dragging');
  }

  _setupTouch() {
    const joy = document.getElementById('joy-zone');
    const knob = document.getElementById('joy-knob');
    const jumpBtn = document.getElementById('touch-jump');
    const runBtn = document.getElementById('touch-run');
    const meowBtn = document.getElementById('touch-meow');
    const sensitivityControl = document.getElementById('camera-sensitivity');
    const brightnessControl = document.getElementById('brightness');
    const brightnessValue = document.getElementById('brightness-value');
    if (brightnessControl) {
      brightnessControl.value = String(this.brightness);
      if (brightnessValue) brightnessValue.value = `${this.brightness}%`;
      brightnessControl.addEventListener('input', () => {
        this.brightness = THREE.MathUtils.clamp(Number(brightnessControl.value), 50, 200);
        if (brightnessValue) brightnessValue.value = `${this.brightness}%`;
        try { localStorage.setItem('neon-whispers-brightness', String(this.brightness)); } catch { /* storage is optional */ }
      });
    }
    if (sensitivityControl) {
      sensitivityControl.value = String(this.cameraSensitivity);
      sensitivityControl.addEventListener('input', () => {
        this.cameraSensitivity = Number(sensitivityControl.value);
        try { localStorage.setItem('neon-whispers-sensitivity', String(this.cameraSensitivity)); } catch { /* storage is optional */ }
      });
    }
    if (!joy) return;

    const setKnob = (dx, dy) => { knob.style.transform = `translate(${dx}px, ${dy}px)`; };
    const joyRadius = 44;

    joy.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.touchMove.active = true;
      this.touchMove.id = e.pointerId;
      const rect = joy.getBoundingClientRect();
      this.touchMove.startX = rect.left + rect.width / 2;
      this.touchMove.startY = rect.top + rect.height / 2;
      joy.setPointerCapture(e.pointerId);
      this._updateJoy(e.clientX, e.clientY, joyRadius, setKnob);
    });
    joy.addEventListener('pointermove', (e) => {
      if (!this.touchMove.active || e.pointerId !== this.touchMove.id) return;
      this._updateJoy(e.clientX, e.clientY, joyRadius, setKnob);
    });
    const endJoy = (e) => {
      if (e.pointerId !== this.touchMove.id) return;
      this.touchMove.active = false; this.touchMove.id = null;
      this.touchMove.x = 0; this.touchMove.y = 0;
      setKnob(0, 0);
    };
    joy.addEventListener('pointerup', endJoy);
    joy.addEventListener('pointercancel', endJoy);
    joy.addEventListener('lostpointercapture', endJoy);

    // COD-style dedicated hold-and-drag free-look button on the right.
    const freeLookBtn = document.getElementById('touch-free-look');
    if (freeLookBtn) {
      freeLookBtn.addEventListener('pointerdown', (e) => {
        if (!this.enabled || e.pointerType !== 'touch') return;
        e.preventDefault();
        this.touchFreeLook.active = true;
        this.touchFreeLook.id = e.pointerId;
        this.touchFreeLook.lastX = e.clientX;
        this.touchFreeLook.lastY = e.clientY;
        freeLookBtn.classList.add('is-down');
        freeLookBtn.setPointerCapture(e.pointerId);
      });
      const endFreeLook = (e) => {
        if (e.pointerId !== this.touchFreeLook.id) return;
        this.touchFreeLook.active = false;
        this.touchFreeLook.id = null;
        freeLookBtn.classList.remove('is-down');
      };
      freeLookBtn.addEventListener('pointerup', endFreeLook);
      freeLookBtn.addEventListener('pointercancel', endFreeLook);
      freeLookBtn.addEventListener('lostpointercapture', endFreeLook);
    }

    // Normal right-side canvas drag remains available for standard camera control.
    this.canvas.addEventListener('pointerdown', (e) => {
      if (!this.enabled || e.pointerType !== 'touch') return;
      if (e.target.closest('.joy-zone, .touch-btn, button, .help-panel')) return;
      if (e.clientX < window.innerWidth * 0.5) return;
      this.touchLook.active = true;
      this.touchLook.id = e.pointerId;
      this.touchLook.lastX = e.clientX;
      this.touchLook.lastY = e.clientY;
      this.canvas.setPointerCapture?.(e.pointerId);
    });

    window.addEventListener('pointermove', (e) => {
      if (this.touchFreeLook.active && e.pointerId === this.touchFreeLook.id) {
        this.lookDelta.x += e.clientX - this.touchFreeLook.lastX;
        this.lookDelta.y += e.clientY - this.touchFreeLook.lastY;
        this.touchFreeLook.lastX = e.clientX;
        this.touchFreeLook.lastY = e.clientY;
        return;
      }
      if (!this.touchLook.active || e.pointerId !== this.touchLook.id) return;
      this.lookDelta.x += e.clientX - this.touchLook.lastX;
      this.lookDelta.y += e.clientY - this.touchLook.lastY;
      this.touchLook.lastX = e.clientX;
      this.touchLook.lastY = e.clientY;
    }, { passive: true });
    const endLook = (e) => {
      if (e.pointerId !== this.touchLook.id) return;
      this.touchLook.active = false;
      this.touchLook.id = null;
    };
    window.addEventListener('pointerup', endLook);
    window.addEventListener('pointercancel', endLook);

    const bindHold = (el, prop) => {
      if (!el) return;
      const down = (e) => { e.preventDefault(); this[prop] = true; el.classList.add('is-down'); el.setPointerCapture?.(e.pointerId); };
      const up = (e) => { e.preventDefault(); this[prop] = false; el.classList.remove('is-down'); if (prop === 'touchJump') this.justPressed.add('Space'); };
      el.addEventListener('pointerdown', down);
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
      el.addEventListener('pointerleave', (e) => { if (e.pressure === 0) { this[prop] = false; el.classList.remove('is-down'); } });
    };
    bindHold(jumpBtn, 'touchJump');
    bindHold(runBtn, 'touchRun');

    // meow is a tap
    if (meowBtn) {
      meowBtn.addEventListener('pointerdown', (e) => { e.preventDefault(); this.touchMeow = true; this.justPressed.add('KeyE'); meowBtn.classList.add('is-down'); });
      const up = () => { this.touchMeow = false; meowBtn.classList.remove('is-down'); };
      meowBtn.addEventListener('pointerup', up); meowBtn.addEventListener('pointercancel', up);
    }
  }

  _updateJoy(cx, cy, radius, setKnob) {
    let dx = cx - this.touchMove.startX;
    let dy = cy - this.touchMove.startY;
    const len = Math.hypot(dx, dy) || 1;
    const clamped = Math.min(len, radius);
    dx = (dx / len) * clamped;
    dy = (dy / len) * clamped;
    setKnob(dx, dy);
    const dead = 8;
    this.touchMove.x = Math.abs(dx) < dead ? 0 : dx / radius;
    this.touchMove.y = Math.abs(dy) < dead ? 0 : dy / radius;
  }

  consumeLookDelta() {
    const d = this.lookDelta.clone();
    this.lookDelta.set(0, 0);
    return d;
  }
  consumeZoomDelta() {
    const z = this.zoomDelta;
    this.zoomDelta = 0;
    return z;
  }

  wasPressed(code) {
    const had = this.justPressed.has(code);
    if (had) this.justPressed.delete(code);
    return had;
  }

  moveAxis() {
    // returns {x: strafe right, y: forward} in [-1,1]
    let x = 0, y = 0;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) x -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) x += 1;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) y += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) y -= 1;
    // touch overrides/adds
    if (this.touchMove.active || Math.abs(this.touchMove.x) > 0.01 || Math.abs(this.touchMove.y) > 0.01) {
      x += this.touchMove.x;
      y += -this.touchMove.y;
    }
    const len = Math.hypot(x, y);
    if (len > 1) { x /= len; y /= len; }
    return { x, y };
  }

  get running() {
    return this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') || this.touchRun;
  }
  get jumpHeld() {
    return this.keys.has('Space') || this.touchJump;
  }

  endFrame() {
    this.justPressed.clear();
  }
}
