// Glowing shopfront interiors, shutters and striped awnings.
import { makeCanvas, canvasTexture, mulberry32, rr, grain } from './canvas.js';

const shopCache = new Map();
export const SHOP_TYPES = ['cafe', 'books', 'noodles', 'flowers', 'tea', 'vinyl', 'repair', 'bakery', 'arcade', 'tailor', 'bar'];

export function shopTexture(type) {
  if (!shopCache.has(type)) shopCache.set(type, canvasTexture(makeShop(type)));
  return shopCache.get(type);
}

function makeShop(type) {
  const W = 640, H = 400;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  const rng = mulberry32([...type].reduce((a, ch) => a + ch.charCodeAt(0) * 31, 7));

  // frame
  x.fillStyle = '#0b1217';
  x.fillRect(0, 0, W, H);
  // interior base glow
  const pal = {
    cafe: ['#ffd591', '#f0a252', '#7a4329'],
    books: ['#f6c680', '#c88749', '#4c2f22'],
    noodles: ['#ffd08a', '#f28c3c', '#7a2e1f'],
    flowers: ['#c8f2dc', '#f5b48a', '#1d5d5c', '#4a8a6b'],
    tea: ['#ffe0a6', '#c6a05e', '#2e5748'],
    vinyl: ['#ffb3d2', '#9a64d8', '#33254f'],
    repair: ['#a2f5ee', '#2a9da6', '#173342'],
    bakery: ['#ffe2ad', '#e6a25b', '#6a3e28'],
    arcade: ['#ff9fd0', '#4be0dc', '#1a1636'],
    tailor: ['#ffc0cb', '#c26a86', '#4b2d42'],
    bar: ['#ffcf8a', '#d97445', '#32202a'],
  }[type];
  const bg = x.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, pal[2]); bg.addColorStop(0.35, pal[1]); bg.addColorStop(1, pal[0]);
  x.fillStyle = bg; x.fillRect(14, 14, W - 28, H - 28);

  // room perspective: back wall, floor
  x.save();
  x.beginPath(); x.rect(14, 14, W - 28, H - 28); x.clip();
  // back wall darker frame
  x.fillStyle = 'rgba(18,10,8,0.22)';
  x.fillRect(14, 14, W - 28, 40);
  // floor band
  const fg = x.createLinearGradient(0, H - 90, 0, H);
  fg.addColorStop(0, 'rgba(20,10,8,0)'); fg.addColorStop(1, 'rgba(20,10,8,0.72)');
  x.fillStyle = fg; x.fillRect(14, H - 90, W - 28, 90);

  switch (type) {
    case 'cafe': drawCafe(x, W, H, rng); break;
    case 'books': drawBooks(x, W, H, rng); break;
    case 'noodles': drawNoodles(x, W, H, rng); break;
    case 'flowers': drawFlowers(x, W, H, rng); break;
    case 'tea': drawTea(x, W, H, rng); break;
    case 'vinyl': drawVinyl(x, W, H, rng); break;
    case 'repair': drawRepair(x, W, H, rng); break;
    case 'bakery': drawBakery(x, W, H, rng); break;
    case 'arcade': drawArcade(x, W, H, rng); break;
    case 'tailor': drawTailor(x, W, H, rng); break;
    case 'bar': drawBar(x, W, H, rng); break;
  }
  x.restore();

  // window panes / mullions: big window left 0..70%, door right
  x.fillStyle = '#0a1116';
  const doorX = W * 0.71;
  // vertical door frame
  x.fillRect(doorX - 5, 14, 10, H - 28);
  // transom bar
  x.fillRect(14, 58, W - 28, 6);
  // window center bar
  if (type !== 'cafe') x.fillRect(W * 0.36, 64, 5, H - 120);
  // door handle + glass frame
  x.strokeStyle = '#1a2228'; x.lineWidth = 7;
  x.strokeRect(doorX + 12, 76, W - doorX - 34, H - 132);
  x.fillStyle = '#d9b27a'; x.beginPath(); x.arc(doorX + 32, H * 0.56, 5, 0, 7); x.fill();
  // base kick panel
  x.fillStyle = '#15191c'; x.fillRect(14, H - 58, W - 28, 44);
  x.fillStyle = 'rgba(255,220,180,0.08)'; x.fillRect(14, H - 58, W - 28, 2);
  // glass reflections
  x.fillStyle = 'rgba(190,235,255,0.065)';
  x.beginPath(); x.moveTo(40, 64); x.lineTo(130, 64); x.lineTo(40, 280); x.lineTo(40, 64); x.fill();
  x.beginPath(); x.moveTo(280, 64); x.lineTo(340, 64); x.lineTo(180, H - 58); x.lineTo(130, H - 58); x.fill();
  // warm vignette at edges
  const vg = x.createRadialGradient(W / 2, H * 0.45, 90, W / 2, H * 0.45, 410);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(4,8,12,0.5)');
  x.fillStyle = vg; x.fillRect(0, 0, W, H);
  // outer border
  x.strokeStyle = '#060c11'; x.lineWidth = 10; x.strokeRect(0, 0, W, H);
  return c;
}

