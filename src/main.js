import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { FXAAShader } from 'three/examples/jsm/shaders/FXAAShader.js';

import { CONFIG } from './config.js';
import { buildWorld } from './world.js';
import { createAtmosphere } from './atmosphere.js';
import { createPlayer } from './player.js';
import { Input } from './input.js';
import { AmbientAudio } from './audio.js';
import { UI } from './ui.js';

const canvas = document.getElementById('scene');
const ui = new UI();
const input = new Input(canvas);
const audio = new AmbientAudio();

ui.loadSeen();
ui.setLoading(0.05, 'Warming the streetlights…');

// ---------- Renderer ----------
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: false,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.16;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.setClearColor(0x0b1622, 1);

const scene = new THREE.Scene();

// ---------- Camera ----------
const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 260);
camera.position.set(-18, 8, 18);

const cam = {
  yaw: CONFIG.camera.defaultYaw,
  pitch: CONFIG.camera.defaultPitch,
  dist: CONFIG.camera.defaultDist,
  targetYaw: CONFIG.camera.defaultYaw,
  targetPitch: CONFIG.camera.defaultPitch,
  targetDist: CONFIG.camera.defaultDist,
  focus: new THREE.Vector3(0, 1.5, 0),
  targetFocus: new THREE.Vector3(0, 1.5, 0),
  shake: 0,
  mode: 'third',
  modeBlend: 0,
};

// ---------- Postprocessing ----------
const composer = new EffectComposer(renderer);
const renderPass = new RenderPass(scene, camera);
composer.addPass(renderPass);

const bloom = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.42,  // strength
  0.72,  // radius
  0.78   // threshold
);
composer.addPass(bloom);

