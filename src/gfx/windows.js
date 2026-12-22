// Apartment window textures. Lit variants are used with unlit materials, dark ones with glossy glass.
import { makeCanvas, canvasTexture, mulberry32, rr } from './canvas.js';

export const WINDOW_TYPES = ['warm', 'amber', 'teal', 'pink', 'cool', 'dark', 'warm2'];
const cache = new Map();

export function windowTexture(type) {
  if (!cache.has(type)) cache.set(type, canvasTexture(makeWindow(type)));
  return cache.get(type);
}

function makeWindow(type) {
  const W = 128, H = 192;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  const rng = mulberry32([...type].reduce((a, ch) => a + ch.charCodeAt(0) * 17, 3));
  const dark = type === 'dark';

  // outer wooden / iron frame
  x.fillStyle = dark ? '#0a1319' : '#16191c';
  x.fillRect(0, 0, W, H);
  x.fillStyle = 'rgba(255,225,190,0.08)';
  x.fillRect(3, 3, W - 6, 2);
  // recessed shadow
  x.fillStyle = 'rgba(0,0,0,0.45)';
  x.fillRect(9, 9, W - 18, H - 18);

  const ix = 13, iy = 13, iw = W - 26, ih = H - 26;
  const g = x.createLinearGradient(0, iy, 0, iy + ih);
  const pal = {
    warm: ['#ffe1a3', '#ffb55f', '#c9703a'],
    amber: ['#ffd08a', '#ef9342', '#8f4b2b'],
    teal: ['#a9f3e8', '#3fb8ae', '#165e68'],
    pink: ['#ffc9dc', '#e7789f', '#7e3c74'],
    cool: ['#dbe7ff', '#83a3d8', '#3b568b'],
    dark: ['#173340', '#0e2633', '#081722'],
    warm2: ['#ffe7b6', '#f4ad68', '#a65d43'],
  }[type];
  g.addColorStop(0, pal[0]); g.addColorStop(0.55, pal[1]); g.addColorStop(1, pal[2]);
  x.fillStyle = g;
  x.fillRect(ix, iy, iw, ih);

  if (dark) {
    // evening sky reflection on black glass
    const rg = x.createLinearGradient(ix, iy, ix + iw, iy + ih);
    rg.addColorStop(0, 'rgba(80,150,170,0.25)');
    rg.addColorStop(0.4, 'rgba(20,50,70,0)');
    rg.addColorStop(1, 'rgba(255,140,90,0.14)');
    x.fillStyle = rg; x.fillRect(ix, iy, iw, ih);
    x.save(); x.beginPath(); x.rect(ix, iy, iw, ih); x.clip();
    x.fillStyle = 'rgba(160,220,230,0.1)';
    x.beginPath(); x.moveTo(ix + 10, iy + ih); x.lineTo(ix + 58, iy); x.lineTo(ix + 82, iy); x.lineTo(ix + 34, iy + ih); x.fill();
    x.fillStyle = 'rgba(255,180,140,0.08)';
    x.beginPath(); x.moveTo(ix + 58, iy + ih); x.lineTo(ix + 104, iy); x.lineTo(ix + 112, iy); x.lineTo(ix + 66, iy + ih); x.fill();
    x.restore();
  } else {
    // soft interior depth: bright upper pool from lamp, darker floor
    const lampX = ix + iw * (0.35 + 0.3 * rng());
    const gl = x.createRadialGradient(lampX, iy + 38, 2, lampX, iy + 44, 86);
    gl.addColorStop(0, 'rgba(255,250,224,0.9)');
    gl.addColorStop(0.25, 'rgba(255,235,190,0.35)');
    gl.addColorStop(1, 'rgba(255,210,160,0)');
    x.fillStyle = gl; x.fillRect(ix, iy, iw, ih);
    // pendant lamp
    x.strokeStyle = 'rgba(40,24,18,0.7)'; x.lineWidth = 2;
    x.beginPath(); x.moveTo(lampX, iy); x.lineTo(lampX, iy + 30); x.stroke();
    x.fillStyle = 'rgba(255,250,230,0.95)';
    x.beginPath(); x.arc(lampX, iy + 36, 7, 0, 7); x.fill();

    const style = Math.floor(rng() * 5);
    if (style === 0) {
      // curtains
      x.fillStyle = pal[2];
      x.globalAlpha = 0.78;
      x.beginPath(); x.moveTo(ix, iy); x.lineTo(ix + 30, iy);
      x.quadraticCurveTo(ix + 16, iy + 70, ix + 8, iy + ih); x.lineTo(ix, iy + ih); x.fill();
      x.beginPath(); x.moveTo(ix + iw, iy); x.lineTo(ix + iw - 28, iy);
      x.quadraticCurveTo(ix + iw - 14, iy + 70, ix + iw - 7, iy + ih); x.lineTo(ix + iw, iy + ih); x.fill();
      x.globalAlpha = 1;
      x.strokeStyle = 'rgba(40,20,14,0.22)'; x.lineWidth = 2;
      for (let k = 1; k < 4; k++) {
        x.beginPath(); x.moveTo(ix + k * 7, iy + 4); x.lineTo(ix + k * 3, iy + ih - 4); x.stroke();
        x.beginPath(); x.moveTo(ix + iw - k * 7, iy + 4); x.lineTo(ix + iw - k * 3, iy + ih - 4); x.stroke();
      }
      // window plant silhouette
      x.fillStyle = 'rgba(30,46,30,0.78)';
      bboxPlant(x, ix + 34, iy + ih - 8, 0.75, rng);
    } else if (style === 1) {
      // horizontal blinds
      x.fillStyle = 'rgba(40,24,16,0.32)';
      for (let y = iy + 4; y < iy + ih * (0.35 + rng() * 0.4); y += 10) x.fillRect(ix, y, iw, 4);
      // standing lamp silhouette
      x.fillStyle = 'rgba(30,20,16,0.75)';
      x.fillRect(ix + iw - 28, iy + ih - 58, 3, 58);
      x.beginPath(); x.moveTo(ix + iw - 42, iy + ih - 88); x.lineTo(ix + iw - 12, iy + ih - 88); x.lineTo(ix + iw - 17, iy + ih - 120); x.lineTo(ix + iw - 37, iy + ih - 120); x.fill();
      x.fillStyle = 'rgba(255,230,180,0.55)';
      x.beginPath(); x.moveTo(ix + iw - 42, iy + ih - 86); x.lineTo(ix + iw - 12, iy + ih - 86); x.lineTo(ix + iw - 17, iy + ih - 100); x.lineTo(ix + iw - 37, iy + ih - 100); x.fill();
    } else if (style === 2) {
      // a cat on the sill
      x.fillStyle = 'rgba(24,18,18,0.88)';
      const cx = ix + iw * 0.58, cy = iy + ih - 12;
      x.beginPath(); x.ellipse(cx, cy - 12, 15, 19, 0, 0, 7); x.fill();
      x.beginPath(); x.arc(cx, cy - 36, 11, 0, 7); x.fill();
      x.beginPath(); x.moveTo(cx - 11, cy - 40); x.lineTo(cx - 12, cy - 54); x.lineTo(cx - 3, cy - 45); x.fill();
      x.beginPath(); x.moveTo(cx + 11, cy - 40); x.lineTo(cx + 12, cy - 54); x.lineTo(cx + 3, cy - 45); x.fill();
      // hanging plant
      x.strokeStyle = 'rgba(28,52,32,0.8)'; x.lineWidth = 2;
      for (let k = 0; k < 5; k++) {
        x.beginPath(); x.moveTo(ix + 12 + k * 5, iy);
        x.quadraticCurveTo(ix + 8 + k * 8, iy + 34 + k * 8, ix + 16 + k * 5, iy + 50 + k * 12); x.stroke();
      }
    } else if (style === 3) {
      // shelves with books / bottles
      x.fillStyle = 'rgba(42,24,16,0.5)';
      for (let sy = iy + 56; sy < iy + ih - 10; sy += 36) {
        x.fillRect(ix + 8, sy, iw - 16, 4);
        for (let bx = ix + 12; bx < ix + iw - 14; bx += 7) {
          if (rng() > 0.25) {
            x.fillStyle = ['rgba(70,40,26,0.65)', 'rgba(30,64,72,0.65)', 'rgba(110,50,50,0.6)', 'rgba(36,34,28,0.7)'][Math.floor(rng() * 4)];
            x.fillRect(bx, sy - 6 - rng() * 16, 5, 22);
          }
        }
      }
      x.fillStyle = 'rgba(30,20,15,0.78)';
      bbCat(x, ix + 84, iy + ih - 12, 1.0);
    } else {
      // half-drawn blind + potted tree
      x.fillStyle = 'rgba(50,28,18,0.35)';
      for (let y = iy + 4; y < iy + 60; y += 9) x.fillRect(ix, y, iw, 4);
      x.fillStyle = 'rgba(26,42,28,0.82)';
      bboxPlant(x, ix + 40, iy + ih - 6, 1.15, rng);
      x.fillStyle = 'rgba(120,60,38,0.8)';
      x.fillRect(ix + 27, iy + ih - 22, 26, 18);
    }
    // warm inner glow at bottom
    const fg = x.createLinearGradient(0, iy + ih - 54, 0, iy + ih);
    fg.addColorStop(0, 'rgba(255,160,90,0)'); fg.addColorStop(1, 'rgba(255,170,95,0.24)');
    x.fillStyle = fg; x.fillRect(ix, iy + ih - 54, iw, 54);
  }

  // mullions / glazing bars
  x.fillStyle = dark ? '#081116' : '#15181b';
  x.fillRect(W / 2 - 3, iy, 6, ih);
  x.fillRect(ix, iy + ih * 0.47 - 3, iw, 6);
  x.fillStyle = 'rgba(255,220,180,0.12)';
  x.fillRect(ix, iy + ih * 0.47 - 3, iw, 1);
  // glass glint
  if (!dark) {
    x.fillStyle = 'rgba(255,255,255,0.08)';
    x.beginPath(); x.moveTo(ix + 14, iy + ih); x.lineTo(ix + iw * 0.45, iy); x.lineTo(ix + iw * 0.6, iy); x.lineTo(ix + 32, iy + ih); x.fill();
  }
  // sill highlight
  x.fillStyle = 'rgba(255,220,185,0.13)';
  x.fillRect(0, H - 10, W, 3);
  return c;
}