/* ---------- pieces ---------- */
function lamp(x, cx, cy, len, r, col = '#fff2c8', halo = 'rgba(255,205,130,0.55)') {
  x.strokeStyle = 'rgba(25,15,12,0.85)'; x.lineWidth = 3;
  x.beginPath(); x.moveTo(cx, 14); x.lineTo(cx, cy - len); x.stroke();
  const g = x.createRadialGradient(cx, cy, 1, cx, cy, r * 3.4);
  g.addColorStop(0, halo); g.addColorStop(1, 'rgba(255,180,90,0)');
  x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r * 3.4, 0, 7); x.fill();
  x.fillStyle = col; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
  x.fillStyle = 'rgba(60,30,16,0.75)';
  x.beginPath(); x.arc(cx, cy - r * 0.5, r * 0.82, Math.PI, 0); x.fill();
}
function plant(x, cx, baseY, s, rng, leaves = '#3d6b45', pot = '#8a4f34') {
  x.fillStyle = pot;
  x.beginPath(); x.moveTo(cx - 12 * s, baseY - 20 * s); x.lineTo(cx + 12 * s, baseY - 20 * s); x.lineTo(cx + 9 * s, baseY); x.lineTo(cx - 9 * s, baseY); x.fill();
  x.fillStyle = leaves;
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (rng() - 0.5) * 2.1;
    const len = (18 + rng() * 26) * s;
    x.beginPath();
    x.ellipse(cx + Math.cos(a) * len * 0.65, baseY - 22 * s + Math.sin(a) * len * 0.65, len * 0.5, 6 * s, a, 0, 7);
    x.fill();
  }
}
function person(x, cx, baseY, s, col = 'rgba(24,14,12,0.82)') {
  x.fillStyle = col;
  x.beginPath(); x.arc(cx, baseY - 64 * s, 14 * s, 0, 7); x.fill();
  x.beginPath(); x.moveTo(cx - 22 * s, baseY); x.quadraticCurveTo(cx - 24 * s, baseY - 46 * s, cx, baseY - 48 * s);
  x.quadraticCurveTo(cx + 24 * s, baseY - 46 * s, cx + 22 * s, baseY); x.fill();
}

function drawCafe(x, W, H, rng) {
  // back shelves
  x.fillStyle = 'rgba(52,28,18,0.55)';
  x.fillRect(40, 80, 370, 90);
  for (let sy = 106; sy < 170; sy += 30) {
    x.fillStyle = 'rgba(26,14,10,0.7)'; x.fillRect(40, sy, 370, 4);
    for (let bx = 50; bx < 390; bx += 16) {
      x.fillStyle = ['rgba(255,235,200,0.7)', 'rgba(90,150,140,0.8)', 'rgba(220,120,80,0.8)', 'rgba(60,40,30,0.85)'][Math.floor(rng() * 4)];
      const bh = 10 + rng() * 12;
      x.fillRect(bx, sy - bh, 9, bh);
    }
  }
  // chalkboard
  x.fillStyle = '#1c2927'; x.fillRect(438, 82, 150, 104);
  x.strokeStyle = '#8a5a36'; x.lineWidth = 6; x.strokeRect(438, 82, 150, 104);
  x.fillStyle = 'rgba(255,230,195,0.8)'; x.font = 'italic 22px Georgia, serif'; x.textAlign = 'center';
  x.fillText('today', 513, 112); x.font = '15px Georgia, serif'; x.fillText('rainy day latte', 513, 138); x.fillText('cardamom buns', 513, 158);
  // counter
  const cg = x.createLinearGradient(0, 240, 0, 330);
  cg.addColorStop(0, '#8a5938'); cg.addColorStop(1, '#41261b');
  x.fillStyle = cg; x.fillRect(30, 258, 430, 82);
  x.fillStyle = '#a56d45'; x.fillRect(24, 250, 442, 16);
  x.fillStyle = 'rgba(255,225,180,0.22)'; x.fillRect(24, 250, 442, 3);
  // espresso machine
  x.fillStyle = '#b9c4c2'; rr(x, 90, 198, 96, 54, 8); x.fill();
  x.fillStyle = '#3a474a'; x.fillRect(102, 210, 24, 16); x.fillRect(146, 210, 24, 16);
  x.fillStyle = '#2a3235'; x.fillRect(118, 236, 8, 16); x.fillRect(150, 236, 8, 16);
  x.fillStyle = 'rgba(255,250,230,0.9)'; x.beginPath(); x.arc(120, 230, 4, 0, 7); x.fill();
  // cups
  for (let i = 0; i < 5; i++) { x.fillStyle = 'rgba(255,244,224,0.9)'; x.fillRect(230 + i * 26, 238, 16, 13); }
  // cake dome
  x.strokeStyle = 'rgba(225,245,240,0.55)'; x.lineWidth = 2; x.beginPath(); x.arc(370, 250, 30, Math.PI, 0); x.stroke();
  x.fillStyle = '#d9a060'; x.fillRect(350, 236, 40, 14);
  // barista
  person(x, 296, 252, 1.15);
  x.fillStyle = '#f1e7d3'; x.beginPath(); x.ellipse(296, 196, 19, 9, 0, 0, 7); x.fill();
  // lamps
  lamp(x, 150, 128, 56, 11); lamp(x, 300, 156, 76, 10); lamp(x, 470, 118, 52, 12);
  // plants on counter
  plant(x, 50, 250, 1.0, rng, '#3f6b48', '#c98754');
  // hanging plant
  x.strokeStyle = 'rgba(38,72,42,0.85)'; x.lineWidth = 3;
  for (let k = 0; k < 6; k++) { x.beginPath(); x.moveTo(620, 70 + k * 8); x.quadraticCurveTo(580 + k * 4, 100 + k * 12, 560 + k * 6, 70 + k * 30); x.stroke(); }
  x.fillStyle = '#3d6b45'; x.beginPath(); x.ellipse(578, 164, 18, 30, 0.5, 0, 7); x.fill();
  // glow overlay
  const g = x.createRadialGradient(300, 190, 20, 300, 200, 330); g.addColorStop(0, 'rgba(255,220,155,0.32)'); g.addColorStop(1, 'rgba(255,150,70,0)');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
}