const gradePass = new ShaderPass({
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uVignette: { value: 0.34 },
    uWarmth: { value: 0.08 },
    uSaturation: { value: 1.08 },
    uContrast: { value: 1.04 },
    uBrightness: { value: 1.0 },
    uLift: { value: 0.0 },
    uRain: { value: 0 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uVignette;
    uniform float uWarmth;
    uniform float uSaturation;
    uniform float uContrast;
    uniform float uBrightness;
    uniform float uLift;
    uniform float uRain;
    varying vec2 vUv;

    vec3 applyContrast(vec3 c, float k) {
      return (c - 0.5) * k + 0.5;
    }
    vec3 applySaturation(vec3 c, float s) {
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      return mix(vec3(l), c, s);
    }

    void main() {
      vec2 uv = vUv;
      vec3 col = texture2D(tDiffuse, uv).rgb;

      // subtle warm/cool split toning
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      vec3 shadows = vec3(0.06, 0.16, 0.20); // deep teal
      vec3 highs = vec3(1.0, 0.90, 0.74);    // warm amber
      col = mix(col, col * mix(shadows * 2.2, highs, smoothstep(0.15, 0.9, l)), 0.18);
      col.r += uWarmth * 0.035;
      col.b -= uWarmth * 0.02;

      // brightness adds a controlled gamma-like lift rather than a flat white overlay
      col *= uBrightness;
      col += uLift * (1.0 - col);

      // rain desaturates slightly
      col = applySaturation(col, uSaturation - uRain * 0.16);
      col = applyContrast(col, uContrast + uRain * 0.04);

      // vignette
      vec2 p = uv * 2.0 - 1.0;
      p.x *= 1.08;
      float vig = 1.0 - dot(p * vec2(0.78, 0.92), p * vec2(0.78, 0.92)) * uVignette;
      col *= clamp(vig, 0.0, 1.0);

      // subtle grain
      float grain = fract(sin(dot(uv * vec2(1280.0, 720.0) + uTime * 37.0, vec2(12.9898, 78.233))) * 43758.5453);
      col += (grain - 0.5) * 0.018;

      // gentle lift
      col = max(col, 0.0);
      gl_FragColor = vec4(col, 1.0);
    }
  `,
});
composer.addPass(gradePass);

const fxaa = new ShaderPass(FXAAShader);
composer.addPass(fxaa);
updateFxaa();

function updateFxaa() {
  const pr = renderer.getPixelRatio();
  const d = renderer.domElement;
  fxaa.material.uniforms['resolution'].value.set(1 / (d.width || 1), 1 / (d.height || 1));
  composer.setPixelRatio(pr);
}

// ---------- World / Atmosphere / Player ----------
ui.setLoading(0.18, 'Building the city…');
const atmosphere = createAtmosphere(renderer, scene, camera);
ui.setLoading(0.42, 'Planting gardens and hanging lanterns…');
const world = buildWorld(scene);
ui.setLoading(0.72, 'Waking the cats…');
const player = createPlayer(scene);

const spawn = world.anchors.spawn.clone();
player.placeAt(spawn.x, spawn.y, spawn.z, Math.PI * 0.85);
cam.focus.set(spawn.x, 1.2, spawn.z);
cam.targetFocus.copy(cam.focus);

// Restore saved position (gentle)
try {
  const saved = JSON.parse(localStorage.getItem('neon-whispers-pos') || 'null');
  if (saved && typeof saved.x === 'number' && Math.abs(saved.x) < 80 && Math.abs(saved.z) < 80) {
    player.placeAt(saved.x, saved.y || 0, saved.z, saved.yaw || 0);
    cam.focus.set(saved.x, 1.2, saved.z);
    cam.targetFocus.copy(cam.focus);
    cam.yaw = saved.camYaw ?? cam.yaw;
    cam.targetYaw = cam.yaw;
  }
} catch { /* ignore */ }

ui.setLoading(0.92, 'Tuning the evening light…');

// ---------- Camera follow ----------
function updateCamera(dt) {
  const look = input.consumeLookDelta();
  const zoom = input.consumeZoomDelta();

  cam.targetYaw -= look.x * input.cameraSensitivity;
  cam.targetPitch -= look.y * input.cameraSensitivity;
  cam.targetPitch = THREE.MathUtils.clamp(cam.targetPitch, CONFIG.camera.minPitch, CONFIG.camera.maxPitch);
  cam.targetDist += zoom * 1.8;
  cam.targetDist = THREE.MathUtils.clamp(cam.targetDist, CONFIG.camera.minDist, CONFIG.camera.maxDist);

  // Smooth
  const k = 1 - Math.exp(-dt * 8);
  const kSlow = 1 - Math.exp(-dt * 5);
  cam.yaw += (cam.targetYaw - cam.yaw) * k;
  cam.pitch += (cam.targetPitch - cam.pitch) * k;
  cam.dist += (cam.targetDist - cam.dist) * kSlow;

  // Focus follows player
  const desiredFocus = player.state.pos.clone();
  desiredFocus.y += 1.05;
  // slight forward lead
  const lead = new THREE.Vector3(Math.sin(player.state.yaw), 0, Math.cos(player.state.yaw)).multiplyScalar(0.45 * Math.min(1, player.state.speed / 5));
  desiredFocus.add(lead);

  cam.targetFocus.lerp(desiredFocus, 1 - Math.exp(-dt * 4));
  cam.focus.lerp(cam.targetFocus, 1 - Math.exp(-dt * 5));

  // Orbit offset
  const horiz = Math.cos(cam.pitch) * cam.dist;
  const yOff = Math.sin(cam.pitch) * cam.dist;
  const offset = new THREE.Vector3(
    Math.sin(cam.yaw) * horiz,
    yOff,
    Math.cos(cam.yaw) * horiz
  );
  const desiredPos = cam.focus.clone().add(offset);

  // Basic camera collision: pull camera in if blocked by a building collider
  const adjusted = avoidCameraCollision(cam.focus, desiredPos);

  // Smoothly blend between orbit camera and a stable head-relative view.
  cam.modeBlend += ((cam.mode === 'first' ? 1 : 0) - cam.modeBlend) * (1 - Math.exp(-dt * 7));
  const headPos = player.getHeadPosition();
  const forward = new THREE.Vector3(Math.sin(player.state.yaw), 0, Math.cos(player.state.yaw));
  const eyePos = headPos.clone();
  eyePos.y += 0.02;
  eyePos.addScaledVector(forward, 0.12);

  camera.position.lerp(adjusted, 1 - cam.modeBlend);
  camera.position.lerp(eyePos, cam.modeBlend);

  const firstPersonYaw = cam.yaw + Math.PI;
  const lookOffset = new THREE.Vector3(
    Math.sin(firstPersonYaw) * Math.cos(cam.pitch),
    Math.sin(cam.pitch) * 0.75,
    Math.cos(firstPersonYaw) * Math.cos(cam.pitch)
  );
  const lookTarget = cam.modeBlend > 0.5
    ? eyePos.clone().add(lookOffset)
    : cam.focus;
  camera.lookAt(lookTarget);

  camera.fov += ((cam.modeBlend > 0.5 ? 68 : 58) - camera.fov) * (1 - Math.exp(-dt * 7));
  camera.updateProjectionMatrix();
  player.setFirstPersonVisible(cam.modeBlend < 0.92);
}

function avoidCameraCollision(origin, desired) {
  // Ray from focus toward desired camera position; if it hits a collider AABB, pull in.
  const dir = desired.clone().sub(origin);
  const dist = dir.length();
  if (dist < 0.001) return desired;
  dir.multiplyScalar(1 / dist);

  let closest = dist;
  for (const c of world.colliders) {
    // only solid building-like colliders (tall ones). Ignore small props/steps.
    const h = (c.maxY - c.minY);
    if (h < 2.5) continue;
    const t = rayAabb(origin, dir, c, dist);
    if (t !== null && t < closest) closest = t;
  }
  if (closest < dist) {
    const safe = Math.max(1.8, closest - 0.5);
    return origin.clone().addScaledVector(dir, safe);
  }
  return desired;
}

function rayAabb(origin, dir, box, maxDist) {
  // slab method
  let tmin = 0;
  let tmax = maxDist;
  const min = [box.minX, box.minY, box.minZ];
  const max = [box.maxX, box.maxY, box.maxZ];
  const o = [origin.x, origin.y, origin.z];
  const d = [dir.x, dir.y, dir.z];
  for (let i = 0; i < 3; i++) {
    if (Math.abs(d[i]) < 1e-6) {
      if (o[i] < min[i] || o[i] > max[i]) return null;
    } else {
      let t1 = (min[i] - o[i]) / d[i];
      let t2 = (max[i] - o[i]) / d[i];
      if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; }
      tmin = Math.max(tmin, t1);
      tmax = Math.min(tmax, t2);
      if (tmin > tmax) return null;
    }
  }
  return tmin >= 0 ? tmin : null;
}

// ---------- Resize ----------
function onResize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  renderer.setSize(w, h, false);
  composer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  updateFxaa();
}
window.addEventListener('resize', onResize);
onResize();

// ---------- Game state ----------
let started = false;
let lastT = performance.now();
let saveAccum = 0;
let stepAccum = 0;
let hintHidden = false;
let quality = 1; // 0 low, 1 high

ui.onStart(async () => {
  if (started) return;
  started = true;
  input.enabled = true;
  ui.enterGame();
  try { await audio.init(); } catch { /* audio optional */ }
  audio.setRain(atmosphere.state.rain ? 1 : 0);
  ui.setWeather(atmosphere.state.rain);
  ui.toast('The city is yours. Take your time.', 3200);
});

ui.onToggleSound(async () => {
  const on = audio.toggle();
  ui.setSound(on);
  if (on) await audio.ensureRunning();
});

ui.onTogglePhoto((forced) => {
  const next = typeof forced === 'boolean' ? forced : !ui.isPhoto();
  ui.setPhoto(next);
});

function toggleCameraMode() {
  cam.mode = cam.mode === 'third' ? 'first' : 'third';
  ui.setCameraMode(cam.mode);
  ui.toast(cam.mode === 'first' ? 'First-person view' : 'Third-person view', 1400);
}

ui.onToggleCamera(toggleCameraMode);
ui.setCameraMode(cam.mode);

// Hide help on start click area interactions
document.getElementById('help-close').addEventListener('click', () => input.canvas.focus?.());

// ---------- Input actions ----------
function handleActions() {
  if (input.wasPressed('KeyM')) {
    const on = audio.toggle();
    ui.setSound(on);
  }
  if (input.wasPressed('KeyH')) ui.toggleHud();
  if (input.wasPressed('KeyP')) ui.setPhoto(!ui.isPhoto());
  if (input.wasPressed('KeyV')) toggleCameraMode();
  if (input.wasPressed('Slash') && !input.keys.has('ShiftLeft') && !input.keys.has('ShiftRight')) {
    // '?' is shift+slash on many keyboards, handled in UI; plain slash does nothing
  }
  if (input.wasPressed('KeyR')) {
    atmosphere.state.rain = !atmosphere.state.rain;
    ui.setWeather(atmosphere.state.rain);
    audio.setRain(atmosphere.state.rain ? 1 : 0);
    ui.toast(atmosphere.state.rain ? 'Rain begins to fall.' : 'The rain drifts away.', 1800);
  }
  if (input.wasPressed('KeyT')) {
    atmosphere.state.phase = (atmosphere.state.phase + 0.06) % 1;
    ui.toast('Time drifts forward…', 1400);
  }
  if (input.wasPressed('KeyE')) {
    if (player.triggerMeow()) {
      audio.playMeow();
      // nearby cats may answer
      const near = world.cats.some((c) => c.position.distanceTo(player.state.pos) < 6);
      if (near) setTimeout(() => { if (audio.enabled) audio.playMeow(); }, 450 + Math.random() * 350);
    }
  }
  if (input.wasPressed('Escape')) {
    if (ui.isPhoto()) ui.setPhoto(false);
  }
}

// Movement keeps its original camera-relative heading throughout a held free-look,
// then eases toward the camera's new heading after release.
let movementCameraYaw = cam.yaw;
let freeLookWasActive = false;
let restoringMovementYaw = false;

// ---------- Main loop ----------
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - lastT) / 1000);
  lastT = now;

  if (started) handleActions();

  // Update atmosphere
  const skyInfo = atmosphere.update(dt, player.state.pos);

  // Update world
  world.update(dt, now * 0.001, { rain: atmosphere.state.rain, playerPos: player.state.pos });

  // Update player. During free-look, movement remains relative to the camera angle
  // from the moment LOOK was pressed; release blends the movement basis back smoothly.
  const freeLookActive = input.touchFreeLook.active;
  if (freeLookActive && !freeLookWasActive) {
    movementCameraYaw = cam.yaw;
    restoringMovementYaw = false;
  } else if (!freeLookActive && freeLookWasActive) {
    restoringMovementYaw = true;
  }
  if (!freeLookActive && restoringMovementYaw) {
    const yawDelta = Math.atan2(Math.sin(cam.yaw - movementCameraYaw), Math.cos(cam.yaw - movementCameraYaw));
    movementCameraYaw += yawDelta * (1 - Math.exp(-dt * 3.5));
    if (Math.abs(yawDelta) < 0.01) {
      movementCameraYaw = cam.yaw;
      restoringMovementYaw = false;
    }
  } else if (!freeLookActive) {
    movementCameraYaw = cam.yaw;
  }
  freeLookWasActive = freeLookActive;
  player.update(dt, input, movementCameraYaw, world.colliders, () => 0);

  // Footstep sounds
  if (started && player.state.grounded && player.state.speed > 0.6) {
    stepAccum -= dt * (input.running ? 7.5 : 4.8);
    if (stepAccum <= 0) {
      audio.playStep(player.state.speed < 2.5);
      stepAccum = 1;
    }
  } else {
    stepAccum = Math.min(stepAccum, 0.4);
  }

  // Camera
  updateCamera(dt);

  // HUD
  if (started) {
    const timeInfo = atmosphere.labelForPhase(atmosphere.state.phase);
    ui.setTime(timeInfo.label, timeInfo.glyph);

    const zone = world.getZoneAt(player.state.pos.x, player.state.pos.z);
    ui.announceZone(zone);
    ui.updateMinimap(player.state.pos, player.state.yaw, cam.yaw, world);

    // Hide key hints after the player moves a bit
    if (!hintHidden) {
      const moved = player.state.pos.distanceTo(spawn) > 6;
      if (moved) {
        hintHidden = true;
        const hint = document.getElementById('key-hints');
        if (hint) { hint.style.opacity = '0'; setTimeout(() => { hint.style.display = 'none'; }, 700); }
      }
    }

    // Save position occasionally
    saveAccum += dt;
    if (saveAccum > 4) {
      saveAccum = 0;
      try {
        localStorage.setItem('neon-whispers-pos', JSON.stringify({
          x: +player.state.pos.x.toFixed(2),
          y: +player.state.pos.y.toFixed(2),
          z: +player.state.pos.z.toFixed(2),
          yaw: +player.state.yaw.toFixed(3),
          camYaw: +cam.yaw.toFixed(3),
        }));
      } catch { /* ignore */ }
    }
  } else {
    // idle camera drift on title screen for a beautiful establishing shot
    const t = now * 0.00008;
    cam.targetYaw = CONFIG.camera.defaultYaw + Math.sin(t) * 0.18;
    cam.targetPitch = 0.36 + Math.sin(t * 0.7) * 0.03;
    cam.targetDist = 10.5 + Math.sin(t * 0.5) * 0.6;
    cam.targetFocus.set(-6 + Math.sin(t * 0.6) * 1.5, 1.3, 10 + Math.cos(t * 0.4) * 1.0);
  }

  // Post FX uniforms
  const brightness = THREE.MathUtils.clamp(input.brightness / 100, 0.5, 2.0);
  atmosphere.setBrightness(input.brightness);
  const baseExposure = 1.05 + skyInfo.day * 0.38 - skyInfo.nightness * 0.18 - atmosphere.state.rainMix * 0.10;
  renderer.toneMappingExposure = baseExposure * Math.pow(brightness, 0.82);
  gradePass.uniforms.uTime.value = now * 0.001;
  gradePass.uniforms.uRain.value = atmosphere.state.rainMix;
  gradePass.uniforms.uBrightness.value = THREE.MathUtils.lerp(0.88, 1.12, (brightness - 0.5) / 1.5);
  gradePass.uniforms.uLift.value = THREE.MathUtils.lerp(0.018, -0.006, (brightness - 0.5) / 1.5);
  gradePass.uniforms.uVignette.value = THREE.MathUtils.lerp(0.28, 0.36, (brightness - 0.5) / 1.5);
  bloom.strength = (0.36 + (1 - skyInfo.day) * 0.16 + atmosphere.state.rainMix * 0.05) * THREE.MathUtils.lerp(0.92, 1.08, (brightness - 0.5) / 1.5);
  bloom.threshold = 0.72 - (1 - skyInfo.day) * 0.06;
  bloom.radius = 0.72;

  composer.render();
  input.endFrame();
}

requestAnimationFrame((t) => { lastT = t; requestAnimationFrame(frame); });

// ---------- Initial settle ----------
ui.setLoading(1, 'The city is ready.');
setTimeout(() => ui.hideLoading(), 450);

// Quality hotkey (hidden, for testing)
window.addEventListener('keydown', (e) => {
  if (e.code === 'F2') {
    quality = quality ? 0 : 1;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, quality ? 2 : 1));
    bloom.enabled = !!quality;
    fxaa.enabled = !!quality;
    updateFxaa();
    ui.toast(quality ? 'High quality' : 'Performance mode', 1200);
  }
});

// Expose for debugging
window.__game = { scene, camera, renderer, world, player, atmosphere, audio, cam, ui, input };
