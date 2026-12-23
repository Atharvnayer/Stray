import * as THREE from 'three';
import { CONFIG } from './config.js';

export function createPlayer(scene) {
  const group = new THREE.Group();
  group.name = 'player-cat';
  scene.add(group);

  // ---- Cat model (stylized low-poly, readable silhouette) ----
  const fur = new THREE.MeshLambertMaterial({ color: 0xf3f4ef });
  const furLight = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x97f2a8 });
  const noseMat = new THREE.MeshLambertMaterial({ color: 0xd8a0a0 });
  const collarMat = new THREE.MeshLambertMaterial({ color: 0xc86a4a });
  const tagMat = new THREE.MeshBasicMaterial({ color: 0xffd78a });

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), fur);
  body.scale.set(0.85, 0.78, 1.65);
  body.position.set(0, 0.34, 0);
  body.castShadow = true; body.receiveShadow = true;
  group.add(body);

  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), furLight);
  belly.scale.set(0.7, 0.55, 1.3);
  belly.position.set(0, 0.27, 0.05);
  group.add(belly);

  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), fur);
  chest.scale.set(0.85, 0.85, 1.0);
  chest.position.set(0, 0.42, 0.28);
  chest.castShadow = true;
  group.add(chest);

  // Head
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.68, 0.52);
  group.add(headGroup);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), fur);
  head.scale.set(1, 0.92, 0.95);
  head.castShadow = true;
  headGroup.add(head);

  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), furLight);
  muzzle.scale.set(1, 0.75, 1);
  muzzle.position.set(0, -0.06, 0.16);
  headGroup.add(muzzle);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 6), noseMat);
  nose.position.set(0, -0.02, 0.28);
  headGroup.add(nose);

  // Eyes
  function makeEye(sx) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 8), eyeMat);
    eye.position.set(sx * 0.095, 0.03, 0.2);
    eye.scale.z = 0.6;
    headGroup.add(eye);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), new THREE.MeshBasicMaterial({ color: 0x163018 }));
    pupil.position.set(sx * 0.1, 0.03, 0.225);
    pupil.scale.set(0.55, 1, 0.5);
    headGroup.add(pupil);
    return eye;
  }
  const eyeL = makeEye(-1);
  const eyeR = makeEye(1);

  // Ears
  function makeEar(sx) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.18, 4), fur);
    ear.position.set(sx * 0.13, 0.22, -0.02);
    ear.rotation.z = sx * -0.18;
    ear.rotation.x = -0.1;
    ear.castShadow = true;
    headGroup.add(ear);
    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.12, 4), new THREE.MeshLambertMaterial({ color: 0x8a6a68 }));
    inner.position.set(sx * 0.13, 0.2, 0.01);
    inner.rotation.z = sx * -0.18;
    inner.rotation.x = -0.1;
    headGroup.add(inner);
  }
  makeEar(-1); makeEar(1);

  // Whiskers (simple thin boxes)
  const whiskMat = new THREE.MeshBasicMaterial({ color: 0xd8d0c8 });
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 2; i++) {
      const w = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.005, 0.005), whiskMat);
      w.position.set(sx * 0.2, -0.04 - i * 0.035, 0.2);
      w.rotation.y = sx * 0.35;
      w.rotation.z = (i === 0 ? 0.12 : -0.12) * sx;
      headGroup.add(w);
    }
  }

  // Collar
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.035, 8, 18), collarMat);
  collar.position.set(0, 0.56, 0.38);
  collar.rotation.x = Math.PI / 2;
  collar.rotation.y = -0.25;
  group.add(collar);
  const tag = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.01, 8), tagMat);
  tag.position.set(0, 0.48, 0.5);
  tag.rotation.x = Math.PI / 2;
  group.add(tag);

  // Tail
  const tailGroup = new THREE.Group();
  tailGroup.position.set(0, 0.42, -0.38);
  group.add(tailGroup);
  const tailSegs = [];
  for (let i = 0; i < 5; i++) {
    const seg = new THREE.Mesh(new THREE.SphereGeometry(0.055 - i * 0.005, 8, 7), i > 2 ? furLight : fur);
    seg.position.y = i * 0.11;
    seg.castShadow = true;
    tailGroup.add(seg);
    tailSegs.push(seg);
  }
  const tailTip = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 7), furLight);
  tailTip.position.y = 5 * 0.11;
  tailGroup.add(tailTip);
  tailSegs.push(tailTip);

  // Legs
  function makeLeg(x, z, front = false) {
    const legGroup = new THREE.Group();
    legGroup.position.set(x, 0.3, z);
    group.add(legGroup);
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.24, 8), fur);
    upper.position.y = -0.05;
    upper.castShadow = true;
    legGroup.add(upper);
    const paw = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), furLight);
    paw.scale.set(1, 0.6, 1.3);
    paw.position.set(0, -0.2, 0.02);
    paw.castShadow = true;
    legGroup.add(paw);
    return { legGroup, upper, paw };
  }
  const legFL = makeLeg(-0.14, 0.32, true);
  const legFR = makeLeg(0.14, 0.32, true);
  const legBL = makeLeg(-0.15, -0.24, false);
  const legBR = makeLeg(0.15, -0.24, false);
  const legs = [legFL, legFR, legBL, legBR];

  // shadow blob
  const shadowBlob = new THREE.Mesh(
    new THREE.CircleGeometry(0.42, 16),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.22, depthWrite: false })
  );
  shadowBlob.rotation.x = -Math.PI / 2;
  shadowBlob.position.y = 0.01;
  group.add(shadowBlob);

  const state = {
    pos: new THREE.Vector3(0, 0, 0),
    vel: new THREE.Vector3(0, 0, 0),
    yaw: 0,
    speed: 0,
    grounded: true,
    jumpCooldown: 0,
    walkPhase: 0,
    idleTime: 0,
    bob: 0,
    meowTime: 0,
    meowCooldown: 0,
    landSquash: 0,
  };

  function placeAt(x, y, z, yaw = 0) {
    state.pos.set(x, y, z);
    state.vel.set(0, 0, 0);
    state.yaw = yaw;
    group.position.copy(state.pos);
    group.rotation.y = yaw;
  }

  function update(dt, input, cameraYaw, colliders, groundYAt) {
    const axis = input.moveAxis();
    const moving = Math.abs(axis.x) > 0.01 || Math.abs(axis.y) > 0.01;
    const run = input.running;
    const maxSpeed = run ? CONFIG.player.runSpeed : CONFIG.player.walkSpeed;

    // Camera-relative movement
    if (moving) {
      // axis.y is forward (W), axis.x is right (D)
      const forward = new THREE.Vector3(-Math.sin(cameraYaw), 0, -Math.cos(cameraYaw));
      const right = new THREE.Vector3(Math.cos(cameraYaw), 0, -Math.sin(cameraYaw));
      const moveDir = new THREE.Vector3();
      moveDir.addScaledVector(forward, axis.y);
      moveDir.addScaledVector(right, axis.x);
      if (moveDir.lengthSq() > 0.0001) moveDir.normalize();

      const targetYaw = Math.atan2(moveDir.x, moveDir.z);
      state.yaw = dampAngle(state.yaw, targetYaw, CONFIG.player.turnSpeed * dt);

      const targetSpeed = maxSpeed;
      state.speed += (targetSpeed - state.speed) * Math.min(1, dt * 8);
      state.vel.x = Math.sin(state.yaw) * state.speed;
      state.vel.z = Math.cos(state.yaw) * state.speed;
      state.idleTime = 0;
    } else {
      state.speed += (0 - state.speed) * Math.min(1, dt * 10);
      state.vel.x = Math.sin(state.yaw) * state.speed;
      state.vel.z = Math.cos(state.yaw) * state.speed;
      state.idleTime += dt;
    }

    // Jump
    if (state.jumpCooldown > 0) state.jumpCooldown -= dt;
    if (input.wasPressed('Space') && state.grounded && state.jumpCooldown <= 0) {
      state.vel.y = CONFIG.player.jumpVel;
      state.grounded = false;
      state.jumpCooldown = 0.18;
      state.landSquash = 0.15;
    }

    // Gravity
    state.vel.y -= CONFIG.player.gravity * dt;

    // Integrate and collide
    moveAndCollide(state, dt, colliders, groundYAt);

    // Update group transform
    group.position.copy(state.pos);
    group.rotation.y = state.yaw;

    // Animation
    animateCat(dt, moving, run);

    // meow timer
    if (state.meowTime > 0) state.meowTime -= dt;
    if (state.meowCooldown > 0) state.meowCooldown -= dt;
  }

  function moveAndCollide(state, dt, colliders, groundYAt) {
    const r = CONFIG.player.radius;
    const h = CONFIG.player.height;

    // Horizontal X
    state.pos.x += state.vel.x * dt;
    resolveAxis('x', state, colliders, r, h);

    // Horizontal Z
    state.pos.z += state.vel.z * dt;
    resolveAxis('z', state, colliders, r, h);

    // Vertical
    state.pos.y += state.vel.y * dt;

    // Ground from terrain/floor (flat for now, with rooftop surfaces handled by colliders)
    let groundY = 0;
    if (typeof groundYAt === 'function') groundY = groundYAt(state.pos.x, state.pos.z) || 0;

    // Check standing on top of colliders
    let supportY = groundY;
    for (const c of colliders) {
      if (state.pos.x < c.minX - r || state.pos.x > c.maxX + r) continue;
      if (state.pos.z < c.minZ - r || state.pos.z > c.maxZ + r) continue;
      // If player's feet are near the top of this collider
      const top = c.topY ?? c.maxY;
      if (state.pos.y >= top - 0.35 && state.pos.y <= top + 3.0) {
        if (top > supportY) supportY = top;
      }
      // ceiling bump (unlikely in this game, but safe)
      if (state.pos.y + h > c.minY && state.pos.y < c.minY && state.vel.y > 0 && top > groundY + 0.5) {
        // hitting underside - ignore for this game
      }
    }

    if (state.pos.y <= supportY) {
      if (!state.grounded && state.vel.y < -2) state.landSquash = Math.min(0.22, Math.abs(state.vel.y) * 0.015);
      state.pos.y = supportY;
      state.vel.y = 0;
      state.grounded = true;
    } else {
      // small grace: if very close to support and moving down
      if (state.pos.y - supportY < 0.08 && state.vel.y <= 0) {
        state.pos.y = supportY;
        state.vel.y = 0;
        state.grounded = true;
      } else {
        state.grounded = false;
      }
    }

    // World bounds soft clamp
    const b = CONFIG.world;
    const maxR = 75;
    state.pos.x = THREE.MathUtils.clamp(state.pos.x, -maxR, maxR);
    state.pos.z = THREE.MathUtils.clamp(state.pos.z, -maxR, maxR);
  }

  function resolveAxis(axis, state, colliders, r, h) {
    for (const c of colliders) {
      const top = c.topY ?? c.maxY;
      // Ignore colliders the player is standing on top of (or well above)
      if (state.pos.y >= top - 0.2) continue;
      // Ignore colliders completely below or above player
      if (state.pos.y + h <= c.minY + 0.05) continue;
      if (state.pos.y >= c.maxY) continue;

      const minA = axis === 'x' ? c.minX : c.minZ;
      const maxA = axis === 'x' ? c.maxX : c.maxZ;
      const otherAxis = axis === 'x' ? 'z' : 'x';
      const minB = otherAxis === 'x' ? c.minX : c.minZ;
      const maxB = otherAxis === 'x' ? c.maxX : c.maxZ;
      const posA = state.pos[axis];
      const posB = state.pos[otherAxis];

      if (posB < minB - r || posB > maxB + r) continue;
      if (posA < minA - r || posA > maxA + r) continue;

      // push out along axis
      const pushLeft = (minA - r) - posA;
      const pushRight = (maxA + r) - posA;
      if (Math.abs(pushLeft) < Math.abs(pushRight)) state.pos[axis] += pushLeft;
      else state.pos[axis] += pushRight;

      // kill velocity into wall
      if (axis === 'x') state.vel.x = 0;
      else state.vel.z = 0;
    }
  }

  function animateCat(dt, moving, running) {
    const t = performance.now() * 0.001;
    const speed01 = Math.min(1, state.speed / CONFIG.player.runSpeed);
    const walkSpeed = running ? 10 : 7;

    // land squash recovery
    state.landSquash += (0 - state.landSquash) * Math.min(1, dt * 8);
    const squash = 1 + state.landSquash;
    const stretch = 1 - state.landSquash * 0.6;
    body.scale.set(0.85 * squash, 0.78 * stretch, 1.65 * squash);
    shadowBlob.scale.setScalar(1 + state.landSquash * 0.5);

    if (moving && state.grounded) {
      state.walkPhase += dt * walkSpeed * (0.6 + speed01 * 0.8);
      const swing = Math.sin(state.walkPhase) * (0.45 + speed01 * 0.35);
      const swing2 = Math.sin(state.walkPhase + Math.PI) * (0.45 + speed01 * 0.35);
      legFL.legGroup.rotation.x = swing;
      legBR.legGroup.rotation.x = swing;
      legFR.legGroup.rotation.x = swing2;
      legBL.legGroup.rotation.x = swing2;
      body.position.y = 0.34 + Math.abs(Math.sin(state.walkPhase * 2)) * 0.025;
      headGroup.position.y = 0.68 + Math.abs(Math.sin(state.walkPhase * 2)) * 0.02;
      tailGroup.rotation.x = -0.55 + Math.sin(state.walkPhase) * 0.12;
      tailGroup.rotation.z = Math.sin(state.walkPhase * 0.5) * 0.2;
    } else if (!state.grounded) {
      // jump pose
      legFL.legGroup.rotation.x = -0.55;
      legFR.legGroup.rotation.x = -0.55;
      legBL.legGroup.rotation.x = 0.45;
      legBR.legGroup.rotation.x = 0.45;
      tailGroup.rotation.x = -0.2;
      tailGroup.rotation.z = Math.sin(t * 5) * 0.15;
      body.position.y = 0.34;
      headGroup.position.y = 0.68;
    } else {
      // idle
      const breathe = Math.sin(t * 1.8) * 0.008;
      body.position.y = 0.34 + breathe;
      headGroup.position.y = 0.68 + Math.sin(t * 1.8) * 0.006;
      legFL.legGroup.rotation.x *= Math.max(0, 1 - dt * 8);
      legFR.legGroup.rotation.x *= Math.max(0, 1 - dt * 8);
      legBL.legGroup.rotation.x *= Math.max(0, 1 - dt * 8);
      legBR.legGroup.rotation.x *= Math.max(0, 1 - dt * 8);
      tailGroup.rotation.x = -0.65 + Math.sin(t * 1.2) * 0.1;
      tailGroup.rotation.z = Math.sin(t * 0.8) * 0.35;
      // occasional look around
      headGroup.rotation.y = Math.sin(t * 0.45) * 0.18 + Math.sin(t * 0.17) * 0.12;
      headGroup.rotation.x = Math.sin(t * 0.35) * 0.04;
      // blink
      const blink = (Math.sin(t * 2.2) > 0.985 || Math.sin(t * 3.7 + 1) > 0.992) ? 0.12 : 1;
      eyeL.scale.y = blink; eyeR.scale.y = blink;
    }

    // meow head bob
    if (state.meowTime > 0) {
      headGroup.rotation.x = -0.15 + Math.sin(state.meowTime * 18) * 0.05;
      headGroup.position.y += 0.02;
    }
  }

  function triggerMeow() {
    if (state.meowCooldown > 0) return false;
    state.meowTime = 0.5;
    state.meowCooldown = 1.2;
    return true;
  }

  function getHeadPosition(target = new THREE.Vector3()) {
    headGroup.updateWorldMatrix(true, false);
    return target.setFromMatrixPosition(headGroup.matrixWorld);
  }

  function setFirstPersonVisible(visible) {
    group.visible = visible;
  }

  return { group, state, placeAt, update, triggerMeow, getHeadPosition, setFirstPersonVisible };
}

function dampAngle(current, target, lambda) {
  // shortest arc
  let delta = ((target - current + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (delta < -Math.PI) delta += Math.PI * 2;
  return current + delta * Math.min(1, lambda);
}