function drawBooks(x, W, H, rng) {
  const shelfCols = ['#7c3f32', '#2f5c60', '#8d6a3c', '#5c3c6a', '#a05a4a', '#d6b98c', '#3f6b4a', '#b36a7a'];
  // tall shelves
  for (let sx = 26; sx < 420; sx += 128) {
    x.fillStyle = 'rgba(34,19,13,0.88)'; x.fillRect(sx, 68, 122, 258);
    for (let sy = 96; sy < 322; sy += 44) {
      x.fillStyle = '#6b422a'; x.fillRect(sx + 3, sy, 116, 5);
      let bx = sx + 8;
      while (bx < sx + 114) {
        const bw = 6 + rng() * 9, bh = 24 + rng() * 14;
        x.fillStyle = shelfCols[Math.floor(rng() * shelfCols.length)];
        x.fillRect(bx, sy - bh, bw, bh);
        x.fillStyle = 'rgba(255,230,190,0.25)'; x.fillRect(bx + 1, sy - bh + 3, bw - 2, 2);
        bx += bw + 1.5;
      }
    }
  }
  // rolling ladder
  x.strokeStyle = '#9b6b41'; x.lineWidth = 5;
  x.beginPath(); x.moveTo(330, 76); x.lineTo(300, 322); x.stroke();
  x.beginPath(); x.moveTo(364, 76); x.lineTo(334, 322); x.stroke();
  for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(328 - i * 5, 116 + i * 36); x.lineTo(362 - i * 5, 116 + i * 36); x.stroke(); }
  // front table with stacked books
  x.fillStyle = '#3b2318'; x.fillRect(50, 300, 250, 16); x.fillRect(64, 316, 12, 40); x.fillRect(270, 316, 12, 40);
  for (let i = 0; i < 6; i++) { x.fillStyle = shelfCols[(i * 3 + 1) % shelfCols.length]; x.fillRect(76 + (i % 3) * 58, 286 + Math.floor(i / 3) * 8, 44 - (i % 2) * 8, 8); }
  // armchair + reader
  x.fillStyle = '#5c3a3a'; rr(x, 444, 258, 112, 100, 22); x.fill();
  x.fillStyle = '#754b45'; rr(x, 458, 276, 84, 62, 16); x.fill();
  person(x, 504, 316, 1.0);
  x.fillStyle = 'rgba(255,238,204,0.9)'; x.save(); x.translate(504, 280); x.rotate(-0.25); x.fillRect(-18, -22, 36, 24); x.restore();
  // warm pool + cat
  lamp(x, 502, 144, 74, 13);
  x.fillStyle = 'rgba(20,14,14,0.9)';
  x.beginPath(); x.ellipse(590, 300, 22, 15, 0, 0, 7); x.fill(); x.beginPath(); x.arc(574, 288, 11, 0, 7); x.fill();
  x.beginPath(); x.moveTo(566, 282); x.lineTo(567, 270); x.lineTo(575, 278); x.fill();
  const g = x.createRadialGradient(310, 190, 20, 300, 210, 360); g.addColorStop(0, 'rgba(255,210,140,0.3)'); g.addColorStop(1, 'rgba(255,150,70,0)');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
}

function drawNoodles(x, W, H, rng) {
  // bamboo blind upper wall
  x.fillStyle = 'rgba(96,54,28,0.75)';
  for (let i = 0; i < 14; i++) { x.fillStyle = `rgba(${110 + i * 3},${64 + i * 2},30,0.7)`; x.fillRect(18 + i * 34, 14, 26, 100); }
  // shelves + bowls
  x.fillStyle = 'rgba(40,22,16,0.8)'; x.fillRect(340, 78, 230, 8); x.fillRect(340, 124, 230, 8);
  for (let i = 0; i < 8; i++) { x.fillStyle = 'rgba(245,232,208,0.86)'; x.beginPath(); x.ellipse(356 + i * 27, 76, 12, 5, 0, 0, 7); x.fill(); x.fillStyle = '#a8482d'; x.fillRect(351 + i * 27, 72, 10, 3); }
  // menu tags
  for (let i = 0; i < 5; i++) { x.fillStyle = 'rgba(244,226,192,0.88)'; x.fillRect(354 + i * 40, 138 + (i % 2) * 5, 28, 58); x.fillStyle = 'rgba(80,30,20,0.8)'; for (let k = 0; k < 4; k++) x.fillRect(359 + i * 40, 148 + k * 10 + (i % 2) * 5, 18, 3); }
  // counter & kitchen
  x.fillStyle = '#7a4428'; x.fillRect(22, 262, 400, 78);
  x.fillStyle = '#a9663b'; x.fillRect(16, 252, 412, 16);
  // giant pot with steam
  x.fillStyle = '#3b4346'; rr(x, 74, 220, 96, 48, 10); x.fill();
  x.fillStyle = '#b8c4c2'; x.fillRect(68, 214, 108, 10);
  x.fillStyle = 'rgba(255,245,230,0.5)';
  for (let i = 0; i < 4; i++) { x.beginPath(); x.ellipse(100 + i * 18, 190 - i * 8, 14 + i * 3, 26 + i * 5, 0.2 * i, 0, 7); x.fill(); }
  // chef with bandana
  person(x, 300, 254, 1.25);
  x.fillStyle = '#b6402d'; x.fillRect(278, 160, 44, 9);
  // bowls on counter
  for (let i = 0; i < 3; i++) { x.fillStyle = '#e8d7bb'; x.beginPath(); x.ellipse(338 + i * 30, 252, 16, 7, 0, 0, 7); x.fill(); x.fillStyle = '#d37232'; x.beginPath(); x.ellipse(338 + i * 30, 249, 11, 4, 0, 0, 7); x.fill(); }
  // lanterns
  for (let i = 0; i < 4; i++) {
    const lx = 70 + i * 146, ly = 100 + (i % 2) * 28;
    x.strokeStyle = 'rgba(20,10,8,0.8)'; x.lineWidth = 2; x.beginPath(); x.moveTo(lx, 14); x.lineTo(lx, ly - 22); x.stroke();
    const lg = x.createRadialGradient(lx, ly, 2, lx, ly, 62); lg.addColorStop(0, 'rgba(255,190,100,0.6)'); lg.addColorStop(1, 'rgba(255,140,60,0)');
    x.fillStyle = lg; x.beginPath(); x.arc(lx, ly, 62, 0, 7); x.fill();
    x.fillStyle = '#e8563a'; x.beginPath(); x.ellipse(lx, ly, 20, 25, 0, 0, 7); x.fill();
    x.fillStyle = 'rgba(255,205,120,0.6)'; x.beginPath(); x.ellipse(lx - 4, ly - 3, 10, 16, 0, 0, 7); x.fill();
    x.fillStyle = '#2a1a12'; x.fillRect(lx - 10, ly - 27, 20, 5); x.fillRect(lx - 8, ly + 23, 16, 4);
  }
  // steam in foreground
  x.fillStyle = 'rgba(255,240,225,0.16)';
  for (let i = 0; i < 6; i++) { x.beginPath(); x.ellipse(460 + i * 16, 210 - i * 18, 30 + i * 4, 44 + i * 5, 0.3, 0, 7); x.fill(); }
  const g = x.createRadialGradient(320, 190, 20, 300, 210, 360); g.addColorStop(0, 'rgba(255,190,110,0.28)'); g.addColorStop(1, 'rgba(255,110,50,0)');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
}

