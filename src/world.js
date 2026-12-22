import * as THREE from 'three';
import { CONFIG } from './config.js';
import { mulberry32, rr } from './gfx/canvas.js';
import { groundTexture, wallTexture } from './gfx/surfaces.js';
import { windowTexture, WINDOW_TYPES } from './gfx/windows.js';
import { shopTexture, SHOP_TYPES, shutterTexture, awningTexture } from './gfx/shops.js';
import { makeCanvas, canvasTexture } from './gfx/canvas.js';

const TAU = Math.PI * 2;

export function buildWorld(scene) {
  const rng = mulberry32(CONFIG.seed);
  const R = () => rng();
  const pick = (arr) => arr[Math.floor(R() * arr.length)];
  const range = (a, b) => a + R() * (b - a);

  const world = {
    colliders: [],    // {minX,maxX,minZ,maxZ,minY,maxY, topY, ramp?}
    zones: [],
    anchors: { spawn: new THREE.Vector3(-10, 0, 8), vista: new THREE.Vector3(34, 10.5, -18) },
    interactables: [],
    cats: [],
    birds: [],
    steam: [],
    rain: null,
    rainOn: false,
    lanterns: [],
    neonSigns: [],
    pickups: [], // ambient collectible-like "whispers" (just visual discoveries)
    time: 0,
    bounds: { minX: -120, maxX: 120, minZ: -120, maxZ: 120 },
    groundY: 0,
  };

  const matCache = new Map();
  function mat(key, factory) { if (!matCache.has(key)) matCache.set(key, factory()); return matCache.get(key); }

  function lambert(color, opts = {}) { return new THREE.MeshLambertMaterial({ color, ...opts }); }
  function basic(color, opts = {}) { return new THREE.MeshBasicMaterial({ color, ...opts }); }
  function standard(color, opts = {}) { return new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.08, ...opts }); }

  const root = new THREE.Group();
  root.name = 'world-root';
  scene.add(root);

  const groundGroup = new THREE.Group(); root.add(groundGroup);
  const buildingGroup = new THREE.Group(); root.add(buildingGroup);
  const propGroup = new THREE.Group(); root.add(propGroup);
  const plantGroup = new THREE.Group(); root.add(plantGroup);
  const signGroup = new THREE.Group(); root.add(signGroup);
  const fxGroup = new THREE.Group(); root.add(fxGroup);

  // ----- utility -----
  function box(w, h, d, material, px, py, pz, parent = buildingGroup) {
    const geo = new THREE.BoxGeometry(w, h, d);
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(px, py, pz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function cyl(rt, rb, h, seg, material, px, py, pz, parent = propGroup) {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), material);
    mesh.position.set(px, py, pz);
    mesh.castShadow = true; mesh.receiveShadow = true;
    parent.add(mesh); return mesh;
  }
  function addCollider(minX, maxX, minZ, maxZ, minY, maxY, topY = maxY) {
    world.colliders.push({ minX, maxX, minZ, maxZ, minY, maxY, topY });
  }
  function addBoxCollider(mesh, padX = 0, padZ = 0) {
    // axis-aligned only (we keep world mostly axis-aligned)
    const b = new THREE.Box3().setFromObject(mesh);
    addCollider(b.min.x - padX, b.max.x + padX, b.min.z - padZ, b.max.z + padZ, b.min.y, b.max.y, b.max.y);
  }
  function addStaticBox(w, h, d, material, px, py, pz, parent = buildingGroup, collide = true) {
    const m = box(w, h, d, material, px, py, pz, parent);
    if (collide) addCollider(px - w / 2, px + w / 2, pz - d / 2, pz + d / 2, py - h / 2, py + h / 2, py + h / 2);
    return m;
  }

  // ----- materials -----
  const wallMats = {};
  for (const k of ['teal', 'ochre', 'brick', 'concrete', 'jade', 'plum', 'metal', 'wood', 'cream', 'rust']) {
    wallMats[k] = mat('wall:' + k, () => {
      const t = wallTexture(k);
      t.repeat.set(1, 1);
      return new THREE.MeshLambertMaterial({ map: t });
    });
  }
  function wallMat(kind, rx = 1, ry = 1) {
    // clone material with its own texture repeat when needed
    if (rx === 1 && ry === 1) return wallMats[kind];
    const t = wallTexture(kind).clone();
    t.repeat.set(rx, ry);
    t.needsUpdate = true;
    return new THREE.MeshLambertMaterial({ map: t });
  }
  const groundMats = {};
  for (const k of ['asphalt', 'pavers', 'plaza', 'moss', 'market', 'roof', 'woodfloor', 'cobble']) {
    groundMats[k] = mat('ground:' + k, () => new THREE.MeshLambertMaterial({ map: groundTexture(k) }));
  }
  function groundMat(kind, rx = 1, ry = 1) {
    if (rx === 1 && ry === 1) return groundMats[kind];
    const t = groundTexture(kind).clone();
    t.repeat.set(rx, ry);
    t.needsUpdate = true;
    return new THREE.MeshLambertMaterial({ map: t });
  }

  const darkMat = mat('dark', () => lambert(0x141b22));
  const darkMetal = mat('darkMetal', () => standard(0x2a343d, { roughness: 0.55, metalness: 0.35 }));
  const ironMat = mat('iron', () => standard(0x3a4248, { roughness: 0.6, metalness: 0.45 }));
  const woodMat = mat('wood', () => lambert(0x6a4632));
  const woodDark = mat('woodDark', () => lambert(0x3e2a1f));
  const glassMat = mat('glass', () => new THREE.MeshStandardMaterial({ color: 0x1b3942, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.38, side: THREE.DoubleSide }));
  const waterMat = mat('water', () => new THREE.MeshStandardMaterial({ color: 0x1a3a42, roughness: 0.12, metalness: 0.25, transparent: true, opacity: 0.72 }));
  const neonMats = {
    amber: mat('nAmber', () => basic(0xffb56a)),
    rose: mat('nRose', () => basic(0xff7da8)),
    teal: mat('nTeal', () => basic(0x7ff2e8)),
    violet: mat('nViolet', () => basic(0xcaa2ff)),
    white: mat('nWhite', () => basic(0xfff0d8)),
    mint: mat('nMint', () => basic(0x9fffd8)),
  };

  // ----- ground plane -----
  const groundSize = 260;
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(groundSize, groundSize), groundMat('asphalt', 22, 22));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = 0;
  ground.receiveShadow = true;
  groundGroup.add(ground);

  // Large "wet" reflective overlay planes on key streets/plazas (cheap reflections via high metalness + dark map)
  function wetPatch(x, z, w, d, kind = 'asphalt', rx = 2, ry = 2, opacity = 0.55) {
    const t = groundTexture(kind).clone();
    t.repeat.set(rx, ry); t.needsUpdate = true;
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, d),
      new THREE.MeshStandardMaterial({ map: t, color: 0xb8d4dc, roughness: 0.18, metalness: 0.18, transparent: true, opacity })
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.02, z);
    m.receiveShadow = true;
    groundGroup.add(m);
    return m;
  }

  // ----- city layout -----
  // We'll compose a hand-authored layout of "districts" to guarantee beauty and navigability.
  // Coordinates are in world units. +X east, +Z south, Y up.

  const zones = [
    { id: 'lantern-lane', name: 'Lantern Lane', subtitle: 'Rain-washed neon and the smell of night noodles', cx: -8, cz: 10, r: 18, discovery: 'Lantern Lane — where the noodles steam and the signs never sleep.' },
    { id: 'ember-market', name: 'Ember Market', subtitle: 'Canopies, warm bulbs, and fruit crates in the glow', cx: 28, cz: 10, r: 16, discovery: 'Ember Market hums softly under strings of light.' },
    { id: 'moss-garden', name: 'The Overgrown Garden', subtitle: 'A pocket of green that forgot the concrete', cx: -38, cz: -6, r: 14, discovery: 'You found the overgrown garden. The city breathes here.' },
    { id: 'cathedral-arcade', name: 'The Old Arcade', subtitle: 'A glass roof, old tile, and echoes of footsteps', cx: -8, cz: -28, r: 14, discovery: 'The old arcade keeps its stories under glass.' },
    { id: 'rooftop-garden', name: 'Rooftop Garden', subtitle: 'Laundry lines, potted trees, and the whole city below', cx: 28, cz: -30, r: 13, discovery: 'Up here the city feels gentle. The skyline is yours.' },
    { id: 'canal-corner', name: 'Canal Corner', subtitle: 'Water, reflections, and a quiet place to sit', cx: -42, cz: 32, r: 14, discovery: 'Canal Corner. The neon looks softer in the water.' },
    { id: 'back-alley', name: 'Miso Alley', subtitle: 'A narrow shortcut painted with light', cx: 10, cz: 34, r: 12, discovery: 'Miso Alley — tight, glowing, and full of secrets.' },
    { id: 'sky-bridge', name: 'The Sky Bridge', subtitle: 'A lantern bridge between two sleeping buildings', cx: 10, cz: -18, r: 10, discovery: 'The sky bridge sways just enough to feel alive.' },
    { id: 'sunset-perch', name: 'Sunset Perch', subtitle: 'The highest view, saved for last', cx: 52, cz: -12, r: 12, discovery: 'Sunset Perch. Every light in the city is a tiny hello.' },
  ];
  world.zones = zones;

  // ----- layout helpers -----
  function paveRect(x, z, w, d, kind, rx = 2, ry = 2) {
    const t = groundTexture(kind).clone();
    t.repeat.set(rx, ry); t.needsUpdate = true;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshLambertMaterial({ map: t }));
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.015, z);
    m.receiveShadow = true;
    groundGroup.add(m);
    return m;
  }

  // Street network (visual)
  paveRect(-8, 12, 120, 18, 'pavers', 12, 2.4);    // main east-west
  paveRect(-8, -18, 18, 86, 'pavers', 2.2, 10);     // main north-south
  paveRect(28, -10, 14, 66, 'pavers', 1.8, 7);      // market street
  paveRect(-40, 12, 20, 70, 'cobble', 2.2, 8);      // canal road
  paveRect(52, -6, 16, 90, 'pavers', 2, 9);         // east edge road
  paveRect(-8, 36, 90, 10, 'cobble', 9, 1.4);       // south alley road
  paveRect(-8, -44, 120, 12, 'pavers', 12, 1.5);    // north back road
  paveRect(-58, -10, 14, 90, 'cobble', 1.5, 9);     // far west

  // Wet reflections over main streets
  wetPatch(-8, 12, 96, 14, 'asphalt', 8, 2, 0.52);
  wetPatch(-8, -18, 12, 70, 'asphalt', 2, 8, 0.48);
  wetPatch(28, -10, 9, 52, 'asphalt', 1.5, 6, 0.44);
  wetPatch(-8, 36, 70, 7, 'asphalt', 6, 1, 0.4);

  // Plazas
  paveRect(-8, -28, 20, 18, 'plaza', 2.2, 2);       // arcade plaza
  paveRect(28, 10, 18, 16, 'market', 2.2, 2);        // market square
  paveRect(-40, 32, 14, 14, 'plaza', 1.6, 1.6);      // canal plaza
  paveRect(52, -12, 14, 14, 'plaza', 1.6, 1.6);      // sunset plaza
  paveRect(-38, -6, 22, 22, 'moss', 2.5, 2.5);       // garden ground
  paveRect(28, -30, 18, 18, 'roof', 2, 2);           // rooftop garden paving (on roof platform later)

  // ----- buildings -----
  // Each building: {x,z,w,d,h,wall,roof,windows,signs,shop,awning,extras}
  const buildings = [];

  function B(def) { buildings.push(def); return def; }

  // North row (behind arcade)
  B({ x: -42, z: -46, w: 16, d: 12, h: 18, wall: 'teal', roof: 'roof', win: true, shop: null, awning: null, roofProp: 'garden' });
  B({ x: -22, z: -48, w: 18, d: 12, h: 14, wall: 'plum', roof: 'roof', win: true, shop: null, awning: null });
  B({ x: 2, z: -50, w: 20, d: 14, h: 22, wall: 'concrete', roof: 'roof', win: true, shop: null, awning: null, roofProp: 'water' });
  B({ x: 28, z: -48, w: 16, d: 12, h: 16, wall: 'jade', roof: 'roof', win: true, shop: null });
  B({ x: 52, z: -48, w: 18, d: 14, h: 20, wall: 'brick', roof: 'roof', win: true, shop: null, roofProp: 'garden' });

  // Arcade flanks
  B({ x: -28, z: -28, w: 14, d: 16, h: 12, wall: 'cream', roof: 'roof', win: true, shop: 'books', shopSide: 'east', awning: ['#b86a4a', '#f0d8b8'] });
  B({ x: 12, z: -28, w: 14, d: 16, h: 11, wall: 'ochre', roof: 'roof', win: true, shop: 'tea', shopSide: 'west', awning: ['#3f6a63', '#e8d8b8'] });

  // East block around market / rooftop access
  B({ x: 46, z: -28, w: 12, d: 14, h: 10, wall: 'teal', roof: 'roof', win: true, shop: 'flowers', shopSide: 'south', awning: ['#6a8e6a', '#f2e6cc'] });
  B({ x: 48, z: 8, w: 14, d: 18, h: 13, wall: 'brick', roof: 'roof', win: true, shop: 'bakery', shopSide: 'west', awning: ['#c97a52', '#f5e5c8'] });
  B({ x: 48, z: 32, w: 14, d: 16, h: 16, wall: 'concrete', roof: 'roof', win: true, shop: null });
  B({ x: 28, z: 32, w: 16, d: 14, h: 12, wall: 'plum', roof: 'roof', win: true, shop: 'vinyl', shopSide: 'north', awning: ['#6a4f86', '#ecdcc8'] });

  // Market buildings
  B({ x: 14, z: 4, w: 10, d: 12, h: 9, wall: 'jade', roof: 'roof', win: true, shop: 'cafe', shopSide: 'south', awning: ['#8a5a3c', '#f2e2c4'] });
  B({ x: 40, z: -8, w: 10, d: 12, h: 11, wall: 'ochre', roof: 'roof', win: true, shop: 'tailor', shopSide: 'west', awning: ['#b56a7a', '#f0dcc8'] });

  // West side / canal
  B({ x: -58, z: 28, w: 14, d: 20, h: 14, wall: 'metal', roof: 'roof', win: true, shop: null });
  B({ x: -58, z: -2, w: 14, d: 18, h: 17, wall: 'concrete', roof: 'roof', win: true, shop: null, roofProp: 'laundry' });
  B({ x: -58, z: -28, w: 14, d: 18, h: 13, wall: 'teal', roof: 'roof', win: true, shop: null });
  B({ x: -28, z: 30, w: 12, d: 14, h: 10, wall: 'cream', roof: 'roof', win: true, shop: 'repair', shopSide: 'east', awning: ['#3f7a86', '#e6dcc8'] });

  // South row
  B({ x: -20, z: 50, w: 20, d: 12, h: 15, wall: 'brick', roof: 'roof', win: true, shop: null });
  B({ x: 6, z: 52, w: 18, d: 12, h: 13, wall: 'teal', roof: 'roof', win: true, shop: 'bar', shopSide: 'north', awning: ['#6a3f52', '#f2debe'] });
  B({ x: 30, z: 50, w: 16, d: 12, h: 18, wall: 'concrete', roof: 'roof', win: true, shop: null, roofProp: 'garden' });
  B({ x: 54, z: 52, w: 14, d: 12, h: 12, wall: 'jade', roof: 'roof', win: true, shop: null });

  // Dense inner block (creates alleyways)
  B({ x: -22, z: 6, w: 12, d: 18, h: 14, wall: 'plum', roof: 'roof', win: true, shop: 'noodles', shopSide: 'east', awning: ['#b8583a', '#f3e2bf'] });
  B({ x: -6, z: 0, w: 10, d: 10, h: 9, wall: 'wood', roof: 'roof', win: true, shop: 'arcade', shopSide: 'south', awning: ['#6a4fa8', '#f0dcca'] });
  B({ x: 8, z: 20, w: 10, d: 10, h: 11, wall: 'rust', roof: 'roof', win: true, shop: null });

  // Tall landmark towers for silhouette
  B({ x: 54, z: -10, w: 10, d: 10, h: 28, wall: 'metal', roof: 'roof', win: true, shop: null, roofProp: 'perch' });
  B({ x: -44, z: -26, w: 10, d: 10, h: 24, wall: 'concrete', roof: 'roof', win: true, shop: null, roofProp: 'perch2' });
  B({ x: 30, z: -6, w: 10, d: 10, h: 20, wall: 'plum', roof: 'roof', win: true, shop: null });

  function buildBuilding(def) {
    const { x, z, w, d, h, wall, shop, shopSide, awning } = def;
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    buildingGroup.add(g);

    // walls with windows
    const winRows = Math.max(2, Math.floor((h - 2.4) / 2.6));
    const winColsFront = Math.max(2, Math.floor((w - 1.6) / 2.2));
    const winColsSide = Math.max(2, Math.floor((d - 1.6) / 2.2));

    // Base shell: 4 walls as separate thin boxes so we can give each face a material
    const t = 0.45;
    const wallBaseMat = wallMat(wall, Math.max(1, w / 6), Math.max(1, h / 6));
    const wallSideMat = wallMat(wall, Math.max(1, d / 6), Math.max(1, h / 6));

    // solid core (for collision simplicity) + visual shell
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [wallSideMat, wallSideMat, darkMat, wallBaseMat, wallBaseMat, wallBaseMat]);
    // box material order: +x, -x, +y, -y, +z, -z
    // We want texture on sides; give each a clone with right repeat
    const mxp = wallMat(wall, Math.max(1, d / 5), Math.max(1, h / 5));
    const mxn = wallMat(wall, Math.max(1, d / 5), Math.max(1, h / 5));
    const mzp = wallMat(wall, Math.max(1, w / 5), Math.max(1, h / 5));
    const mzn = wallMat(wall, Math.max(1, w / 5), Math.max(1, h / 5));
    body.material = [mxp, mxn, darkMat, wallBaseMat, mzp, mzn];
    body.position.set(0, h / 2, 0);
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);
    addCollider(x - w / 2, x + w / 2, z - d / 2, z + d / 2, 0, h, h);

    // roof cap
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, 0.35, d + 0.4), groundMat('roof', Math.max(1, w / 5), Math.max(1, d / 5)));
    roof.position.set(0, h + 0.175, 0);
    roof.receiveShadow = true;
    roof.castShadow = true;
    g.add(roof);

    // parapet
    const parapetH = 0.75;
    const pm = darkMetal;
    const pr = (px, pz, pw, pd) => { const p = box(pw, parapetH, pd, pm, px, h + 0.35 + parapetH / 2, pz, g); p.castShadow = true; };
    pr(0, -d / 2 + 0.12, w + 0.4, 0.24);
    pr(0, d / 2 - 0.12, w + 0.4, 0.24);
    pr(-w / 2 + 0.12, 0, 0.24, d + 0.4);
    pr(w / 2 - 0.12, 0, 0.24, d + 0.4);

    // windows on each side
    addWindows(g, def, winRows, winColsFront, winColsSide);

    // shopfront
    if (shop && shopSide) addShopfront(g, def);

    // awning
    if (awning && shopSide) addAwning(g, def);

    // ledge/trim
    const trim = box(w + 0.5, 0.18, d + 0.5, lambert(0x1e2a30), 0, 2.8, 0, g);
    trim.castShadow = true; trim.receiveShadow = true;

    // roof details
    addRoofDetails(g, def);

    // side clutter (pipes / AC / cables anchors)
    addWallDetails(g, def);

    return g;
  }

  function addWindows(g, def, rows, colsFront, colsSide) {
    const { w, d, h, shop, shopSide } = def;
    const makeWin = (wx, wy, wz, rw, rh, rotY) => {
      const type = pick(WINDOW_TYPES);
      const t = windowTexture(type);
      const isDark = type === 'dark';
      const m = new THREE.MeshBasicMaterial({ map: t, toneMapped: false, transparent: false });
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(rw, rh), m);
      pane.position.set(wx, wy, wz);
      pane.rotation.y = rotY;
      g.add(pane);
      // frame
      const frameMat = lambert(0x151c20);
      const depth = 0.06;
      const ft = 0.06;
      if (Math.abs(Math.sin(rotY)) < 0.1) {
        // facing +/-Z
        const zOff = Math.cos(rotY) > 0 ? 0.02 : -0.02;
        const top = box(rw + ft * 2, ft, depth, frameMat, wx, wy + rh / 2, wz + zOff, g);
        const bot = box(rw + ft * 2, ft, depth, frameMat, wx, wy - rh / 2, wz + zOff, g);
        top.castShadow = false; bot.castShadow = false;
      } else {
        const xOff = Math.sin(rotY) > 0 ? 0.02 : -0.02;
        const top = box(depth, ft, rw + ft * 2, frameMat, wx + xOff, wy + rh / 2, wz, g);
        const bot = box(depth, ft, rw + ft * 2, frameMat, wx + xOff, wy - rh / 2, wz, g);
        top.castShadow = false; bot.castShadow = false;
      }
      // sill
      if (Math.abs(Math.sin(rotY)) < 0.1) {
        const zOff = Math.cos(rotY) > 0 ? 0.14 : -0.14;
        const sill = box(rw + 0.2, 0.08, 0.22, lambert(0x2b3338), wx, wy - rh / 2 - 0.04, wz + zOff, g);
        sill.castShadow = false;
      }
      return pane;
    };

    const marginY = 2.0;
    const availH = h - marginY - 1.2;
    for (let row = 0; row < rows; row++) {
      const wy = marginY + 1.1 + row * (availH / rows);
      // front (+z) and back (-z)
      for (let col = 0; col < colsFront; col++) {
        const wx = -w / 2 + 1.1 + col * ((w - 2.2) / Math.max(1, colsFront - 1));
        // skip shopfront area
        const isShopFront = shop && shopSide === 'south' && row === 0 && Math.abs(wx) < w * 0.32;
        const isShopBack = shop && shopSide === 'north' && row === 0 && Math.abs(wx) < w * 0.32;
        if (!isShopFront) makeWin(wx, wy, d / 2 + 0.03, 1.05, 1.55, 0);
        if (!isShopBack) makeWin(wx, wy, -d / 2 - 0.03, 1.05, 1.55, Math.PI);
      }
      // sides
      for (let col = 0; col < colsSide; col++) {
        const wz = -d / 2 + 1.1 + col * ((d - 2.2) / Math.max(1, colsSide - 1));
        const isShopEast = shop && shopSide === 'east' && row === 0 && Math.abs(wz) < d * 0.32;
        const isShopWest = shop && shopSide === 'west' && row === 0 && Math.abs(wz) < d * 0.32;
        if (!isShopEast) makeWin(w / 2 + 0.03, wy, wz, 1.05, 1.55, Math.PI / 2);
        if (!isShopWest) makeWin(-w / 2 - 0.03, wy, wz, 1.05, 1.55, -Math.PI / 2);
      }
    }
  }

  function addShopfront(g, def) {
    const { w, d, h, shop, shopSide } = def;
    const tex = shopTexture(shop);
    const frameMat = lambert(0x1a1f24);
    const sw = 3.4, sh = 2.5;
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
    const y = 1.55;
    let px = 0, pz = 0, ry = 0;
    if (shopSide === 'south') { pz = d / 2 + 0.04; ry = 0; }
    if (shopSide === 'north') { pz = -d / 2 - 0.04; ry = Math.PI; }
    if (shopSide === 'east') { px = w / 2 + 0.04; ry = Math.PI / 2; }
    if (shopSide === 'west') { px = -w / 2 - 0.04; ry = -Math.PI / 2; }
    panel.position.set(px, y, pz); panel.rotation.y = ry;
    g.add(panel);
    // frame around it
    if (shopSide === 'south' || shopSide === 'north') {
      const zOff = shopSide === 'south' ? 0.02 : -0.02;
      box(sw + 0.25, 0.12, 0.16, frameMat, px, y + sh / 2 + 0.06, pz + zOff, g).castShadow = false;
      box(sw + 0.25, 0.18, 0.22, frameMat, px, y - sh / 2 - 0.06, pz + zOff, g).castShadow = false;
      box(0.12, sh + 0.2, 0.16, frameMat, px - sw / 2 - 0.06, y, pz + zOff, g).castShadow = false;
      box(0.12, sh + 0.2, 0.16, frameMat, px + sw / 2 + 0.06, y, pz + zOff, g).castShadow = false;
    } else {
      const xOff = shopSide === 'east' ? 0.02 : -0.02;
      box(0.16, 0.12, sw + 0.25, frameMat, px + xOff, y + sh / 2 + 0.06, pz, g).castShadow = false;
      box(0.22, 0.18, sw + 0.25, frameMat, px + xOff, y - sh / 2 - 0.06, pz, g).castShadow = false;
    }
    // ground spill light decal
    const spill = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 2.2), new THREE.MeshBasicMaterial({ color: 0xffc88a, transparent: true, opacity: 0.13, blending: THREE.AdditiveBlending, depthWrite: false }));
    spill.rotation.x = -Math.PI / 2;
    const out = 1.4;
    if (shopSide === 'south') spill.position.set(px, 0.03, pz + out);
    if (shopSide === 'north') spill.position.set(px, 0.03, pz - out);
    if (shopSide === 'east') spill.position.set(px + out, 0.03, pz);
    if (shopSide === 'west') spill.position.set(px - out, 0.03, pz);
    g.add(spill);

    // small hanging shop sign
    const signY = 3.3;
    const sign = makeShopSign(shop);
    if (shopSide === 'south') { sign.group.position.set(px, signY, pz + 0.52); sign.group.rotation.y = 0; }
    if (shopSide === 'north') { sign.group.position.set(px, signY, pz - 0.52); sign.group.rotation.y = Math.PI; }
    if (shopSide === 'east') { sign.group.position.set(px + 0.52, signY, pz); sign.group.rotation.y = Math.PI / 2; }
    if (shopSide === 'west') { sign.group.position.set(px - 0.52, signY, pz); sign.group.rotation.y = -Math.PI / 2; }
    g.add(sign.group);
    world.neonSigns.push(sign);
  }

  function addAwning(g, def) {
    const { w, d, shopSide, awning } = def;
    const [c1, c2] = awning || ['#8a4f3a', '#ecdcc2'];
    const tex = awningTexture(c1, c2);
    const aw = 3.8, ad = 1.3;
    const matAw = new THREE.MeshLambertMaterial({ map: tex, side: THREE.DoubleSide });
    const geo = new THREE.BoxGeometry(aw, 0.12, ad);
    const mesh = new THREE.Mesh(geo, matAw);
    mesh.castShadow = true;
    const y = 2.95;
    let px = 0, pz = 0, ry = 0;
    if (shopSide === 'south') { pz = d / 2 + ad / 2 - 0.05; ry = 0; mesh.rotation.x = -0.18; }
    if (shopSide === 'north') { pz = -d / 2 - ad / 2 + 0.05; ry = 0; mesh.rotation.x = 0.18; }
    if (shopSide === 'east') { px = w / 2 + ad / 2 - 0.05; ry = Math.PI / 2; mesh.rotation.z = 0.18; }
    if (shopSide === 'west') { px = -w / 2 - ad / 2 + 0.05; ry = Math.PI / 2; mesh.rotation.z = -0.18; }
    mesh.position.set(px, y, pz); mesh.rotation.y = ry;
    g.add(mesh);
    // front valance
    const val = new THREE.Mesh(new THREE.PlaneGeometry(aw, 0.32), matAw);
    val.position.set(px, y - 0.26, pz + (shopSide === 'south' ? ad / 2 : shopSide === 'north' ? -ad / 2 : 0));
    if (shopSide === 'east') val.position.set(px + ad / 2, y - 0.26, pz);
    if (shopSide === 'west') val.position.set(px - ad / 2, y - 0.26, pz);
    val.rotation.y = ry;
    g.add(val);
  }

  function makeShopSign(type) {
    const labels = {
      cafe: { t: 'CAFE MOKA', c: '#ffcc86', sub: 'coffee & rain' },
      books: { t: 'BOOK NOOK', c: '#ffdca8', sub: 'used & loved' },
      noodles: { t: 'NOODLE BAR', c: '#ffb06a', sub: 'steam & spice' },
      flowers: { t: 'BLOOM', c: '#ffc0d0', sub: 'flower shop' },
      tea: { t: 'TEA HOUSE', c: '#d5f0c8', sub: 'quiet cups' },
      vinyl: { t: 'VINYL', c: '#ff9ad0', sub: 'records' },
      repair: { t: 'REPAIR', c: '#8ff0e6', sub: 'parts & bots' },
      bakery: { t: 'BAKERY', c: '#ffe0a8', sub: 'fresh daily' },
      arcade: { t: 'ARCADE', c: '#9ff6ef', sub: 'play' },
      tailor: { t: 'TAILOR', c: '#ffc2d4', sub: 'stitch & mend' },
      bar: { t: 'LAST POUR', c: '#ffd28a', sub: 'bar' },
    };
    const info = labels[type] || { t: type.toUpperCase(), c: '#ffdca8', sub: '' };
    const c = makeCanvas(256, 96);
    const x = c.getContext('2d');
    x.clearRect(0, 0, 256, 96);
    // no background: transparent, just glowing text
    x.font = 'bold 38px "Trebuchet MS", "Lato", sans-serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.shadowColor = info.c;
    x.shadowBlur = 28;
    x.fillStyle = info.c;
    x.fillText(info.t, 128, 42);
    x.shadowBlur = 10;
    x.fillStyle = '#fff6e6';
    x.fillText(info.t, 128, 42);
    x.shadowBlur = 0;
    x.font = '16px "Georgia", serif';
    x.fillStyle = 'rgba(255,235,210,0.8)';
    x.fillText(info.sub, 128, 74);
    const tex = canvasTexture(c, { srgb: true, mipmaps: false });
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false, side: THREE.DoubleSide });
    const geo = new THREE.PlaneGeometry(1.8, 0.68);
    const mesh = new THREE.Mesh(geo, mat);
    const group = new THREE.Group();
    group.add(mesh);
    // backing glow
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 0.9), new THREE.MeshBasicMaterial({ color: new THREE.Color(info.c), transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    glow.position.z = -0.01;
    group.add(glow);
    return { group, mesh, mat, color: new THREE.Color(info.c), baseOpacity: 1, phase: R() * TAU };
  }

  function addRoofDetails(g, def) {
    const { w, d, h, roofProp } = def;
    // AC units / vents
    const count = 1 + Math.floor(R() * 3);
    for (let i = 0; i < count; i++) {
      const ax = (R() - 0.5) * (w - 2.2);
      const az = (R() - 0.5) * (d - 2.2);
      addStaticBox(1.1, 0.7, 0.9, lambert(0x6a757c), ax, h + 0.35 + 0.35, az, g, true);
      // fan grille
      const fan = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.05, 12), lambert(0x3a4448));
      fan.rotation.x = Math.PI / 2;
      fan.position.set(ax, h + 0.85, az + 0.46);
      g.add(fan);
    }

    if (roofProp === 'garden') makeRoofGarden(g, w, d, h);
    if (roofProp === 'water') makeWaterTank(g, w, d, h);
    if (roofProp === 'laundry') makeLaundry(g, w, d, h);
    if (roofProp === 'perch' || roofProp === 'perch2') makePerch(g, w, d, h, roofProp === 'perch');
  }

  function makeRoofGarden(g, w, d, h) {
    // planter boxes
    const boxMat = lambert(0x6a4a38);
    const soilMat = lambert(0x3f2f24);
    const positions = [
      [-w * 0.25, -d * 0.25], [w * 0.25, -d * 0.25], [-w * 0.25, d * 0.25], [w * 0.25, d * 0.25], [0, 0]
    ];
    positions.slice(0, 3 + Math.floor(R() * 2)).forEach(([px, pz], i) => {
      const bw = 1.6 + R() * 0.8, bd = 0.9 + R() * 0.5;
      box(bw, 0.45, bd, boxMat, px, h + 0.35 + 0.225, pz, g).receiveShadow = true;
      box(bw - 0.12, 0.08, bd - 0.12, soilMat, px, h + 0.35 + 0.47, pz, g).castShadow = false;
      addShrub(g, px, h + 0.35 + 0.5, pz, 0.7 + R() * 0.5);
      if (R() > 0.5) addTallPlant(g, px + (R() - 0.5) * 0.4, h + 0.35 + 0.5, pz + (R() - 0.5) * 0.2, 0.9 + R() * 0.6);
    });
    // small bench
    addBench(g, -w * 0.1, h + 0.35, d * 0.28, 0);
    // string lights
    addStringLights(g, -w / 2 + 0.8, h + 2.2, -d / 2 + 0.8, w / 2 - 0.8, h + 2.0, d / 2 - 0.8, 10, 0xffd89a);
  }

  function makeWaterTank(g, w, d, h) {
    const tx = (R() - 0.5) * (w * 0.3);
    const tz = (R() - 0.5) * (d * 0.3);
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 1.8, 14), standard(0x6a7a82, { roughness: 0.5, metalness: 0.4 }));
    tank.position.set(tx, h + 0.35 + 0.9, tz);
    tank.castShadow = true; tank.receiveShadow = true; g.add(tank);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.12, 14), standard(0x59666d, { roughness: 0.5, metalness: 0.4 }));
    lid.position.set(tx, h + 0.35 + 1.86, tz); g.add(lid);
    // legs
    for (const [dx, dz] of [[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]]) {
      cyl(0.06, 0.06, 0.6, 6, ironMat, tx + dx, h + 0.35 + 0.3, tz + dz, g);
    }
    addCollider(g.parent ? 0 : 0, 0, 0, 0, 0, 0, 0); // no-op placeholder; tank collision handled by bbox below
    addStaticBox(2.5, 1.8, 2.5, new THREE.MeshBasicMaterial({ visible: false }), tx, h + 0.35 + 0.9, tz, g, true);
    // hide helper box
    g.children[g.children.length - 1].visible = false;
  }

  function makeLaundry(g, w, d, h) {
    const y = h + 2.3;
    for (const side of [-1, 1]) {
      const pole = cyl(0.05, 0.06, 2.0, 6, ironMat, side * (w * 0.28), h + 0.35 + 1.0, 0, g);
    }
    const lineMat = new THREE.LineBasicMaterial({ color: 0x88949a, transparent: true, opacity: 0.6 });
    for (let i = 0; i < 2; i++) {
      const lz = -d * 0.15 + i * d * 0.3;
      const pts = [new THREE.Vector3(-w * 0.28, y, lz), new THREE.Vector3(0, y - 0.25, lz), new THREE.Vector3(w * 0.28, y, lz)];
      g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lineMat));
      // hanging cloths
      for (let k = 0; k < 4; k++) {
        const t = 0.15 + k * 0.2;
        const px = -w * 0.28 + t * (w * 0.56);
        const py = y - Math.sin(t * Math.PI) * 0.25;
        const cloth = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.55), new THREE.MeshLambertMaterial({ color: pick([0xf2e6d0, 0xd8a0a8, 0x98c8c2, 0xe8c888, 0xb8b0d8]), side: THREE.DoubleSide }));
        cloth.position.set(px, py - 0.32, lz);
        cloth.rotation.y = R() * 0.4;
        cloth.rotation.x = 0.05;
        g.add(cloth);
      }
    }
  }

  function makePerch(g, w, d, h, main) {
    // A small accessible lookout on a tall tower
    const py = h + 0.35;
    // railing
    const railMat = ironMat;
    const postH = 1.0;
    for (const [px, pz] of [[-w / 2 + 0.3, -d / 2 + 0.3], [w / 2 - 0.3, -d / 2 + 0.3], [-w / 2 + 0.3, d / 2 - 0.3], [w / 2 - 0.3, d / 2 - 0.3]]) {
      cyl(0.04, 0.04, postH, 6, railMat, px, py + postH / 2, pz, g);
    }
    // rail bars
    box(w - 0.4, 0.05, 0.05, railMat, 0, py + postH, -d / 2 + 0.3, g).castShadow = false;
    box(w - 0.4, 0.05, 0.05, railMat, 0, py + postH, d / 2 - 0.3, g).castShadow = false;
    box(0.05, 0.05, d - 0.4, railMat, -w / 2 + 0.3, py + postH, 0, g).castShadow = false;
    box(0.05, 0.05, d - 0.4, railMat, w / 2 - 0.3, py + postH, 0, g).castShadow = false;
    // bench
    addBench(g, 0, py, d * 0.15, Math.PI);
    // potted plant
    addPottedPlant(g, -w * 0.2, py, -d * 0.15, 1.0);
    // lantern
    addLantern(g, w * 0.2, py, -d * 0.15, 1.8, 0xffd49a, 1.2);
    // small vista marker
    if (main) {
      world.anchors.sunsetPerch = new THREE.Vector3(g.position.x, py, g.position.z);
    }
  }

  function addWallDetails(g, def) {
    const { w, d, h } = def;
    // vertical pipe
    if (R() > 0.4) {
      const side = R() > 0.5 ? 1 : -1;
      const px = side * (w / 2 + 0.08);
      const pz = (R() - 0.5) * d * 0.5;
      cyl(0.07, 0.07, h, 6, ironMat, px, h / 2, pz, g);
    }
    // small wall-mounted lamp near shopfronts
  }

  // ----- props -----
  function addBench(parent, x, y, z, ry = 0) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    parent.add(g);
    box(1.4, 0.1, 0.55, woodMat, 0, 0.45, 0, g).castShadow = true;
    box(1.4, 0.55, 0.08, woodMat, 0, 0.72, -0.22, g).castShadow = true;
    for (const sx of [-0.55, 0.55]) {
      box(0.08, 0.45, 0.5, darkMetal, sx, 0.225, 0, g).castShadow = true;
      box(0.08, 0.72, 0.08, darkMetal, sx, 0.36, -0.22, g).castShadow = true;
    }
    return g;
  }

  function addCrate(parent, x, y, z, s = 1) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = R() * 0.5;
    parent.add(g);
    const m = box(0.8 * s, 0.7 * s, 0.8 * s, woodMat, 0, 0.35 * s, 0, g);
    // slats
    box(0.84 * s, 0.06 * s, 0.84 * s, woodDark, 0, 0.12 * s, 0, g).castShadow = false;
    box(0.84 * s, 0.06 * s, 0.84 * s, woodDark, 0, 0.58 * s, 0, g).castShadow = false;
    addCollider(x - 0.42 * s, x + 0.42 * s, z - 0.42 * s, z + 0.42 * s, y, y + 0.7 * s, y + 0.7 * s);
    return g;
  }

  function addDumpster(parent, x, y, z, ry = 0) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g);
    box(1.8, 1.0, 1.0, standard(0x3e6a58, { roughness: 0.7, metalness: 0.25 }), 0, 0.5, 0, g);
    box(1.84, 0.08, 1.04, standard(0x345a4a, { roughness: 0.7, metalness: 0.25 }), 0, 1.04, 0, g);
    // wheels
    for (const sx of [-0.7, 0.7]) for (const sz of [-0.38, 0.38]) cyl(0.1, 0.1, 0.08, 8, lambert(0x1a1e22), sx, 0.1, sz, g).rotation.x = Math.PI / 2;
    addCollider(x - 0.95, x + 0.95, z - 0.55, z + 0.55, y, y + 1.05, y + 1.05);
    return g;
  }

  function addTrashCan(parent, x, y, z) {
    cyl(0.28, 0.24, 0.7, 10, standard(0x556068, { roughness: 0.6, metalness: 0.4 }), x, y + 0.35, z, parent);
    cyl(0.32, 0.32, 0.06, 10, standard(0x4a555d, { roughness: 0.6, metalness: 0.4 }), x, y + 0.73, z, parent);
    addCollider(x - 0.32, x + 0.32, z - 0.32, z + 0.32, y, y + 0.75, y + 0.75);
  }

  function addStreetLamp(parent, x, y, z, color = 0xffcc88) {
    const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
    cyl(0.07, 0.09, 3.4, 8, ironMat, 0, 1.7, 0, g);
    cyl(0.05, 0.05, 0.8, 8, ironMat, 0.35, 3.25, 0, g).rotation.z = -Math.PI / 2;
    // lamp head
    box(0.5, 0.18, 0.32, ironMat, 0.78, 3.25, 0, g);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 10), new THREE.MeshBasicMaterial({ color }));
    bulb.position.set(0.78, 3.16, 0); g.add(bulb);
    // glow cone
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.95, 2.8, 16, 1, true), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.06, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    cone.position.set(0.78, 1.65, 0);
    g.add(cone);
    // ground pool
    const pool = new THREE.Mesh(new THREE.CircleGeometry(1.5, 20), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.1, blending: THREE.AdditiveBlending, depthWrite: false }));
    pool.rotation.x = -Math.PI / 2; pool.position.set(0.78, 0.03, 0);
    g.add(pool);
    addCollider(x - 0.12, x + 0.12, z - 0.12, z + 0.12, y, y + 3.4, y + 3.4);
    world.lanterns.push({ mesh: bulb, cone, pool, color: new THREE.Color(color), phase: R() * TAU, base: 0.95 + R() * 0.1 });
    return g;
  }

  function addLantern(parent, x, y, z, h = 1.8, color = 0xffd49a, intensity = 1) {
    const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
    cyl(0.04, 0.05, h, 6, ironMat, 0, h / 2, 0, g);
    // paper lantern
    const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 10), new THREE.MeshBasicMaterial({ color }));
    lantern.position.set(0, h - 0.15, 0); lantern.scale.y = 1.25; g.add(lantern);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.08, 8), lambert(0x2a1a12));
    cap.position.set(0, h + 0.12, 0); g.add(cap);
    const glow = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 10), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.08 * intensity, blending: THREE.AdditiveBlending, depthWrite: false }));
    glow.position.copy(lantern.position); g.add(glow);
    world.lanterns.push({ mesh: lantern, cone: glow, pool: null, color: new THREE.Color(color), phase: R() * TAU, base: 0.9 + R() * 0.15 });
    return g;
  }

  function addHangingLantern(parent, x, y, z, color = 0xffc87a) {
    const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.5, 4), lambert(0x333333));
    cord.position.y = -0.25; g.add(cord);
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.28, 8), new THREE.MeshBasicMaterial({ color }));
    lamp.position.y = -0.62; g.add(lamp);
    const glow = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 10), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.08, blending: THREE.AdditiveBlending, depthWrite: false }));
    glow.position.y = -0.62; g.add(glow);
    world.lanterns.push({ mesh: lamp, cone: glow, pool: null, color: new THREE.Color(color), phase: R() * TAU, base: 0.9 + R() * 0.2 });
    return g;
  }
  // expose for building calls
  function addLanternSimple(x, y, z) { addLantern(propGroup, x, y, z, 2.1, 0xffd49a, 1.0); }

  function addPottedPlant(parent, x, y, z, scale = 1) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(scale); parent.add(g);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.2, 0.42, 10), lambert(0xa05a3e));
    pot.position.y = 0.21; pot.castShadow = true; pot.receiveShadow = true; g.add(pot);
    box(0.62, 0.06, 0.62, lambert(0x8a4a34), 0, 0.43, 0, g).castShadow = false;
    addShrub(g, 0, 0.42, 0, 0.8);
    return g;
  }

  function addShrub(parent, x, y, z, s = 1) {
    const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
    const greens = [0x4f7a4a, 0x6a8e56, 0x3e6a48, 0x5f8558];
    for (let i = 0; i < 5; i++) {
      const blob = new THREE.Mesh(new THREE.SphereGeometry((0.28 + R() * 0.2) * s, 7, 6), lambert(pick(greens)));
      blob.position.set((R() - 0.5) * 0.45 * s, (0.22 + R() * 0.28) * s, (R() - 0.5) * 0.45 * s);
      blob.castShadow = true; blob.receiveShadow = true;
      g.add(blob);
    }
    // a tiny flower or two
    if (R() > 0.5) {
      for (let i = 0; i < 3; i++) {
        const fl = new THREE.Mesh(new THREE.SphereGeometry(0.05 * s, 5, 5), basic(pick([0xffb3c8, 0xffd28a, 0xfff0c8, 0xd8a8ff])));
        fl.position.set((R() - 0.5) * 0.5 * s, (0.45 + R() * 0.2) * s, (R() - 0.5) * 0.5 * s);
        g.add(fl);
      }
    }
    return g;
  }

  function addTallPlant(parent, x, y, z, s = 1) {
    const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
    const stalkMat = lambert(0x4a6a3d);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * TAU + R() * 0.5;
      const h = (0.8 + R() * 0.8) * s;
      const leaf = new THREE.Mesh(new THREE.PlaneGeometry(0.22 * s, h), new THREE.MeshLambertMaterial({ color: pick([0x557a46, 0x6e9258, 0x446a42]), side: THREE.DoubleSide }));
      leaf.position.set(Math.cos(a) * 0.08 * s, h / 2, Math.sin(a) * 0.08 * s);
      leaf.rotation.y = a;
      leaf.rotation.x = -0.35 - R() * 0.4;
      leaf.rotation.z = (R() - 0.5) * 0.3;
      g.add(leaf);
    }
    return g;
  }

  function addTree(parent, x, y, z, s = 1) {
    const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
    const trunkH = (1.8 + R() * 0.8) * s;
    const trunk = cyl(0.12 * s, 0.18 * s, trunkH, 7, lambert(0x5e4332), 0, trunkH / 2, 0, g);
    const greens = [0x5f8a54, 0x4f7a4a, 0x6f9860, 0x3f6a45];
    for (let i = 0; i < 7; i++) {
      const blob = new THREE.Mesh(new THREE.SphereGeometry((0.55 + R() * 0.45) * s, 7, 6), lambert(pick(greens)));
      const a = R() * TAU, r = R() * 0.5 * s;
      blob.position.set(Math.cos(a) * r, trunkH + (0.2 + R() * 0.7) * s, Math.sin(a) * r);
      blob.castShadow = true; blob.receiveShadow = true;
      g.add(blob);
    }
    addCollider(x - 0.35 * s, x + 0.35 * s, z - 0.35 * s, z + 0.35 * s, y, y + trunkH, y + trunkH);
    return g;
  }

  function addVine(parent, x, y, z, h = 3, side = 1) {
    const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
    for (let i = 0; i < 18; i++) {
      const t = i / 17;
      const leaf = new THREE.Mesh(new THREE.PlaneGeometry(0.18 + R() * 0.16, 0.28 + R() * 0.2), new THREE.MeshLambertMaterial({ color: pick([0x557a46, 0x6e9258, 0x3f6a42, 0x7a9a5a]), side: THREE.DoubleSide }));
      leaf.position.set((R() - 0.5) * 0.5 + side * 0.08, -t * h, (R() - 0.5) * 0.3);
      leaf.rotation.set(R() * 0.6, R() * TAU, R() * 0.5);
      g.add(leaf);
    }
    return g;
  }

  function addHangingPlanter(parent, x, y, z) {
    const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
    box(0.9, 0.08, 0.28, woodDark, 0, 0, 0, g).castShadow = false;
    box(0.9, 0.25, 0.28, lambert(0x6e4a38), 0, -0.16, 0, g).castShadow = false;
    for (let i = 0; i < 5; i++) {
      const leaf = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.5 + R() * 0.45), new THREE.MeshLambertMaterial({ color: pick([0x5f8a52, 0x7ea86a, 0x446a3f]), side: THREE.DoubleSide }));
      leaf.position.set(-0.3 + i * 0.15, -0.5 - R() * 0.3, (R() - 0.5) * 0.16);
      leaf.rotation.x = 0.2 + R() * 0.3;
      leaf.rotation.z = (R() - 0.5) * 0.5;
      g.add(leaf);
    }
    return g;
  }


  // ----- build all buildings -----
  buildings.forEach(buildBuilding);

  // ----- special structures -----
  buildArcade();
  buildCanal();
  buildMarketStalls();
  buildRooftopGarden();
  buildSkyBridge();
  buildSunsetStairs();
  buildAlleyDetails();
  buildStreetDetails();
  buildCats();
  buildBirds();
  buildRain();
  buildSteam();
  buildAmbientWhispers();

  // ----- Sunset stairs / perch climb -----
  function buildSunsetStairs() {
    // A stair stack on the side of the sunset tower (54,-10,h28) leading to a mid platform at 10.5 and then to roof.
    // Tower footprint approx x:49..59, z:-15..-5, h:28.
    // Mid platform at y=10.5 attached to west face.
    const tx = 54, tz = -10;
    const platY = 10.5;
    box(5.5, 0.35, 5.5, groundMat('roof', 1, 1), tx - 5.2, platY, tz, buildingGroup).receiveShadow = true;
    addCollider(tx - 7.9, tx - 2.5, tz - 2.75, tz + 2.75, platY - 0.1, platY + 0.2, platY + 0.2);
    // stairs from ground up to mid platform (on south side of that platform)
    buildStairs(tx - 6.2, 0, tz + 5.2, 2.4, platY, 7.2, 16, 0);
    // guard rails on platform
    for (const [px, pz, pw, pd] of [
      [tx - 7.9, tz, 0.05, 5.3], [tx - 5.2, tz - 2.65, 5.4, 0.05], [tx - 5.2, tz + 2.65, 2.0, 0.05]
    ]) {
      box(pw, 0.05, pd, ironMat, px, platY + 1.0, pz, propGroup).castShadow = false;
    }
    for (const [px, pz] of [[tx - 7.9, tz - 2.4], [tx - 7.9, tz], [tx - 7.9, tz + 2.4], [tx - 3.0, tz - 2.4]]) {
      cyl(0.04, 0.04, 1.0, 6, ironMat, px, platY + 0.7, pz, propGroup);
    }
    // ladder/stairs from mid platform to tower roof (28)
    buildStairs(tx - 2.8, platY, tz - 4.8, 2.2, 28 - platY, 8.5, 22, Math.PI);
    // top platform extension already exists as tower roof (28). Add a nicer perch there.
    addBench(propGroup, tx - 2.2, 28.35, tz - 2.2, Math.PI * 0.75);
    addPottedPlant(propGroup, tx + 2.5, 28.35, tz + 2.5, 1.0);
    addLantern(propGroup, tx - 3.0, 28.35, tz + 2.5, 1.8, 0xffd4a0, 1.4);
    // neon "LOOK UP" / vista marker
    const vistaSign = makeNeonTextSign('SUNSET PERCH', '#ffcc8a', 2.2, 0.6);
    vistaSign.group.position.set(tx - 4.8, platY + 2.3, tz);
    vistaSign.group.rotation.y = Math.PI / 2;
    propGroup.add(vistaSign.group); world.neonSigns.push(vistaSign);
    world.anchors.sunsetPerch = new THREE.Vector3(tx - 2, 28.35, tz);
  }

  // ----- Alley details -----
  function buildAlleyDetails() {
    // Miso Alley: narrow passage around (10, 34)
    addDumpster(propGroup, 7.5, 0, 28, 0.2);
    addCrate(propGroup, 5.2, 0, 29.5, 1.0);
    addCrate(propGroup, 5.8, 0.7, 29.3, 0.7);
    addTrashCan(propGroup, 9.5, 0, 27.5);
    addTrashCan(propGroup, 13.5, 0, 42.0);
    // steam vent near noodle shop
    world.steam.push(makeSteamEmitter(-16.5, 3.2, 6.4, 0.7));
    world.steam.push(makeSteamEmitter(7.2, 3.2, 45.5, 0.5)); // bar back
    // hanging bulbs across alley
    addStringLights(propGroup, -16.2, 4.2, 2, -16.2, 3.9, 16, 7, 0xffd6a0);
    addStringLights(propGroup, 2, 4.6, 36, 18, 4.2, 36, 8, 0xffc890);
    // alley wall posters / boards (simple emissive panels)
    addPosterPanel(-15.4, 2.2, 11.5, Math.PI / 2, 'noodles');
    addPosterPanel(18.2, 2.0, 29.0, -Math.PI / 2, 'vinyl');
    // pipes and clutter
    addTrashCan(propGroup, -15.0, 0, 20.0);
    addCrate(propGroup, -14.5, 0, 22.0, 0.9);
    // cat on crate
    world.anchors.alleyCat = new THREE.Vector3(5.8, 1.25, 29.3);
  }

  function addPosterPanel(x, y, z, ry, kind) {
    const tex = shutterTexture(); // reuse for now as a gritty poster/shutter surface
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.2), new THREE.MeshLambertMaterial({ map: tex }));
    m.position.set(x, y, z); m.rotation.y = ry; propGroup.add(m);
  }

  // ----- Street details -----
  function buildStreetDetails() {
    // Lamps
    const lampPositions = [
      [-18, 4.5, 0xffd4a0], [-2, 4.5, 0xffd4a0], [14, 4.5, 0xffd4a0],
      [-2, 20.5, 0xffd4a0], [14, 20.5, 0xffd4a0], [-30, 4.5, 0xffcfa0],
      [42, 4.5, 0xffd6a8], [42, 20.5, 0xffd6a8], [-42, 20, 0xffddb0],
      [-42, -10, 0xffddb0], [56, -36, 0xffd4a0], [-8, -40, 0xffd8aa],
      [18, -40, 0xffd8aa], [-30, -40, 0xffd8aa]
    ];
    lampPositions.forEach(([x, z, c]) => addStreetLamp(propGroup, x, 0, z, c));

    // Benches
    addBench(propGroup, -8, 0, 20, 0);
    addBench(propGroup, -30, 0, -4, Math.PI / 2);
    addBench(propGroup, 18, 0, -40, 0);
    addBench(propGroup, 56, 0, -20, Math.PI / 2);
    addBench(propGroup, -56, 0, 14, Math.PI / 2);

    // Crates / clutter clusters
    addCrate(propGroup, -32, 0, 20, 1.0); addCrate(propGroup, -31.2, 0, 20.9, 0.75);
    addCrate(propGroup, 36, 0, 24, 1.0); addTrashCan(propGroup, 37.2, 0, 23.5);
    addDumpster(propGroup, -52, 0, -16, Math.PI / 2);
    addTrashCan(propGroup, -52, 0, -12.5);
    addCrate(propGroup, 60, 0, -32, 1); addCrate(propGroup, 60.8, 0, -31.2, 0.8);

    // Potted plants and trees in plaza/garden/street edges
    addTree(propGroup, -34, 0, -10, 1.1);
    addTree(propGroup, -44, 0, -2, 0.9);
    addTree(propGroup, -40, 0, -16, 1.0);
    addShrub(propGroup, -36, 0, 2, 1.2);
    addShrub(propGroup, -46, 0, -10, 1.0);
    addTallPlant(propGroup, -32, 0, -2, 1.3);
    addTallPlant(propGroup, -48, 0, 4, 1.1);
    // a little overgrown patch around the garden
    for (let i = 0; i < 18; i++) {
      const a = R() * TAU, r = 4 + R() * 7;
      const gx = -38 + Math.cos(a) * r, gz = -6 + Math.sin(a) * r;
      if (R() > 0.5) addShrub(propGroup, gx, 0, gz, 0.6 + R() * 0.8);
      else addTallPlant(propGroup, gx, 0, gz, 0.7 + R() * 0.7);
    }
    // trees around canal
    addTree(propGroup, -34, 0, 24, 0.9);
    addTree(propGroup, -52, 0, 40, 1.0);
    addShrub(propGroup, -50, 0, 24, 1.1);

    // Vending machine / kiosk
    addVendingMachine(20, 0, 17, -Math.PI / 2);
    addVendingMachine(-54, 0, 12, Math.PI / 2);

    // Lantern strings across main street
    addStringLights(propGroup, -20, 5.2, 3.5, 20, 4.8, 3.5, 14, 0xffd89a);
    addStringLights(propGroup, -20, 5.0, 20.5, 20, 5.3, 20.5, 14, 0xffe0a0);
    addStringLights(propGroup, -46, 4.6, 24, -34, 4.4, 24, 6, 0xffc890);

    // Extra neon signs / wall lights
    addWallNeon(-22.4, 5.2, -8, Math.PI / 2, 'OPEN', '#ffb86a');
    addWallNeon(14.4, 5.0, 9.8, -Math.PI / 2, '24H', '#7feee4');
    addWallNeon(-5.0, 5.8, 42.2, 0, '夜', '#ff86aa');
    addWallNeon(55.2, 5.5, -20, -Math.PI / 2, 'HOTEL', '#ffd090');

    // Big vertical sign on tall building
    const vert = makeNeonTextSign('ネオン', '#ff7fa8', 1.0, 2.8);
    vert.group.position.set(60.2, 10, -10);
    vert.group.rotation.y = -Math.PI / 2;
    propGroup.add(vert.group); world.neonSigns.push(vert);

    const vert2 = makeNeonTextSign('夜市', '#79efe3', 1.0, 2.2);
    vert2.group.position.set(-60.2, 8, 28);
    vert2.group.rotation.y = Math.PI / 2;
    propGroup.add(vert2.group); world.neonSigns.push(vert2);

    // Rooftop antenna / water towers silhouettes extras
    addRooftopAntenna(2, 22, -50);
    addRooftopAntenna(52, 20, -48);
    addRooftopAntenna(-44, 24, -26);

    // Hanging cable lines across streets
    addCable(new THREE.Vector3(-28, 8.5, 3.5), new THREE.Vector3(-16, 7.8, 3.5));
    addCable(new THREE.Vector3(14, 9.5, 3.5), new THREE.Vector3(22, 8.8, 3.5));
    addCable(new THREE.Vector3(3, 10.5, -18), new THREE.Vector3(13, 10.0, -18));
    addCable(new THREE.Vector3(-6, 8.0, 22), new THREE.Vector3(8, 7.4, 22));

    // Fire escape / stair hint on one building (visual)
    addFireEscape(20.3, 0, 4.2, 9);

    // Scattered puddle decals
    for (let i = 0; i < 20; i++) {
      const px = (R() - 0.5) * 100;
      const pz = (R() - 0.5) * 100;
      // keep puddles near roads
      if (Math.abs(pz - 12) < 12 || Math.abs(px + 8) < 14 || Math.abs(pz - 36) < 10 || Math.abs(px - 28) < 12) {
        const pw = 1.2 + R() * 2.6, pd = 0.8 + R() * 1.8;
        const puddle = new THREE.Mesh(new THREE.CircleGeometry(1, 18), new THREE.MeshStandardMaterial({ color: 0x7fb0be, roughness: 0.08, metalness: 0.22, transparent: true, opacity: 0.28 }));
        puddle.rotation.x = -Math.PI / 2;
        puddle.rotation.z = R() * TAU;
        puddle.scale.set(pw, pd, 1);
        puddle.position.set(px, 0.026, pz);
        groundGroup.add(puddle);
      }
    }
  }

  function addVendingMachine(x, y, z, ry) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; propGroup.add(g);
    const bodyMat = lambert(0x2f6a72);
    box(1.0, 1.9, 0.75, bodyMat, 0, 0.95, 0, g);
    // display window
    const disp = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 1.1), new THREE.MeshBasicMaterial({ color: 0xd8f6ff, transparent: true, opacity: 0.7 }));
    disp.position.set(0, 1.1, 0.38); g.add(disp);
    // glow
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.6), new THREE.MeshBasicMaterial({ color: 0x7ff2e8, transparent: true, opacity: 0.08, blending: THREE.AdditiveBlending, depthWrite: false }));
    glow.position.set(0, 1.1, 0.39); g.add(glow);
    // coin slot
    box(0.2, 0.25, 0.04, lambert(0x223238), 0.25, 0.55, 0.39, g).castShadow = false;
    addCollider(x - 0.55, x + 0.55, z - 0.45, z + 0.45, y, y + 1.9, y + 1.9);
    world.lanterns.push({ mesh: glow, cone: null, pool: null, color: new THREE.Color(0x7ff2e8), phase: R() * TAU, base: 0.6, isNeon: true });
  }

  function addWallNeon(x, y, z, ry, text, color) {
    const s = makeNeonTextSign(text, color, 1.4, 0.5);
    s.group.position.set(x, y, z);
    s.group.rotation.y = ry;
    propGroup.add(s.group);
    world.neonSigns.push(s);
  }

  function addRooftopAntenna(x, y, z) {
    cyl(0.04, 0.06, 4.5, 6, ironMat, x, y + 2.25, z, propGroup);
    cyl(0.03, 0.03, 1.2, 6, ironMat, x + 0.4, y + 3.2, z, propGroup).rotation.z = 0.35;
    cyl(0.03, 0.03, 1.2, 6, ironMat, x - 0.4, y + 3.2, z, propGroup).rotation.z = -0.35;
    // red light
    const light = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff6a5a }));
    light.position.set(x, y + 4.6, z); propGroup.add(light);
    world.lanterns.push({ mesh: light, cone: null, pool: null, color: new THREE.Color(0xff6a5a), phase: R() * TAU, base: 0.8, blink: true });
  }

  function addCable(a, b) {
    const mid = a.clone().lerp(b, 0.5); mid.y -= 0.8;
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
    const pts = curve.getPoints(18);
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0x556066, transparent: true, opacity: 0.65 }));
    propGroup.add(line);
  }

  function addFireEscape(x, y, z, h) {
    const g = new THREE.Group(); g.position.set(x, y, z); propGroup.add(g);
    for (let level = 0; level < 3; level++) {
      const ly = 2.5 + level * 2.8;
      if (ly > h) break;
      box(1.4, 0.08, 2.4, darkMetal, 0, ly, 0, g);
      box(0.05, 0.9, 2.4, ironMat, -0.68, ly + 0.45, 0, g).castShadow = false;
      box(0.05, 0.9, 2.4, ironMat, 0.68, ly + 0.45, 0, g).castShadow = false;
      box(1.4, 0.9, 0.05, ironMat, 0, ly + 0.45, 1.18, g).castShadow = false;
      // ladder
      for (let r = 0; r < 5; r++) box(0.5, 0.04, 0.04, ironMat, 0.4, ly - 0.5 - r * 0.45, -1.05, g).castShadow = false;
    }
  }

  function addStringLights(parent, x1, y1, z1, x2, y2, z2, count, color) {
    const pts = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      const sag = Math.sin(t * Math.PI) * 0.45;
      pts.push(new THREE.Vector3(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t - sag, z1 + (z2 - z1) * t));
    }
    parent.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x666666, transparent: true, opacity: 0.55 })));
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const sag = Math.sin(t * Math.PI) * 0.45;
      const bx = x1 + (x2 - x1) * t;
      const by = y1 + (y2 - y1) * t - sag;
      const bz = z1 + (z2 - z1) * t;
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 7, 7), new THREE.MeshBasicMaterial({ color }));
      bulb.position.set(bx, by - 0.08, bz);
      parent.add(bulb);
      const halo = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, depthWrite: false }));
      halo.position.copy(bulb.position);
      parent.add(halo);
      world.lanterns.push({ mesh: bulb, cone: halo, pool: null, color: new THREE.Color(color), phase: R() * TAU, base: 0.85 + R() * 0.2 });
    }
  }

  // ----- Cats -----
  function makeCat(x, y, z, color = 0x2a2422) {
    const g = new THREE.Group(); g.position.set(x, y, z);
    g.userData = { baseY: y, phase: R() * TAU, speed: 0.4 + R() * 0.4, roam: R() > 0.4, home: new THREE.Vector3(x, y, z), dir: R() * TAU, state: 'idle', timer: R() * 3, color };
    // body
    const bodyMat = lambert(color);
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), bodyMat);
    body.scale.set(1, 0.85, 1.45); body.position.y = 0.22; body.castShadow = true; g.add(body);
    // head
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), bodyMat);
    head.position.set(0, 0.38, 0.28); head.castShadow = true; g.add(head);
    // ears
    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.14, 4), bodyMat);
      ear.position.set(s * 0.09, 0.54, 0.26); ear.rotation.z = s * -0.2; ear.rotation.x = 0.1; g.add(ear);
    }
    // eyes
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 6), basic(0xa6f0a0));
      eye.position.set(s * 0.055, 0.4, 0.42); g.add(eye);
    }
    // tail
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.018, 0.42, 6), bodyMat);
    tail.position.set(0, 0.34, -0.34); tail.rotation.x = -0.9; g.add(tail);
    g.userData.tail = tail;
    g.userData.head = head;
    // legs
    for (const [sx, sz] of [[-0.08, 0.16], [0.08, 0.16], [-0.08, -0.14], [0.08, -0.14]]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.025, 0.18, 5), bodyMat);
      leg.position.set(sx, 0.09, sz); g.add(leg);
    }
    propGroup.add(g);
    world.cats.push(g);
    return g;
  }

  function buildCats() {
    makeCat(-6, 0, 8, 0x2d2522);        // near spawn
    makeCat(24, 0, 14, 0xd8a060);       // market
    makeCat(-38, 0, -2, 0x1e1c1c);      // garden
    makeCat(-40, 0, 30, 0x7a5a44);      // canal
    makeCat(52, 0, -18, 0x333030);      // east road
    makeCat(2, 0, 48, 0xc89470);        // south
    // roof cat
    const roofCat = makeCat(world.anchors.roofCat.x, world.anchors.roofCat.y, world.anchors.roofCat.z, 0x2a2626);
    roofCat.userData.roam = false;
    roofCat.userData.state = 'sit';
  }

  // ----- Birds -----
  function buildBirds() {
    for (let i = 0; i < 9; i++) {
      const b = makeBird();
      b.position.set((R() - 0.5) * 100, 12 + R() * 18, (R() - 0.5) * 100);
      b.userData.phase = R() * TAU;
      b.userData.speed = 2.8 + R() * 2.2;
      b.userData.radius = 18 + R() * 30;
      b.userData.cx = b.position.x;
      b.userData.cz = b.position.z;
      b.userData.dir = R() > 0.5 ? 1 : -1;
      scene.add(b); // add to scene so they fly above world group cleanly
      world.birds.push(b);
    }
  }

  function makeBird() {
    const g = new THREE.Group();
    const matB = basic(0x1a2024);
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.12, 6, 5), matB);
    body.scale.set(1, 0.8, 1.8); g.add(body);
    const wingGeo = new THREE.PlaneGeometry(0.7, 0.22);
    const wingMat = new THREE.MeshBasicMaterial({ color: 0x1a2024, side: THREE.DoubleSide });
    const lw = new THREE.Mesh(wingGeo, wingMat); lw.position.x = -0.35; lw.rotation.z = 0.1; g.add(lw);
    const rw = new THREE.Mesh(wingGeo, wingMat); rw.position.x = 0.35; rw.rotation.z = -0.1; g.add(rw);
    g.userData.lw = lw; g.userData.rw = rw;
    return g;
  }

  // ----- Rain -----
  function buildRain() {
    const count = 1400;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 6); // line segments (2 verts each)
    const vel = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      resetDrop(pos, i, true);
      vel[i] = 10 + R() * 8;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const matR = new THREE.LineBasicMaterial({ color: 0xaac8d8, transparent: true, opacity: 0.32 });
    const lines = new THREE.LineSegments(geo, matR);
    lines.frustumCulled = false;
    lines.visible = false;
    fxGroup.add(lines);
    world.rain = { lines, geo, pos, vel, count, mat: matR };
  }
  function resetDrop(pos, i, randomY = false) {
    const i6 = i * 6;
    const x = (R() - 0.5) * 120;
    const z = (R() - 0.5) * 120;
    const y = randomY ? R() * 30 : 24 + R() * 8;
    const len = 0.45 + R() * 0.45;
    pos[i6] = x; pos[i6 + 1] = y; pos[i6 + 2] = z;
    pos[i6 + 3] = x - 0.08; pos[i6 + 4] = y - len; pos[i6 + 5] = z - 0.02;
  }

  function buildSteam() {
    // emitters created by makeSteamEmitter; particles built per emitter
  }
  function makeSteamEmitter(x, y, z, rate = 0.6) {
    const count = 24;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const life = new Float32Array(count);
    for (let i = 0; i < count; i++) { life[i] = R(); pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z; }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const matS = new THREE.PointsMaterial({ color: 0xe8dcc8, size: 0.55, transparent: true, opacity: 0.18, depthWrite: false, blending: THREE.NormalBlending });
    const pts = new THREE.Points(geo, matS);
    pts.frustumCulled = false;
    fxGroup.add(pts);
    return { x, y, z, rate, count, geo, pos, life, pts, mat: matS };
  }

  // ----- Ambient whispers (discoverable spots / visual markers) -----
  function buildAmbientWhispers() {
    // Little glowing "memory" motes at special locations (purely visual reward for exploration)
    const spots = [
      { x: -8, y: 1.2, z: -28, color: 0xffd090 }, // arcade
      { x: -38, y: 0.8, z: -6, color: 0xb8f0c0 }, // garden
      { x: 28, y: 6.0, z: -30, color: 0xffc8d8 }, // rooftop
      { x: -42, y: 0.9, z: 32, color: 0x9fe8f0 }, // canal
      { x: 54, y: 11.2, z: -10, color: 0xffd6a0 }, // sunset mid
      { x: 10, y: 6.1, z: -30, color: 0xffd8b8 }, // bridge
    ];
    spots.forEach((s, idx) => {
      const g = new THREE.Group(); g.position.set(s.x, s.y, s.z); fxGroup.add(g);
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 10), new THREE.MeshBasicMaterial({ color: s.color }));
      g.add(core);
      const halo = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 10), new THREE.MeshBasicMaterial({ color: s.color, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false }));
      g.add(halo);
      // tiny orbiting specks
      const specks = [];
      for (let i = 0; i < 5; i++) {
        const sp = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 6), new THREE.MeshBasicMaterial({ color: 0xfff4dd }));
        g.add(sp); specks.push({ mesh: sp, a: R() * TAU, r: 0.25 + R() * 0.18, spd: 0.4 + R() * 0.5, y: (R() - 0.5) * 0.25 });
      }
      world.pickups.push({ g, core, halo, specks, baseY: s.y, phase: R() * TAU, color: s.color });
    });
  }

  // ----- Main update -----
  world.update = function update(dt, t, state) {
    world.time = t;

    // Neon sign flicker
    for (const s of world.neonSigns) {
      const flick = 0.88 + Math.sin(t * 2.2 + s.phase) * 0.08 + (Math.sin(t * 17.3 + s.phase * 3.1) > 0.97 ? -0.35 : 0);
      s.mat.opacity = THREE.MathUtils.clamp(s.baseOpacity * flick, 0.25, 1);
      if (s.mesh) s.mesh.visible = true;
    }

    // Lantern pulsing
    for (const l of world.lanterns) {
      if (l.blink) {
        const on = Math.sin(t * 1.8 + l.phase) > -0.2;
        l.mesh.material.opacity = on ? 1 : 0.15;
        l.mesh.scale.setScalar(on ? 1 : 0.6);
      } else {
        const pulse = l.base + Math.sin(t * 1.6 + l.phase) * 0.08 + Math.sin(t * 9.7 + l.phase) * 0.015;
        l.mesh.scale.setScalar(pulse);
        if (l.cone && l.cone.material.opacity !== undefined && !l.isNeon) {
          // keep subtle
        }
      }
    }

    // Cats
    for (const cat of world.cats) {
      const d = cat.userData;
      d.timer -= dt;
      d.tail.rotation.x = -0.9 + Math.sin(t * 2.4 + d.phase) * 0.35;
      d.tail.rotation.z = Math.sin(t * 1.7 + d.phase) * 0.25;
      if (d.state === 'sit') {
        // idle sit, occasional look
        cat.position.y = d.baseY;
        d.head.rotation.y = Math.sin(t * 0.6 + d.phase) * 0.4;
        d.head.rotation.x = Math.sin(t * 0.3 + d.phase) * 0.08;
        continue;
      }
      if (d.timer <= 0) {
        if (d.state === 'idle') { d.state = d.roam ? 'walk' : 'idle'; d.timer = 1.5 + R() * 3.5; d.dir = R() * TAU; }
        else { d.state = 'idle'; d.timer = 2 + R() * 4; }
      }
      if (d.state === 'walk') {
        const sp = d.speed * dt;
        cat.position.x += Math.cos(d.dir) * sp;
        cat.position.z += Math.sin(d.dir) * sp;
        const dist = cat.position.distanceTo(d.home);
        if (dist > 3.5) d.dir = Math.atan2(d.home.z - cat.position.z, d.home.x - cat.position.x) + (R() - 0.5) * 0.8;
        cat.rotation.y = -d.dir + Math.PI / 2;
        // small hop bob
        cat.position.y = d.baseY + Math.abs(Math.sin(t * 8 + d.phase)) * 0.03;
        // paw-ish body bob
        cat.children[0].position.y = 0.22 + Math.sin(t * 8 + d.phase) * 0.01;
      } else {
        cat.position.y = d.baseY;
        d.head.rotation.y = Math.sin(t * 0.5 + d.phase) * 0.35;
      }
    }

    // Birds
    for (const b of world.birds) {
      const d = b.userData;
      const a = t * 0.12 * d.speed * d.dir + d.phase;
      b.position.x = d.cx + Math.cos(a) * d.radius;
      b.position.z = d.cz + Math.sin(a) * d.radius * 0.6;
      b.position.y = 14 + Math.sin(t * 0.4 + d.phase) * 2.5;
      b.rotation.y = -a + (d.dir > 0 ? Math.PI / 2 : -Math.PI / 2);
      const flap = Math.sin(t * 8 * d.speed * 0.25 + d.phase);
      d.lw.rotation.z = 0.35 + flap * 0.5;
      d.rw.rotation.z = -0.35 - flap * 0.5;
    }

    // Steam
    for (const s of world.steam) {
      const p = s.pos;
      for (let i = 0; i < s.count; i++) {
        s.life[i] += dt * s.rate * (0.6 + R() * 0.2);
        if (s.life[i] >= 1) {
          s.life[i] = R() * 0.1;
          p[i * 3] = s.x + (R() - 0.5) * 0.25;
          p[i * 3 + 1] = s.y + R() * 0.1;
          p[i * 3 + 2] = s.z + (R() - 0.5) * 0.25;
        } else {
          p[i * 3] += (R() - 0.5) * dt * 0.25;
          p[i * 3 + 1] += dt * (0.35 + R() * 0.15);
          p[i * 3 + 2] += (R() - 0.5) * dt * 0.25;
        }
      }
      s.geo.attributes.position.needsUpdate = true;
      s.mat.opacity = 0.12 + Math.sin(t * 0.8 + s.x) * 0.03;
    }

    // Rain
    if (world.rain) {
      world.rain.lines.visible = !!state.rain;
      if (state.rain) {
        const p = world.rain.pos;
        const v = world.rain.vel;
        const wind = 0.8;
        const ox = state.playerPos ? state.playerPos.x : 0;
        const oz = state.playerPos ? state.playerPos.z : 0;
        for (let i = 0; i < world.rain.count; i++) {
          const i6 = i * 6;
          p[i6] -= wind * dt * 0.35;
          p[i6 + 1] -= v[i] * dt;
          p[i6 + 2] -= wind * dt * 0.12;
          p[i6 + 3] -= wind * dt * 0.35;
          p[i6 + 4] -= v[i] * dt;
          p[i6 + 5] -= wind * dt * 0.12;
          if (p[i6 + 1] < 0) {
            // respawn near player
            const rx = ox + (R() - 0.5) * 80;
            const rz = oz + (R() - 0.5) * 80;
            const ry = 18 + R() * 12;
            const len = 0.45 + R() * 0.45;
            p[i6] = rx; p[i6 + 1] = ry; p[i6 + 2] = rz;
            p[i6 + 3] = rx - 0.08; p[i6 + 4] = ry - len; p[i6 + 5] = rz - 0.02;
          }
        }
        world.rain.geo.attributes.position.needsUpdate = true;
        world.rain.mat.opacity = 0.28;
      }
    }

    // Ambient whisper motes
    for (const p of world.pickups) {
      p.g.position.y = p.baseY + Math.sin(t * 1.2 + p.phase) * 0.12;
      p.core.scale.setScalar(0.85 + Math.sin(t * 2.0 + p.phase) * 0.15);
      p.halo.material.opacity = 0.1 + Math.sin(t * 1.8 + p.phase) * 0.04;
      for (const sp of p.specks) {
        const a = t * sp.spd + sp.a;
        sp.mesh.position.set(Math.cos(a) * sp.r, sp.y + Math.sin(t * 1.5 + sp.a) * 0.08, Math.sin(a) * sp.r);
      }
    }
  };

  world.getZoneAt = function getZoneAt(x, z) {
    for (const zone of world.zones) {
      const dx = x - zone.cx;
      const dz = z - zone.cz;
      if (dx * dx + dz * dz <= zone.r * zone.r) return zone;
    }
    return { id: 'streets', name: 'The Quiet Streets', subtitle: 'Neon reflections and distant rain', cx: x, cz: z, r: 999 };
  };


  // ----- Arcade (glass-roofed passage) -----
  function buildArcade() {
    // Arcade sits between the two flanking buildings, running N-S
    const ax = -8, az = -28;
    const aw = 8, ad = 18, ah = 7.5;
    // floor
    paveRect(ax, az, aw, ad, 'plaza', 1.2, 2.2);
    // glass roof frame
    const frameMat = darkMetal;
    for (const sx of [-aw / 2, aw / 2]) {
      box(0.25, ah, 0.25, frameMat, ax + sx, ah / 2, az - ad / 2 + 0.5, buildingGroup).castShadow = true;
      box(0.25, ah, 0.25, frameMat, ax + sx, ah / 2, az + ad / 2 - 0.5, buildingGroup).castShadow = true;
      box(0.25, ah, 0.25, frameMat, ax + sx, ah / 2, az, buildingGroup).castShadow = true;
    }
    // top beams
    for (const sz of [-ad / 2 + 0.5, 0, ad / 2 - 0.5]) {
      box(aw + 0.4, 0.2, 0.2, frameMat, ax, ah, az + sz, buildingGroup).castShadow = true;
    }
    // arched glass roof panels (simple translucent planes)
    const glassRoofMat = new THREE.MeshStandardMaterial({ color: 0x8fc8d8, roughness: 0.1, metalness: 0.05, transparent: true, opacity: 0.28, side: THREE.DoubleSide });
    const roofPanel = new THREE.Mesh(new THREE.PlaneGeometry(aw + 0.4, ad + 0.4), glassRoofMat);
    roofPanel.rotation.x = -Math.PI / 2;
    roofPanel.position.set(ax, ah + 0.05, az);
    buildingGroup.add(roofPanel);
    // hanging lanterns inside arcade
    for (let i = 0; i < 5; i++) {
      addHangingLantern(propGroup, ax, ah - 0.4, az - ad / 2 + 2.2 + i * 3.2, pick([0xffd090, 0xffc888, 0xffe0a8]));
    }
    // planters
    addPottedPlant(propGroup, ax - 2.6, 0, az - 5, 1.2);
    addPottedPlant(propGroup, ax + 2.6, 0, az - 5, 1.0);
    addPottedPlant(propGroup, ax - 2.6, 0, az + 5, 1.0);
    addPottedPlant(propGroup, ax + 2.6, 0, az + 5, 1.2);
    addBench(propGroup, ax - 2.8, 0, az, Math.PI / 2);
    addBench(propGroup, ax + 2.8, 0, az, -Math.PI / 2);
    // small fountain-ish basin
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.4, 0.42, 16), standard(0x5c6a70, { roughness: 0.5, metalness: 0.15 }));
    basin.position.set(ax, 0.21, az + 1.5); basin.receiveShadow = true; basin.castShadow = true; propGroup.add(basin);
    const water = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.1, 16), waterMat);
    water.position.set(ax, 0.4, az + 1.5); propGroup.add(water);
    addCollider(ax - 1.3, ax + 1.3, az + 0.2, az + 2.8, 0, 0.42, 0.42);
  }

  // ----- Canal -----
  function buildCanal() {
    const cx = -42, cz = 32;
    // water bed
    const waterGeo = new THREE.PlaneGeometry(10, 22);
    const water = new THREE.Mesh(waterGeo, new THREE.MeshStandardMaterial({ color: 0x1a4a58, roughness: 0.12, metalness: 0.2, transparent: true, opacity: 0.86 }));
    water.rotation.x = -Math.PI / 2;
    water.position.set(cx, -0.25, cz);
    groundGroup.add(water);
    // canal walls
    const wallMatC = lambert(0x3a4a52);
    box(10.6, 0.8, 0.4, wallMatC, cx, -0.1, cz - 11.2, buildingGroup);
    box(10.6, 0.8, 0.4, wallMatC, cx, -0.1, cz + 11.2, buildingGroup);
    box(0.4, 0.8, 22.6, wallMatC, cx - 5.2, -0.1, cz, buildingGroup);
    box(0.4, 0.8, 22.6, wallMatC, cx + 5.2, -0.1, cz, buildingGroup);
    // boardwalk edge
    paveRect(cx + 7.2, cz, 3.5, 20, 'woodfloor', 1, 3);
    paveRect(cx - 7.2, cz, 3.5, 20, 'woodfloor', 1, 3);
    // railing along boardwalk
    for (const side of [-1, 1]) {
      const rx = cx + side * 5.6;
      for (let i = 0; i < 5; i++) {
        const zz = cz - 8 + i * 4;
        cyl(0.04, 0.04, 1.0, 6, ironMat, rx, 0.5, zz, propGroup);
      }
      box(0.05, 0.05, 18, ironMat, rx, 0.95, cz, propGroup).castShadow = false;
      box(0.05, 0.05, 18, ironMat, rx, 0.55, cz, propGroup).castShadow = false;
    }
    // small bridge
    paveRect(cx, cz - 2, 11, 3.2, 'woodfloor', 2, 1);
    box(11.2, 0.2, 3.4, woodDark, cx, 0.12, cz - 2, buildingGroup).receiveShadow = true;
    // bridge rails
    for (const side of [-1, 1]) {
      box(11.2, 0.05, 0.05, ironMat, cx, 1.0, cz - 2 + side * 1.5, propGroup).castShadow = false;
      for (let i = 0; i < 4; i++) cyl(0.04, 0.04, 1.0, 6, ironMat, cx - 4.5 + i * 3, 0.5, cz - 2 + side * 1.5, propGroup);
    }
    // lily pads / floating lanterns (emissive)
    for (let i = 0; i < 5; i++) {
      const lx = cx + (R() - 0.5) * 6;
      const lz = cz + (R() - 0.5) * 14;
      const pad = new THREE.Mesh(new THREE.CircleGeometry(0.28 + R() * 0.15, 7), lambert(0x4f7a52));
      pad.rotation.x = -Math.PI / 2; pad.position.set(lx, -0.18, lz); groundGroup.add(pad);
    }
    // glowing sign reflection hint (just emissive box in water)
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 6), new THREE.MeshBasicMaterial({ color: 0xff8a5a, transparent: true, opacity: 0.08, blending: THREE.AdditiveBlending, depthWrite: false }));
    glow.rotation.x = -Math.PI / 2; glow.position.set(cx - 1.5, -0.2, cz + 4); groundGroup.add(glow);
    // bench and lamp
    addBench(propGroup, cx + 8.5, 0, cz + 2, -Math.PI / 2);
    addStreetLamp(propGroup, cx + 8.5, 0, cz - 5, 0xffd6a0);
    addPottedPlant(propGroup, cx - 8.4, 0, cz + 6, 1.1);
  }

  // ----- Market stalls -----
  function buildMarketStalls() {
    const mx = 28, mz = 10;
    const stallColors = [
      ['#b85a3e', '#f2dfc0'], ['#4f7a6a', '#efe0c6'], ['#8a5a7a', '#f0e0c8'], ['#b88746', '#f6ead4']
    ];
    const positions = [
      { x: mx - 4, z: mz - 3, ry: 0.1 }, { x: mx + 4, z: mz - 2, ry: -0.1 },
      { x: mx - 4, z: mz + 5, ry: -0.05 }, { x: mx + 5, z: mz + 5, ry: 0.15 }
    ];
    positions.forEach((p, i) => {
      const g = new THREE.Group(); g.position.set(p.x, 0, p.z); g.rotation.y = p.ry; propGroup.add(g);
      // table
      box(2.4, 0.1, 1.2, woodMat, 0, 0.85, 0, g);
      for (const sx of [-1.0, 1.0]) for (const sz of [-0.45, 0.45]) box(0.08, 0.85, 0.08, woodDark, sx, 0.425, sz, g);
      // canopy frame
      for (const sx of [-1.1, 1.1]) cyl(0.04, 0.04, 2.4, 6, woodDark, sx, 1.2, -0.5, g);
      for (const sx of [-1.1, 1.1]) cyl(0.04, 0.04, 2.2, 6, woodDark, sx, 1.1, 0.5, g);
      const [c1, c2] = stallColors[i % stallColors.length];
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.08, 1.5), new THREE.MeshLambertMaterial({ map: awningTexture(c1, c2), side: THREE.DoubleSide }));
      canopy.position.set(0, 2.35, 0); canopy.rotation.x = -0.12; canopy.castShadow = true; g.add(canopy);
      // goods
      for (let k = 0; k < 5; k++) {
        const item = new THREE.Mesh(new THREE.SphereGeometry(0.12 + R() * 0.08, 7, 6), lambert(pick([0xff9a6a, 0xffcc66, 0xa6d86a, 0xff7a7a, 0xf2c88a, 0xd88a5a])));
        item.position.set(-0.8 + k * 0.4, 0.98 + R() * 0.05, (R() - 0.5) * 0.5);
        g.add(item);
      }
      // hanging bulb
      addHangingLantern(g, 0, 2.2, 0, 0xfff0c0);
      // crate beside
      addCrate(propGroup, p.x + (i % 2 === 0 ? 1.8 : -1.8), 0, p.z + 0.4, 0.85);
    });

    // central string lights over market
    addStringLights(propGroup, mx - 9, 4.4, mz - 6, mx + 9, 4.1, mz - 6, 12, 0xffd08a);
    addStringLights(propGroup, mx - 9, 4.2, mz + 8, mx + 9, 4.5, mz + 8, 12, 0xffd08a);
    addStringLights(propGroup, mx - 8, 4.5, mz - 6, mx - 8, 4.1, mz + 8, 9, 0xffe6a8);

    // market welcome sign
    const sign = makeNeonTextSign('EMBER MARKET', '#ffb46a', 2.8, 0.7);
    sign.group.position.set(mx, 4.8, mz - 8.8);
    propGroup.add(sign.group);
    world.neonSigns.push(sign);

    addStreetLamp(propGroup, mx - 10, 0, mz - 8, 0xffd6a0);
    addStreetLamp(propGroup, mx + 10, 0, mz + 9, 0xffd6a0);
  }

  function makeNeonTextSign(text, color, w, h) {
    const c = makeCanvas(512, 128);
    const x = c.getContext('2d');
    x.clearRect(0, 0, 512, 128);
    x.font = 'bold 64px "Trebuchet MS","Lato",sans-serif';
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.shadowColor = color; x.shadowBlur = 36;
    x.fillStyle = color; x.fillText(text, 256, 58);
    x.shadowBlur = 10; x.fillStyle = '#fff8ec'; x.fillText(text, 256, 58);
    const tex = canvasTexture(c, { mipmaps: false });
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.2, h * 1.6), new THREE.MeshBasicMaterial({ color: new THREE.Color(color), transparent: true, opacity: 0.1, blending: THREE.AdditiveBlending, depthWrite: false }));
    glow.position.z = -0.02;
    const group = new THREE.Group(); group.add(glow); group.add(mesh);
    return { group, mesh, mat, color: new THREE.Color(color), baseOpacity: 1, phase: R() * TAU };
  }

  // ----- Rooftop garden (accessible via stairs) -----
  function buildRooftopGarden() {
    // Place a lower "annex" building next to the market with stairs leading up to a rooftop platform.
    const bx = 28, bz = -30;
    const bw = 14, bd = 14, bh = 5.2; // accessible roof height
    // platform top surface
    const platform = box(bw, 0.4, bd, groundMat('roof', 2, 2), bx, bh, bz, buildingGroup);
    platform.receiveShadow = true;
    addCollider(bx - bw / 2, bx + bw / 2, bz - bd / 2, bz + bd / 2, bh - 0.2, bh + 0.2, bh + 0.2);

    // stairway from the market side (south face, going up along +z to -z)
    buildStairs(28, 0, -20.6, 4, 5.2, 2.6, 10, 0); // stairs rising northward onto roof
    // also a small step from alley level
    buildStairs(19.8, 0, -30, 2.4, 5.2, 4, 10, Math.PI / 2);

    // garden on top
    paveRect(bx, bz, bw - 1.2, bd - 1.2, 'moss', 2, 2);
    // move moss up visually by placing a decal plane
    const moss = new THREE.Mesh(new THREE.PlaneGeometry(bw - 1.2, bd - 1.2), groundMat('moss', 2, 2));
    moss.rotation.x = -Math.PI / 2; moss.position.set(bx, bh + 0.22, bz); moss.receiveShadow = true; groundGroup.add(moss);

    // perimeter planters / railing
    const railMat = ironMat;
    const ry = bh + 0.2;
    // railing posts
    for (const sx of [-bw / 2 + 0.4, 0, bw / 2 - 0.4]) {
      for (const sz of [-bd / 2 + 0.4, bd / 2 - 0.4]) {
        cyl(0.04, 0.04, 1.0, 6, railMat, bx + sx, ry + 0.5, bz + sz, propGroup);
      }
    }
    // rails (leave opening on south for stairs)
    box(bw - 0.4, 0.05, 0.05, railMat, bx, ry + 1.0, bz - bd / 2 + 0.4, propGroup).castShadow = false;
    box(0.05, 0.05, bd - 0.4, railMat, bx - bw / 2 + 0.4, ry + 1.0, bz, propGroup).castShadow = false;
    box(0.05, 0.05, bd - 0.4, railMat, bx + bw / 2 - 0.4, ry + 1.0, bz, propGroup).castShadow = false;
    // partial south rail
    box(4, 0.05, 0.05, railMat, bx - 4.2, ry + 1.0, bz + bd / 2 - 0.4, propGroup).castShadow = false;
    box(4, 0.05, 0.05, railMat, bx + 4.2, ry + 1.0, bz + bd / 2 - 0.4, propGroup).castShadow = false;

    // trees and plants
    addTree(propGroup, bx - 3.5, bh + 0.2, bz - 3.5, 0.9);
    addTree(propGroup, bx + 4.0, bh + 0.2, bz - 2.5, 0.75);
    addShrub(propGroup, bx + 2.5, bh + 0.2, bz + 3.5, 1.2);
    addShrub(propGroup, bx - 4.5, bh + 0.2, bz + 2.0, 1.0);
    addPottedPlant(propGroup, bx - 1.5, bh + 0.2, bz + 4.8, 1.1);
    addPottedPlant(propGroup, bx + 1.5, bh + 0.2, bz + 4.8, 1.1);
    addTallPlant(propGroup, bx + 4.8, bh + 0.2, bz + 4.2, 1.2);
    addTallPlant(propGroup, bx - 5.2, bh + 0.2, bz - 1.5, 1.0);

    // bench looking outward
    addBench(propGroup, bx, bh + 0.2, bz + 4.8, 0);
    // pergola with string lights
    for (const sx of [-2.2, 2.2]) for (const sz of [-1.6, 1.6]) cyl(0.07, 0.07, 2.8, 6, woodDark, bx + sx, bh + 0.2 + 1.4, bz + sz, propGroup);
    box(4.8, 0.12, 0.16, woodDark, bx, bh + 0.2 + 2.8, bz - 1.6, propGroup).castShadow = true;
    box(4.8, 0.12, 0.16, woodDark, bx, bh + 0.2 + 2.8, bz + 1.6, propGroup).castShadow = true;
    box(0.16, 0.12, 3.6, woodDark, bx - 2.2, bh + 0.2 + 2.8, bz, propGroup).castShadow = true;
    box(0.16, 0.12, 3.6, woodDark, bx + 2.2, bh + 0.2 + 2.8, bz, propGroup).castShadow = true;
    addStringLights(propGroup, bx - 2.2, bh + 2.95, bz - 1.6, bx + 2.2, bh + 2.75, bz + 1.6, 8, 0xffd89a);

    // a sleepy cat spot on the roof
    world.anchors.roofCat = new THREE.Vector3(bx + 1.2, bh + 0.2, bz + 4.2);
  }

  function buildStairs(x, y, z, width, height, depth, steps, rotY = 0) {
    // Builds a simple stair run. Local forward is -Z before rotation.
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = rotY;
    propGroup.add(g);
    const stepH = height / steps;
    const stepD = depth / steps;
    for (let i = 0; i < steps; i++) {
      const sy = stepH * i + stepH / 2;
      const sz = -stepD * i - stepD / 2;
      const step = box(width, stepH, stepD + 0.02, lambert(0x505a62), 0, sy, sz, g);
      step.receiveShadow = true; step.castShadow = true;
    }
    // side walls
    box(0.18, height * 0.6, depth, lambert(0x3a444c), -width / 2 - 0.09, height * 0.3, -depth / 2, g).castShadow = true;
    box(0.18, height * 0.6, depth, lambert(0x3a444c), width / 2 + 0.09, height * 0.3, -depth / 2, g).castShadow = true;
    // handrails
    box(0.08, 1.0, depth, ironMat, -width / 2 - 0.12, height * 0.55 + 0.5, -depth / 2, g).castShadow = false;
    box(0.08, 1.0, depth, ironMat, width / 2 + 0.12, height * 0.55 + 0.5, -depth / 2, g).castShadow = false;

    // collision: approximate as a series of boxes in world space
    // Easier to add an invisible ramp collider volume. We'll add stepped colliders.
    for (let i = 0; i < steps; i++) {
      const sy = stepH * i;
      const szLocal = -stepD * i - stepD / 2;
      // transform local point to world
      const cos = Math.cos(rotY), sin = Math.sin(rotY);
      const wx = x + (0 * cos - szLocal * sin);
      const wz = z + (0 * sin + szLocal * cos);
      const hw = width / 2, hd = (stepD + 0.02) / 2;
      // axis-aligned approximation (good enough since we use 0/90 rotations)
      if (Math.abs(sin) < 0.01) {
        addCollider(wx - hw, wx + hw, wz - hd, wz + hd, y + sy, y + sy + stepH, y + sy + stepH);
      } else {
        addCollider(wx - hd, wx + hd, wz - hw, wz + hw, y + sy, y + sy + stepH, y + sy + stepH);
      }
    }
    return g;
  }

  // ----- Sky bridge -----
  function buildSkyBridge() {
    // Bridge connects the rooftop garden platform area (around 28,-30 height 5.4) to the arcade-side building roof (12,-28 h11 is tall, so use mid building at 8,20 not right).
    // Better: connect rooftop garden (bh 5.2, north edge at z = -37) to the tea shop building roof? Tea shop is at (12,-28) h11.
    // Simpler: bridge from rooftop garden east edge toward the sunset tower's lower annex.
    // We'll place a bridge from (35, 5.2, -30) to (44, 5.2, -30) to a small platform near sunset tower.
    const y = 5.4;
    // bridge deck
    box(10, 0.25, 2.4, woodMat, 39.5, y, -30, buildingGroup).receiveShadow = true;
    addCollider(34.5, 44.5, -31.2, -28.8, y - 0.1, y + 0.15, y + 0.15);
    // rails
    for (const sz of [-1.1, 1.1]) {
      box(10, 0.05, 0.05, ironMat, 39.5, y + 1.0, -30 + sz, propGroup).castShadow = false;
      for (let i = 0; i < 6; i++) cyl(0.04, 0.04, 1.0, 6, ironMat, 35 + i * 1.8, y + 0.5, -30 + sz, propGroup);
    }
    // rope/cable sag visual
    const cableMat = new THREE.LineBasicMaterial({ color: 0x888888, transparent: true, opacity: 0.5 });
    for (const sz of [-1.2, 1.2]) {
      const pts = []; for (let i = 0; i <= 20; i++) { const t = i / 20; pts.push(new THREE.Vector3(34.5 + t * 10, y + 1.0 - Math.sin(t * Math.PI) * 0.35, -30 + sz)); }
      propGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), cableMat));
    }
    // lanterns along bridge
    for (let i = 0; i < 4; i++) addHangingLantern(propGroup, 36 + i * 2.4, y + 1.0, -30, pick([0xffd090, 0xffb0c8, 0xffe2a0]));
    // small landing platform on the east side
    box(4, 0.35, 5, groundMat('roof', 1, 1), 46.5, y, -30, buildingGroup).receiveShadow = true;
    addCollider(44.5, 48.5, -32.5, -27.5, y - 0.1, y + 0.2, y + 0.2);
    // stairs down from landing to plaza level
    buildStairs(46.5, 0, -25.8, 2.6, 5.4, 4.0, 10, 0);
    // potted plants on landing
    addPottedPlant(propGroup, 47.8, y + 0.2, -31.2, 1.0);
    addShrub(propGroup, 45.2, y + 0.2, -31.2, 0.9);
    addBench(propGroup, 47.5, y + 0.2, -28.8, Math.PI * 0.5);
    // a sign
    const s = makeNeonTextSign('BREATHE', '#ffb8cc', 1.6, 0.5);
    s.group.position.set(48.3, y + 2.0, -30); s.group.rotation.y = -Math.PI / 2;
    propGroup.add(s.group); world.neonSigns.push(s);
  }

  return world;
}