function bboxPlant(x, bx, by, s, rng) {
  x.fillStyle = 'rgba(122,66,40,0.85)';
  x.fillRect(bx - 11 * s, by - 14 * s, 22 * s, 14 * s);
  for (let i = 0; i < 8; i++) {
    const a = -Math.PI / 2 + (rng() - 0.5) * 1.6;
    const len = (22 + rng() * 18) * s;
    x.beginPath();
    x.ellipse(bx + Math.cos(a) * len * 0.55, by - 14 * s + Math.sin(a) * len * 0.55, len * 0.5, 5 * s, a, 0, 7);
    x.fill();
  }
}

function bbCat(x, bx, by, s) {
  x.beginPath(); x.ellipse(bx, by - 14 * s, 12 * s, 16 * s, 0, 0, 7); x.fill();
  x.beginPath(); x.arc(bx, by - 36 * s, 10 * s, 0, 7); x.fill();
  x.beginPath(); x.moveTo(bx - 10 * s, by - 40 * s); x.lineTo(bx - 11 * s, by - 52 * s); x.lineTo(bx - 2 * s, by - 44 * s); x.fill();
  x.beginPath(); x.moveTo(bx + 10 * s, by - 40 * s); x.lineTo(bx + 11 * s, by - 52 * s); x.lineTo(bx + 2 * s, by - 44 * s); x.fill();
  x.strokeStyle = x.fillStyle; x.lineWidth = 4 * s; x.lineCap = 'round';
  x.beginPath(); x.moveTo(bx + 10 * s, by - 5 * s); x.quadraticCurveTo(bx + 24 * s, by - 12 * s, bx + 18 * s, by - 28 * s); x.stroke();
}