function drawFlowers(x, W, H, rng) {
  // glasshouse interior, luminous teal
  x.fillStyle = 'rgba(22,64,62,0.45)'; x.fillRect(14, 14, W - 28, 200);
  for (let i = 0; i < 5; i++) { x.fillStyle = 'rgba(180,238,220,0.13)'; x.fillRect(60 + i * 120, 20, 48, 290); }
  // hanging vines
  for (let k = 0; k < 22; k++) {
    const hx = 30 + rng() * 580, len = 40 + rng() * 120;
    x.strokeStyle = 'rgba(40,96,64,0.7)'; x.lineWidth = 2; x.beginPath(); x.moveTo(hx, 14); x.quadraticCurveTo(hx + 14, 14 + len * 0.4, hx - 6, 14 + len); x.stroke();
    for (let j = 0; j < 6; j++) { x.fillStyle = rng() > 0.3 ? 'rgba(66,132,86,0.85)' : 'rgba(210,130,160,0.85)'; x.beginPath(); x.ellipse(hx - 2 + (rng() - 0.5) * 20, 28 + j * (len / 7), 8, 4, rng() * 3, 0, 7); x.fill(); }
  }
  // flower buckets along floor
  const fcols = ['#ff9fb4', '#ffd28a', '#f3ecdf', '#c7a2ff', '#ff8a6e', '#8fe2d0'];
  for (let i = 0; i < 9; i++) {
    const bx = 46 + i * 56, by = 300 + (i % 2) * 12;
    x.fillStyle = i % 2 ? '#35545e' : '#5d6e6c'; x.beginPath(); x.moveTo(bx - 20, by - 46); x.lineTo(bx + 20, by - 46); x.lineTo(bx + 15, by); x.lineTo(bx - 15, by); x.fill();
    for (let k = 0; k < 9; k++) {
      x.strokeStyle = 'rgba(48,92,58,0.9)'; x.lineWidth = 2; const tx = bx + (rng() - 0.5) * 34, ty = by - 54 - rng() * 42;
      x.beginPath(); x.moveTo(bx + (rng() - 0.5) * 16, by - 46); x.lineTo(tx, ty); x.stroke();
      x.fillStyle = fcols[Math.floor(rng() * fcols.length)]; x.beginPath(); x.arc(tx, ty, 5 + rng() * 5, 0, 7); x.fill();
      x.fillStyle = 'rgba(255,255,230,0.6)'; x.beginPath(); x.arc(tx, ty, 2, 0, 7); x.fill();
    }
  }
  // centre big monstera
  plant(x, 500, 310, 2.1, rng, '#3a7556', '#8d6a4a');
  plant(x, 100, 150, 1.2, rng, '#5f9970', '#b06a4a');
  // paper lanterns pink
  lamp(x, 210, 108, 60, 15, '#ffd6d8', 'rgba(255,150,170,0.45)'); lamp(x, 410, 140, 84, 13, '#fff0c9', 'rgba(255,200,140,0.45)');
  const g = x.createRadialGradient(320, 170, 20, 300, 200, 360); g.addColorStop(0, 'rgba(210,255,235,0.2)'); g.addColorStop(0.6, 'rgba(255,180,150,0.1)'); g.addColorStop(1, 'rgba(100,200,190,0)');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
}

