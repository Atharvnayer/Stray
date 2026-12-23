import * as THREE from 'three';
import { CONFIG } from './config.js';

export function createAtmosphere(renderer, scene, camera) {
  const state = {
    phase: CONFIG.cycle.startPhase, // 0..1 (0 midnight, 0.25 dawn, 0.5 noon, 0.75 dusk)
    paused: false,
    rain: false,
    rainMix: 0,
    timeScale: 1,
  };

  // Sky dome
  const skyGeo = new THREE.SphereGeometry(220, 24, 16);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      top: { value: new THREE.Color(CONFIG.palette.skyTop) },
      mid: { value: new THREE.Color(CONFIG.palette.skyMid) },
      horizon: { value: new THREE.Color(CONFIG.palette.skyHorizon) },
      glow: { value: new THREE.Color(0xffa86a) },
      glowDir: { value: new THREE.Vector3(0.6, 0.25, -0.7) },
      night: { value: 0 },
      stars: { value: 0 },
    },
    vertexShader: `
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 top;
      uniform vec3 mid;
      uniform vec3 horizon;
      uniform vec3 glow;
      uniform vec3 glowDir;
      uniform float night;
      uniform float stars;
      varying vec3 vWorld;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      void main() {
        vec3 dir = normalize(vWorld);
        float y = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 col = mix(horizon, mid, smoothstep(0.45, 0.68, y));
        col = mix(col, top, smoothstep(0.62, 1.0, y));
        float sunGlow = max(dot(dir, normalize(glowDir)), 0.0);
        col += glow * pow(sunGlow, 8.0) * (0.75 + (1.0 - night) * 0.35);
        col += glow * pow(sunGlow, 2.5) * 0.18;
        // stars
        if (stars > 0.01) {
          vec2 sp = dir.xz / max(0.15, dir.y + 0.35) * 120.0;
          float s = hash(floor(sp));
          float tw = 0.5 + 0.5 * sin(sp.x * 0.3 + sp.y * 0.7 + hash(floor(sp) + 1.0) * 6.2831);
          float star = smoothstep(0.985, 0.999, s) * tw * stars * smoothstep(0.15, 0.45, dir.y);
          col += vec3(0.85, 0.9, 1.0) * star;
        }
        // slight haze near horizon
        col = mix(col, horizon * vec3(0.8, 0.85, 0.95), (1.0 - smoothstep(0.42, 0.56, y)) * 0.35);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const sky = new THREE.Mesh(skyGeo, skyMat);
  scene.add(sky);

  // Lights
  const hemi = new THREE.HemisphereLight(0x9bc5ef, 0x5a5a50, 1.42);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xffc487, 1.38);
  sun.position.set(40, 60, 20);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const d = 70;
  sun.shadow.camera.left = -d; sun.shadow.camera.right = d;
  sun.shadow.camera.top = d; sun.shadow.camera.bottom = -d;
  sun.shadow.camera.near = 1; sun.shadow.camera.far = 180;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);
  scene.add(sun.target);

  // A soft fill from the opposite side (teal city bounce)
  const fill = new THREE.DirectionalLight(0x79c8d6, 0.62);
  fill.position.set(-50, 30, -30);
  scene.add(fill);

  // Fog
  scene.fog = new THREE.FogExp2(CONFIG.fog.color, 0.011);

  function lerpColor(out, a, b, t) {
    out.setHex(a); out.lerp(new THREE.Color(b), t);
    return out;
  }
  const tmp = new THREE.Color();

  function getTimeInfo(phase) {
    // phase 0 = midnight, 0.25 = dawn, 0.5 = noon, 0.75 = dusk
    const p = ((phase % 1) + 1) % 1;
    // daylight factor: 0 at midnight, 1 at noon
    const day = Math.max(0, Math.sin((p - 0.25) * Math.PI * 2));
    const dusk = smoothstep(0.62, 0.78, p) * (1 - smoothstep(0.78, 0.92, p));
    const dawn = smoothstep(0.12, 0.24, p) * (1 - smoothstep(0.24, 0.36, p));
    const night = 1 - smoothstep(0.0, 0.15, day) - smoothstep(0.0, 0.1, dawn) * 0.2;
    const nightFactor = clamp01(1 - day * 1.4);
    return { p, day, dusk, dawn, nightFactor };
  }

  function smoothstep(a, b, x) {
    const t = clamp01((x - a) / (b - a || 1));
    return t * t * (3 - 2 * t);
  }
  function clamp01(x) { return Math.max(0, Math.min(1, x)); }

  function update(dt, playerPos) {
    if (!state.paused) {
      state.phase += (dt * state.timeScale) / (CONFIG.cycle.fullCycleMinutes * 60);
      state.phase = ((state.phase % 1) + 1) % 1;
    }
    // smooth rain mix
    const rainTarget = state.rain ? 1 : 0;
    state.rainMix += (rainTarget - state.rainMix) * Math.min(1, dt * 0.35);

    const { p, day, dusk, dawn, nightFactor } = getTimeInfo(state.phase);

    // Sun/moon position
    const sunAngle = (p - 0.25) * Math.PI * 2; // rises at 0.25
    const sunR = 110;
    sun.position.set(Math.cos(sunAngle) * sunR, Math.sin(sunAngle) * sunR, 35);
    if (playerPos) {
      sun.target.position.copy(playerPos);
      sun.target.updateMatrixWorld();
      sky.position.copy(playerPos);
      sky.position.y = 0;
    }

    // Colors
    const duskness = clamp01(dusk + dawn * 0.8);
    const nightness = clamp01(nightFactor);

    // Sky
    const topDay = new THREE.Color(0x2f67b8);
    const topDusk = new THREE.Color(0x243a66);
    const topNight = new THREE.Color(0x071322);
    const midDay = new THREE.Color(0x7fb2d8);
    const midDusk = new THREE.Color(0x7a5a78);
    const midNight = new THREE.Color(0x102338);
    const horDay = new THREE.Color(0xf2c89a);
    const horDusk = new THREE.Color(0xf08a5a);
    const horNight = new THREE.Color(0x14263a);
    const glowDusk = new THREE.Color(0xffa468);
    const glowNight = new THREE.Color(0x446688);

    skyMat.uniforms.top.value.copy(topDay).lerp(topDusk, duskness).lerp(topNight, nightness);
    skyMat.uniforms.mid.value.copy(midDay).lerp(midDusk, duskness).lerp(midNight, nightness);
    skyMat.uniforms.horizon.value.copy(horDay).lerp(horDusk, duskness).lerp(horNight, nightness);
    skyMat.uniforms.glow.value.copy(glowDusk).lerp(glowNight, nightness);
    skyMat.uniforms.glowDir.value.copy(sun.position).normalize();
    skyMat.uniforms.night.value = nightness;
    skyMat.uniforms.stars.value = smoothstep(0.55, 0.95, nightness);

    // Rain darkens & cools
    const rainDark = 1 - state.rainMix * 0.22;
    const rainDesat = state.rainMix * 0.25;
    skyMat.uniforms.mid.value.lerp(new THREE.Color(0x506070), rainDesat);
    skyMat.uniforms.horizon.value.lerp(new THREE.Color(0x7a7a7a), rainDesat * 0.4).multiplyScalar(rainDark);

    // Lights
    sun.intensity = (0.15 + day * 1.35) * (1 - state.rainMix * 0.45);
    sun.color.copy(new THREE.Color(0xfff2d8)).lerp(new THREE.Color(0xffa86a), duskness * 0.7).lerp(new THREE.Color(0x8899bb), nightness * 0.5);

    const brightness = THREE.MathUtils.clamp((state.brightness ?? 100) / 100, 0.5, 2.0);
    hemi.intensity = ((0.92 + day * 0.72) * (1 - state.rainMix * 0.22)) * THREE.MathUtils.lerp(0.78, 1.12, (brightness - 0.5) / 1.5);
    hemi.color.copy(new THREE.Color(0xc3ddff)).lerp(new THREE.Color(0xa7b5df), duskness).lerp(new THREE.Color(0x7897bd), nightness);
    hemi.groundColor.copy(new THREE.Color(0x77764f)).lerp(new THREE.Color(0x3b4652), nightness);

    fill.intensity = ((0.38 + nightness * 0.46 + duskness * 0.24) * (1 - state.rainMix * 0.22)) * THREE.MathUtils.lerp(0.78, 1.12, (brightness - 0.5) / 1.5);
    fill.color.copy(new THREE.Color(0x7fc8d8)).lerp(new THREE.Color(0x5a8fb8), nightness);

    // Fog
    const fogColor = new THREE.Color(0xb8cfe0).lerp(new THREE.Color(0x7a6a7a), duskness).lerp(new THREE.Color(0x091a28), nightness);
    fogColor.lerp(new THREE.Color(0x5a6a76), state.rainMix * 0.55);
    scene.fog.color.copy(fogColor);
    scene.fog.density = (0.0058 + nightness * 0.0034 + (1 - day) * 0.0018) + state.rainMix * 0.0048;

    // Exposure is scaled later by the persisted whole-game brightness setting.
    renderer.toneMappingExposure = (1.05 + day * 0.38 - nightness * 0.18 - state.rainMix * 0.10);

    return { day, nightness, duskness, rainMix: state.rainMix };
  }

  function setBrightness(percent) {
    const pct = THREE.MathUtils.clamp(Number(percent) || 100, 50, 200);
    state.brightness = pct;
  }

  function labelForPhase(phase) {
    const p = ((phase % 1) + 1) % 1;
    const hour = Math.floor(p * 24);
    const min = Math.floor((p * 24 - hour) * 60);
    const hh = ((hour + 11) % 12) + 1;
    const ampm = hour >= 12 ? 'pm' : 'am';
    const timeStr = `${hh}:${String(min).padStart(2, '0')} ${ampm}`;
    let name = 'Night';
    let glyph = '☾';
    if (p >= 0.20 && p < 0.30) { name = 'Dawn'; glyph = '☀'; }
    else if (p >= 0.30 && p < 0.45) { name = 'Morning'; glyph = '☀'; }
    else if (p >= 0.45 && p < 0.62) { name = 'Golden hour'; glyph = '☼'; }
    else if (p >= 0.62 && p < 0.78) { name = 'Dusk'; glyph = '◐'; }
    else if (p >= 0.78 && p < 0.86) { name = 'Blue hour'; glyph = '☾'; }
    else { name = 'Night'; glyph = '☾'; }
    return { label: `${name} · ${timeStr}`, glyph, hour, p };
  }

  return { state, sky, hemi, sun, fill, update, labelForPhase, setBrightness };
}