function drawTea(x, W, H, rng) {
  // wooden shelves with jars
  for (let sy = 98; sy < 260; sy += 46) {
    x.fillStyle = 'rgba(48,30,18,0.8)'; x.fillRect(30, sy, 420, 6);
    for (let i = 0; i < 13; i++) {
      const jx = 42 + i * 31 + (rng() - 0.5) * 6, jh = 22 + rng() * 9;
      x.fillStyle = ['rgba(104,150,124,0.85)', 'rgba(214,164,86,0.85)', 'rgba(150,92,60,0.85)', 'rgba(88,130,150,0.82)'][Math.floor(rng() * 4)];
      rr(x, jx, sy - jh, 18, jh, 4); x.fill();
      x.fillStyle = 'rgba(40,26,18,0.8)'; x.fillRect(jx, sy - jh - 4, 18, 5);
    }
  }
  // round moon window
  x.fillStyle = 'rgba(212,242,222,0.3)'; x.beginPath(); x.arc(510, 142, 64, 0, 7); x.fill();
  x.strokeStyle = '#6a4226'; x.lineWidth = 8; x.beginPath(); x.arc(510, 142, 66, 0, 7); x.stroke();
  x.strokeStyle = 'rgba(106,66,38,0.7)'; x.lineWidth = 3;
  for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(510, 142); x.lineTo(510 + Math.cos(i * 1.57) * 64, 142 + Math.sin(i * 1.57) * 64); x.stroke(); }
  // branch silhouette
  x.strokeStyle = 'rgba(30,52,40,0.8)'; x.lineWidth = 4; x.beginPath(); x.moveTo(460, 180); x.quadraticCurveTo(510, 150, 550, 108); x.stroke();
  // counter with tea service
  x.fillStyle = '#4b3020'; x.fillRect(20, 278, 430, 70);
  x.fillStyle = '#8f5f3a'; x.fillRect(14, 268, 442, 16);
  // tea set
  x.fillStyle = '#d6d2bd'; x.beginPath(); x.ellipse(110, 262, 26, 14, 0, 0, 7); x.fill();
  x.beginPath(); x.arc(110, 250, 16, 0, 7); x.fill(); x.fillRect(100, 234, 20, 5);
  x.strokeStyle = '#d6d2bd'; x.lineWidth = 5; x.beginPath(); x.arc(130, 254, 11, -1.1, 1.1); x.stroke();
  for (let i = 0; i < 3; i++) { x.fillStyle = '#e8e1cc'; x.beginPath(); x.ellipse(196 + i * 38, 268, 10, 5, 0, 0, 7); x.fill(); x.fillStyle = '#8a6a3e'; x.beginPath(); x.ellipse(196 + i * 38, 267, 7, 3, 0, 0, 7); x.fill(); }
  // person
  person(x, 520, 292, 1.15, 'rgba(30,22,18,0.82)');
  // hanging round lanterns
  for (let i = 0; i < 3; i++) { const lx = 120 + i * 92; x.strokeStyle = 'rgba(30,20,14,0.7)'; x.lineWidth = 2; x.beginPath(); x.moveTo(lx, 14); x.lineTo(lx, 70); x.stroke(); x.fillStyle = 'rgba(255,226,168,0.92)'; x.beginPath(); x.ellipse(lx, 88, 18, 22, 0, 0, 7); x.fill(); const lg = x.createRadialGradient(lx, 88, 2, lx, 88, 56); lg.addColorStop(0, 'rgba(255,214,140,0.45)'); lg.addColorStop(1, 'rgba(255,190,100,0)'); x.fillStyle = lg; x.beginPath(); x.arc(lx, 88, 56, 0, 7); x.fill(); }
  const g = x.createRadialGradient(320, 180, 20, 300, 200, 360); g.addColorStop(0, 'rgba(255,225,160,0.24)'); g.addColorStop(1, 'rgba(120,170,120,0)');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
}

function drawVinyl(x, W, H, rng) {
  x.fillStyle = 'rgba(44,30,78,0.55)'; x.fillRect(14, 14, W - 28, 180);
  // neon triangle + text
  x.strokeStyle = '#ff7db7'; x.lineWidth = 6; x.shadowColor = '#ff5fa8'; x.shadowBlur = 24;
  x.beginPath(); x.moveTo(330, 44); x.lineTo(390, 58); x.lineTo(360, 112); x.closePath(); x.stroke();
  x.strokeStyle = '#6fe6e0'; x.shadowColor = '#4be0dc'; x.beginPath(); x.arc(360, 72, 16, 0, 7); x.stroke();
  x.shadowBlur = 0;
  // record bins
  for (let b = 0; b < 3; b++) {
    const bx = 36 + b * 140;
    x.fillStyle = '#3f2c24'; x.fillRect(bx, 220, 124, 104);
    x.fillStyle = '#2a1c18'; x.fillRect(bx + 6, 228, 112, 64);
    for (let i = 0; i < 15; i++) {
      const rx = bx + 10 + i * 7;
      x.fillStyle = ['#d67f8e', '#6cc4c0', '#e6b56a', '#8c6bc4', '#e9dfca', '#dd7a55'][Math.floor(rng() * 6)];
      x.fillRect(rx, 232 + rng() * 12, 4, 56);
    }
  }
  // posters
  [['#ffcf8a', 470, 70], ['#6fd9d2', 548, 96]].forEach(([col, px, py]) => { x.fillStyle = col; x.globalAlpha = .75; x.fillRect(px, py, 58, 82); x.globalAlpha = 1; x.fillStyle = 'rgba(20,16,40,0.8)'; x.beginPath(); x.arc(px + 29, py + 34, 18, 0, 7); x.fill(); x.fillRect(px + 8, py + 62, 42, 5); });
  // turntable
  x.fillStyle = '#191922'; x.fillRect(472, 252, 130, 70); x.fillStyle = '#0a0a10'; x.beginPath(); x.ellipse(522, 274, 38, 12, 0, 0, 7); x.fill();
  x.strokeStyle = '#e8c987'; x.lineWidth = 3; x.beginPath(); x.moveTo(566, 262); x.lineTo(594, 284); x.stroke();
  // person browsing
  person(x, 244, 322, 1.2, 'rgba(22,14,30,0.86)');
  // bubble
  const g = x.createRadialGradient(320, 180, 20, 300, 200, 360); g.addColorStop(0, 'rgba(255,150,200,0.18)'); g.addColorStop(1, 'rgba(80,50,160,0)');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
}

function drawRepair(x, W, H, rng) {
  x.fillStyle = 'rgba(12,42,54,0.65)'; x.fillRect(14, 14, W - 28, 170);
  // monitors / circuit schematics
  for (let i = 0; i < 3; i++) {
    const mx = 40 + i * 122, my = 72 + (i % 2) * 16;
    x.fillStyle = '#0a1c26'; x.fillRect(mx, my, 102, 66);
    x.strokeStyle = 'rgba(87,230,220,0.65)'; x.lineWidth = 2;
    for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(mx + 10, my + 12 + k * 13); x.lineTo(mx + 30 + rng() * 50, my + 12 + k * 13); x.lineTo(mx + 45 + rng() * 30, my + 20 + k * 13); x.stroke(); }
  }
  // shelf with robot parts
  x.fillStyle = 'rgba(10,28,38,0.85)'; x.fillRect(420, 76, 174, 8); x.fillRect(420, 132, 174, 8);
  for (let i = 0; i < 5; i++) { x.fillStyle = ['#6a8b90', '#c68a54', '#435a62', '#d6b57d'][Math.floor(rng() * 4)]; rr(x, 430 + i * 31, 44 + rng() * 8, 22, 28, 5); x.fill(); x.fillStyle = '#ffb05c'; x.beginPath(); x.arc(441 + i * 31, 54 + rng() * 8, 3, 0, 7); x.fill(); }
  // workbench + half-built robot
  x.fillStyle = '#333f46'; x.fillRect(24, 262, 430, 16); x.fillStyle = '#1b252c'; x.fillRect(40, 278, 16, 74); x.fillRect(420, 278, 16, 74);
  // robot torso
  x.fillStyle = '#b9c7c7'; rr(x, 120, 158, 112, 104, 18); x.fill();
  x.fillStyle = '#2a3a42'; rr(x, 142, 180, 68, 44, 8); x.fill();
  x.fillStyle = '#66eadf'; x.beginPath(); x.arc(164, 202, 7, 0, 7); x.fill(); x.beginPath(); x.arc(188, 202, 7, 0, 7); x.fill();
  x.strokeStyle = '#87999b'; x.lineWidth = 8; x.beginPath(); x.moveTo(112, 190); x.lineTo(80, 232); x.stroke(); x.beginPath(); x.moveTo(240, 190); x.lineTo(272, 240); x.stroke();
  x.fillStyle = '#e8a04f'; x.beginPath(); x.arc(272, 244, 9, 0, 7); x.fill();
  // sparks
  x.strokeStyle = '#ffd27a'; x.lineWidth = 2;
  for (let i = 0; i < 9; i++) { const sx = 268 + rng() * 40, sy = 224 + rng() * 40, a = rng() * 6; x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + Math.cos(a) * 12, sy + Math.sin(a) * 12); x.stroke(); }
  // mechanic
  person(x, 398, 262, 1.2, 'rgba(16,26,32,0.88)');
  // robot cat on bench
  x.fillStyle = '#d9d3bc'; rr(x, 300, 242, 46, 20, 8); x.fill(); x.beginPath(); x.arc(348, 240, 12, 0, 7); x.fill(); x.beginPath(); x.moveTo(340, 234); x.lineTo(341, 224); x.lineTo(348, 231); x.fill();
  x.fillStyle = '#4be0dc'; x.beginPath(); x.arc(350, 239, 2.4, 0, 7); x.fill();
  const g = x.createRadialGradient(300, 180, 20, 300, 200, 360); g.addColorStop(0, 'rgba(110,240,230,0.22)'); g.addColorStop(1, 'rgba(30,100,140,0)');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
}

function drawBakery(x, W, H, rng) {
  // shelves full of bread
  for (let sy = 112; sy < 240; sy += 44) {
    x.fillStyle = 'rgba(64,36,20,0.85)'; x.fillRect(30, sy, 410, 6);
    for (let i = 0; i < 11; i++) {
      const bx = 42 + i * 36 + rng() * 5;
      x.fillStyle = ['#d9964f', '#e6b06a', '#bf7a3e', '#f0c889'][Math.floor(rng() * 4)];
      x.beginPath(); x.ellipse(bx, sy - 10, 14, 10 + rng() * 3, 0, 0, 7); x.fill();
      x.fillStyle = 'rgba(255,238,200,0.34)'; x.beginPath(); x.ellipse(bx - 3, sy - 14, 7, 4, -0.3, 0, 7); x.fill();
      x.strokeStyle = 'rgba(96,52,24,0.5)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(bx - 5, sy - 12); x.lineTo(bx + 4, sy - 8); x.stroke();
    }
  }
  // glass display + counter
  x.fillStyle = '#7a4c2e'; x.fillRect(20, 282, 430, 64);
  x.fillStyle = '#b67b4b'; x.fillRect(14, 272, 442, 16);
  for (let i = 0; i < 5; i++) { x.fillStyle = ['#f4d49a', '#e3a15a', '#ffcf8d'][i % 3]; x.beginPath(); x.ellipse(70 + i * 66, 268, 24, 12, 0, 0, 7); x.fill(); x.strokeStyle = 'rgba(110,60,30,0.5)'; x.lineWidth = 2; x.beginPath(); x.moveTo(56 + i * 66, 266); x.lineTo(84 + i * 66, 266); x.stroke(); }
  // baker + stacked trays
  person(x, 500, 300, 1.2, 'rgba(34,22,16,0.85)');
  x.fillStyle = '#f4ead8'; x.beginPath(); x.ellipse(500, 230, 22, 9, 0, 0, 7); x.fill(); x.fillRect(480, 212, 40, 18);
  // lamps
  lamp(x, 130, 120, 48, 12); lamp(x, 300, 150, 72, 11); lamp(x, 450, 110, 44, 12);
  const g = x.createRadialGradient(300, 180, 20, 300, 200, 360); g.addColorStop(0, 'rgba(255,220,150,0.3)'); g.addColorStop(1, 'rgba(255,140,70,0)');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
}

function drawArcade(x, W, H, rng) {
  x.fillStyle = '#0e1026'; x.fillRect(0, 0, W, H);
  // neon grid floor
  const fg = x.createLinearGradient(0, 250, 0, H);
  fg.addColorStop(0, 'rgba(54,34,110,0.25)'); fg.addColorStop(1, 'rgba(20,10,40,0.9)');
  x.fillStyle = fg; x.fillRect(14, 240, W - 28, H - 254);
  x.strokeStyle = 'rgba(255,100,190,0.35)'; x.lineWidth = 1.5;
  for (let i = 0; i <= 9; i++) { x.beginPath(); x.moveTo(W / 2 + (i - 4.5) * 22, 252); x.lineTo(W / 2 + (i - 4.5) * 100, H); x.stroke(); }
  for (let j = 0; j < 5; j++) { x.beginPath(); x.moveTo(14, 260 + j * j * 10 + j * 12); x.lineTo(W - 14, 260 + j * j * 10 + j * 12); x.stroke(); }
  // arcade cabinets
  const cols = [['#ff6fb5', '#5fe8e2'], ['#5fe8e2', '#ffcf6f'], ['#c08cff', '#ff6fb5'], ['#ffcf6f', '#ff7d6b']];
  for (let i = 0; i < 4; i++) {
    const cx = 56 + i * 122, top = 136 + (i % 2) * 18;
    x.fillStyle = '#181633'; rr(x, cx, top, 96, 190, 8); x.fill();
    x.fillStyle = 'rgba(0,0,0,0.55)'; x.fillRect(cx + 12, top + 16, 72, 58);
    const sg = x.createLinearGradient(cx, top + 16, cx, top + 74); sg.addColorStop(0, cols[i][0]); sg.addColorStop(1, '#201a4a');
    x.fillStyle = sg; x.fillRect(cx + 15, top + 19, 66, 52);
    x.fillStyle = cols[i][1]; for (let k = 0; k < 3; k++) x.fillRect(cx + 22 + (k % 2) * 22, top + 32 + (k * 8) % 20, 14, 8);
    x.fillStyle = cols[i][0]; x.fillRect(cx + 8, top + 86, 80, 9);
    x.fillStyle = '#2c2a55'; x.fillRect(cx + 10, top + 108, 76, 26);
    for (let k = 0; k < 3; k++) { x.fillStyle = [cols[i][0], cols[i][1], '#fff0c0'][k]; x.beginPath(); x.arc(cx + 28 + k * 20, top + 118, 4, 0, 7); x.fill(); }
    const glow = x.createRadialGradient(cx + 48, top + 46, 4, cx + 48, top + 46, 86); glow.addColorStop(0, cols[i][0] + '55'); glow.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = glow; x.fillRect(cx - 40, top - 30, 180, 180);
  }
  // hanging neon shapes
  x.strokeStyle = '#ff74bd'; x.lineWidth = 4; x.shadowColor = '#ff5fa8'; x.shadowBlur = 18; x.beginPath(); x.arc(470, 78, 30, 0, 7); x.stroke();
  x.strokeStyle = '#66efe8'; x.shadowColor = '#4be0dc'; x.beginPath(); x.moveTo(430, 136); x.lineTo(470, 116); x.lineTo(510, 136); x.stroke(); x.shadowBlur = 0;
  x.fillStyle = 'rgba(255,220,240,0.8)'; x.font = 'bold 22px "Trebuchet MS", sans-serif'; x.textAlign = 'center'; x.fillText('PLAY', 548, 96);
  x.font = '13px "Trebuchet MS", sans-serif'; x.fillStyle = 'rgba(120,240,235,0.8)'; x.fillText('1 CREDIT · 1 DREAM', 548, 120);
}

function drawTailor(x, W, H, rng) {
  // fabric bolts on shelves
  const cols = ['#d9778f', '#7dc9bd', '#e8c47a', '#9a78c9', '#e0885f', '#d9d2bd', '#5e8fae'];
  for (let sy = 100; sy < 300; sy += 58) {
    x.fillStyle = 'rgba(52,28,34,0.8)'; x.fillRect(24, sy + 34, 390, 6);
    for (let i = 0; i < 11; i++) { x.fillStyle = cols[Math.floor(rng() * cols.length)]; rr(x, 32 + i * 34, sy, 28, 34, 7); x.fill(); x.fillStyle = 'rgba(0,0,0,0.2)'; x.beginPath(); x.arc(46 + i * 34, sy + 17, 6, 0, 7); x.fill(); }
  }
  // mannequin with dress
  x.fillStyle = '#d9c2a4'; x.fillRect(486, 240, 6, 70); x.beginPath(); x.ellipse(489, 310, 24, 6, 0, 0, 7); x.fill();
  x.fillStyle = '#c75476'; x.beginPath(); x.moveTo(466, 154); x.lineTo(512, 154); x.lineTo(532, 268); x.quadraticCurveTo(489, 292, 446, 268); x.closePath(); x.fill();
  x.fillStyle = 'rgba(255,210,220,0.25)'; x.beginPath(); x.moveTo(474, 158); x.lineTo(492, 158); x.lineTo(480, 262); x.lineTo(456, 264); x.fill();
  x.fillStyle = '#d9c2a4'; x.beginPath(); x.arc(489, 132, 17, 0, 7); x.fill(); x.fillRect(481, 144, 16, 16);
  // hanging textiles from ceiling
  for (let i = 0; i < 4; i++) { x.fillStyle = cols[(i * 2 + 1) % cols.length]; x.fillRect(44 + i * 74, 14, 56, 90 + i * 12); x.fillStyle = 'rgba(255,235,210,0.14)'; x.fillRect(52 + i * 74, 14, 5, 90 + i * 12); x.fillRect(84 + i * 74, 14, 5, 90 + i * 12); }
  // counter with sewing machine
  x.fillStyle = '#5c3a45'; x.fillRect(24, 286, 390, 60); x.fillStyle = '#9a5b6b'; x.fillRect(18, 278, 402, 14);
  x.fillStyle = '#1b1b22'; rr(x, 160, 246, 70, 34, 6); x.fill(); x.fillRect(190, 234, 8, 20); x.beginPath(); x.arc(190, 232, 7, 0, 7); x.fill();
  lamp(x, 140, 120, 52, 11, '#ffe4c4', 'rgba(255,170,150,0.4)'); lamp(x, 380, 140, 72, 11, '#ffe4c4', 'rgba(255,170,150,0.4)');
  const g = x.createRadialGradient(300, 180, 20, 300, 200, 360); g.addColorStop(0, 'rgba(255,190,205,0.24)'); g.addColorStop(1, 'rgba(120,50,90,0)');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
}

function drawBar(x, W, H, rng) {
  // bottle shelves with backlight
  x.fillStyle = 'rgba(70,36,30,0.5)'; x.fillRect(24, 66, 410, 160);
  for (let sy = 104; sy < 220; sy += 40) {
    x.fillStyle = 'rgba(30,16,14,0.8)'; x.fillRect(24, sy, 410, 5);
    for (let i = 0; i < 18; i++) {
      const bx = 36 + i * 22, bh = 22 + rng() * 10;
      x.fillStyle = ['rgba(214,150,70,0.85)', 'rgba(92,158,140,0.85)', 'rgba(180,80,70,0.85)', 'rgba(130,100,180,0.8)', 'rgba(238,214,170,0.8)'][Math.floor(rng() * 5)];
      x.fillRect(bx, sy - bh + 6, 8, bh - 6); x.fillRect(bx + 2, sy - bh, 4, 8);
    }
  }
  // neon crescent
  x.strokeStyle = '#ffd27a'; x.lineWidth = 6; x.shadowColor = '#ffb45f'; x.shadowBlur = 20;
  x.beginPath(); x.arc(510, 112, 44, 0.5, 5.2); x.stroke(); x.shadowBlur = 0;
  x.fillStyle = 'rgba(255,220,170,0.82)'; x.font = 'italic 24px Georgia, serif'; x.textAlign = 'center'; x.fillText('last pour', 510, 184);
  // bar counter
  x.fillStyle = '#37232a'; x.fillRect(20, 270, 430, 16); x.fillStyle = '#1e151b'; x.fillRect(30, 286, 410, 70);
  for (let i = 0; i < 4; i++) { x.fillStyle = 'rgba(230,214,190,0.85)'; x.fillRect(90 + i * 72, 250, 20, 22); x.fillStyle = 'rgba(214,120,70,0.8)'; x.fillRect(93 + i * 72, 256, 14, 13); }
  // bartender
  person(x, 492, 302, 1.25, 'rgba(20,12,18,0.88)');
  // hanging glasses
  x.strokeStyle = 'rgba(255,220,180,0.45)'; x.lineWidth = 2;
  for (let i = 0; i < 7; i++) { x.beginPath(); x.arc(40 + i * 34, 46, 11, 0, Math.PI); x.stroke(); }
  lamp(x, 120, 118, 40, 10, '#ffcf8c', 'rgba(255,170,90,0.45)'); lamp(x, 300, 126, 48, 10, '#ffcf8c', 'rgba(255,170,90,0.45)'); lamp(x, 430, 106, 28, 10, '#ffcf8c', 'rgba(255,170,90,0.45)');
  const g = x.createRadialGradient(300, 180, 20, 300, 200, 360); g.addColorStop(0, 'rgba(255,180,110,0.22)'); g.addColorStop(1, 'rgba(120,40,50,0)');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
}

/* ---------- shutters and awnings ---------- */

const miscCache = new Map();
export function shutterTexture() {
  if (miscCache.has('shutter')) return miscCache.get('shutter');
  const c = makeCanvas(512, 384), x = c.getContext('2d'), rng = mulberry32(555);
  const g = x.createLinearGradient(0, 0, 0, 384); g.addColorStop(0, '#25424a'); g.addColorStop(1, '#152a31');
  x.fillStyle = g; x.fillRect(0, 0, 512, 384);
  for (let y = 0; y < 384; y += 16) {
    x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(0, y, 512, 3);
    x.fillStyle = 'rgba(180,230,225,0.08)'; x.fillRect(0, y + 3, 512, 2);
  }
  // weathered posters + graffiti
  x.save(); x.translate(70, 86); x.rotate(-0.05); x.fillStyle = '#d6c3a0'; x.fillRect(0, 0, 96, 126); x.fillStyle = '#b8614a'; x.fillRect(8, 10, 80, 42); x.fillStyle = '#3a2a24'; x.fillRect(10, 62, 70, 6); x.fillRect(10, 76, 52, 5); x.restore();
  x.strokeStyle = 'rgba(255,155,95,0.55)'; x.lineWidth = 8; x.lineCap = 'round'; x.beginPath(); x.moveTo(300, 250); x.quadraticCurveTo(350, 180, 400, 246); x.quadraticCurveTo(430, 290, 460, 220); x.stroke();
  x.strokeStyle = 'rgba(125,225,215,0.5)'; x.lineWidth = 6; x.beginPath(); x.arc(390, 300, 32, 0, 6.2); x.stroke();
  grain(x, 512, 384, rng, 2500, 0.07);
  x.fillStyle = '#0b1217'; x.fillRect(0, 0, 512, 10); x.fillRect(0, 374, 512, 10);
  const t = canvasTexture(c); miscCache.set('shutter', t); return t;
}

const awningCache = new Map();
export function awningTexture(c1, c2) {
  const key = 'awn:' + c1 + c2;
  if (awningCache.has(key)) return awningCache.get(key);
  const c = makeCanvas(256, 128), x = c.getContext('2d'), rng = mulberry32(777);
  for (let i = 0; i < 8; i++) {
    x.fillStyle = i % 2 === 0 ? c1 : c2;
    x.fillRect(i * 32, 0, 32, 128);
    x.fillStyle = 'rgba(255,240,210,0.1)'; x.fillRect(i * 32, 0, 3, 128);
    x.fillStyle = 'rgba(0,0,0,0.18)'; x.fillRect(i * 32 + 29, 0, 3, 128);
  }
  const g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, 'rgba(0,0,0,0.28)'); g.addColorStop(0.3, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.32)');
  x.fillStyle = g; x.fillRect(0, 0, 256, 128);
  grain(x, 256, 128, rng, 900, 0.08);
  // scalloped bottom edge drawn as darker band
  x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(0, 118, 256, 10);
  const t = canvasTexture(c, { repeat: true }); t.wrapS = t.wrapT = 1000; awningCache.set(key, t); return t;
}
