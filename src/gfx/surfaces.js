// Tileable wall and ground textures, painted on canvas.
import { makeCanvas, canvasTexture, mulberry32, grain, softBlotches, rr } from './canvas.js';

const cache = new Map();
function cached(key, make) {
  if (!cache.has(key)) cache.set(key, make());
  return cache.get(key);
}

export function groundTexture(kind) {
  return cached('ground:' + kind, () => canvasTexture(makeGroundCanvas(kind), { repeat: true, anisotropy: 8 }));
}

export function wallTexture(kind) {
  return cached('wall:' + kind, () => canvasTexture(makeWallCanvas(kind), { repeat: true, anisotropy: 8 }));
}

function makeWallCanvas(kind) {
  const W = 512, H = 512;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  const seed = { teal: 11, ochre: 22, brick: 33, concrete: 44, jade: 55, plum: 66, metal: 77, wood: 88, cream: 99, rust: 111 }[kind] || 7;
  const rng = mulberry32(seed);

  if (kind === 'brick') {
    x.fillStyle = '#2a1c1c';
    x.fillRect(0, 0, W, H);
    const bw = 64, bh = 32;
    for (let row = 0; row < H / bh; row++) {
      for (let col = -1; col <= W / bw; col++) {
        const ox = (row % 2) * (bw / 2);
        const px = col * bw + ox, py = row * bh;
        const v = rng();
        const pal = ['#6a3b30', '#754234', '#5d342c', '#814838', '#673a31', '#55312b', '#7a4032'];
        x.fillStyle = pal[Math.floor(v * pal.length)];
        x.fillRect(px + 2, py + 2, bw - 4, bh - 4);
        x.fillStyle = 'rgba(255,205,160,0.06)';
        x.fillRect(px + 2, py + 2, bw - 4, 2);
        x.fillStyle = 'rgba(0,0,0,0.2)';
        x.fillRect(px + 2, py + bh - 5, bw - 4, 3);
        if (rng() > 0.82) {
          x.fillStyle = 'rgba(20,40,34,0.28)';
          x.fillRect(px + 4 + rng() * 20, py + 3, 10 + rng() * 16, bh - 7);
        }
      }
    }
    softBlotches(x, W, H, rng, ['rgba(8,18,20,0.28)', 'rgba(255,160,95,0.08)', 'rgba(20,60,55,0.16)'], 14, 40, 130);
    grain(x, W, H, rng, 3800, 0.08);
    return c;
  }

  const bases = {
    teal: ['#1b4547', '#235457', '#173c41'],
    jade: ['#2a5148', '#35655a', '#20433f'],
    ochre: ['#7b4a35', '#8e583d', '#693f30'],
    plum: ['#3a2c4d', '#453558', '#2d243f'],
    concrete: ['#343f47', '#3f4b53', '#2a343c'],
    metal: ['#1e2a32', '#26343e', '#18242c'],
    wood: ['#3c2a21', '#4b3427', '#30221c'],
    cream: ['#8d7a63', '#9b876e', '#7c6b58'],
    rust: ['#5c3d32', '#6d4737', '#4a322c'],
  }[kind] || ['#2a3c44', '#33474f', '#21323a'];

  // plaster / panel base with broad tonal clouds
  x.fillStyle = bases[0];
  x.fillRect(0, 0, W, H);
  softBlotches(x, W, H, rng, [bases[1], bases[2], 'rgba(8,18,24,0.24)', 'rgba(255,196,140,0.07)'], 22, 50, 150);

  if (kind === 'metal' || kind === 'concrete' || kind === 'plum') {
    // industrial panels
    const pw = 128, ph = 128;
    for (let py = 0; py < H; py += ph) {
      for (let px = 0; px < W; px += pw) {
        x.fillStyle = `rgba(0,0,0,${0.06 + rng() * 0.1})`;
        if (rng() > 0.5) x.fillRect(px + 1, py + 1, pw - 2, ph - 2);
        x.strokeStyle = 'rgba(3,10,14,0.55)';
        x.lineWidth = 3;
        x.strokeRect(px + 1.5, py + 1.5, pw - 3, ph - 3);
        x.strokeStyle = 'rgba(255,225,190,0.09)';
        x.lineWidth = 1;
        x.beginPath(); x.moveTo(px + 3, py + 4); x.lineTo(px + pw - 3, py + 4); x.stroke();
        // rivets
        x.fillStyle = 'rgba(4,10,14,0.55)';
        for (const [dx, dy] of [[10, 10], [pw - 10, 10], [10, ph - 10], [pw - 10, ph - 10]]) {
          x.beginPath(); x.arc(px + dx, py + dy, 2.4, 0, 7); x.fill();
        }
        if (kind === 'plum' && rng() > 0.45) {
          // faint art-nouveau tile motif
          x.strokeStyle = 'rgba(255,180,140,0.12)';
          x.lineWidth = 2;
          x.beginPath();
          x.arc(px + pw / 2, py + ph / 2, 28, 0, 7);
          x.moveTo(px + pw / 2, py + ph / 2 - 28); x.lineTo(px + pw / 2, py + ph / 2 + 28);
          x.stroke();
        }
      }
    }
  } else if (kind === 'brick' || kind === 'wood') {
    // vertical / horizontal seams
    if (kind === 'wood') {
      for (let py = 0; py < H; py += 64) {
        x.fillStyle = 'rgba(0,0,0,0.4)';
        x.fillRect(0, py, W, 3);
        x.fillStyle = 'rgba(255,200,150,0.07)';
        x.fillRect(0, py + 3, W, 2);
        for (let i = 0; i < 3; i++) {
          x.fillStyle = `rgba(${rng() > 0.5 ? '255,190,130' : '10,8,8'},${0.05 + rng() * 0.05})`;
          x.fillRect(rng() * W, py + 6, 80 + rng() * 140, 2 + rng() * 5);
        }
      }
    } else {
      x.strokeStyle = 'rgba(0,0,0,0.25)';
      x.lineWidth = 2;
      for (let py = 0; py < H; py += 128) { x.beginPath(); x.moveTo(0, py); x.lineTo(W, py); x.stroke(); }
      x.fillStyle = 'rgba(255,220,180,0.06)';
      for (let i = 0; i < 12; i++) x.fillRect(0, i * 42 + 5, W, 1.5);
    }
  } else {
    // plaster panels with subtle seams + horizontal string courses
    x.strokeStyle = 'rgba(4,14,18,0.22)';
    x.lineWidth = 2;
    for (let px = 0; px <= W; px += 256) { x.beginPath(); x.moveTo(px, 0); x.lineTo(px, H); x.stroke(); }
    for (let py = 0; py <= H; py += 170) {
      x.fillStyle = 'rgba(3,12,16,0.3)'; x.fillRect(0, py, W, 3);
      x.fillStyle = 'rgba(255,225,190,0.08)'; x.fillRect(0, py + 3, W, 2);
    }
    // chipped plaster spots
    for (let i = 0; i < 16; i++) {
      const px = rng() * W, py = rng() * H, w = 8 + rng() * 34, h = 5 + rng() * 16;
      x.fillStyle = kind === 'ochre' ? 'rgba(70,42,34,0.35)' : 'rgba(8,26,30,0.34)';
      x.beginPath(); x.ellipse(px, py, w * 0.5, h * 0.5, rng() * 3, 0, 7); x.fill();
    }
  }

  // vertical rain streaks
  for (let i = 0; i < 26; i++) {
    const px = rng() * W, py = rng() * H, len = 50 + rng() * 160;
    const g = x.createLinearGradient(0, py, 0, py + len);
    g.addColorStop(0, 'rgba(2,10,14,0.26)');
    g.addColorStop(1, 'rgba(2,10,14,0)');
    x.fillStyle = g;
    x.fillRect(px, py, 1.5 + rng() * 3.5, len);
  }
  // rust drips on metal / concrete
  if (kind === 'metal' || kind === 'concrete') {
    for (let i = 0; i < 8; i++) {
      const px = rng() * W, py = rng() * H, len = 60 + rng() * 120;
      const g = x.createLinearGradient(0, py, 0, py + len);
      g.addColorStop(0, 'rgba(150,80,45,0.28)');
      g.addColorStop(1, 'rgba(150,80,45,0)');
      x.fillStyle = g;
      x.fillRect(px, py, 3 + rng() * 5, len);
    }
  }
  // moss in lower seams (tiled, softly)
  for (let i = 0; i < 10; i++) {
    const px = rng() * W, py = rng() * H;
    const g = x.createRadialGradient(px, py, 0, px, py, 34 + rng() * 30);
    g.addColorStop(0, 'rgba(58,92,56,0.24)');
    g.addColorStop(1, 'rgba(40,70,48,0)');
    x.fillStyle = g; x.fillRect(px - 70, py - 70, 140, 140);
  }
  grain(x, W, H, rng, 4600, 0.075);
  return c;
}

function makeGroundCanvas(kind) {
  const c = makeCanvas(512, 512);
  const x = c.getContext('2d');
  const rng = mulberry32({ asphalt: 201, pavers: 202, plaza: 203, moss: 204, market: 205, roof: 206, woodfloor: 207, cobble: 208 }[kind] || 200);

  if (kind === 'asphalt') {
    const img = x.createImageData(512, 512);
    const r = mulberry32(991);
    for (let i = 0; i < 512 * 512; i++) {
      const v = r();
      const base = 18 + v * 10;
      img.data[i * 4] = base + 2;
      img.data[i * 4 + 1] = base + 12;
      img.data[i * 4 + 2] = base + 18;
      img.data[i * 4 + 3] = 255;
    }
    x.putImageData(img, 0, 0);
    softBlotches(x, 512, 512, rng, ['rgba(4,12,18,0.4)', 'rgba(40,80,86,0.2)', 'rgba(80,95,100,0.1)'], 14, 30, 110);
    // aggregate
    for (let i = 0; i < 3000; i++) {
      x.fillStyle = rng() > 0.5 ? 'rgba(150,175,180,0.12)' : 'rgba(0,6,10,0.3)';
      x.fillRect(rng() * 512, rng() * 512, 1 + rng() * 2, 1 + rng() * 2);
    }
    // cracks
    x.strokeStyle = 'rgba(2,8,12,0.55)';
    for (let k = 0; k < 4; k++) {
      let px = rng() * 512, py = rng() * 512;
      x.lineWidth = 1 + rng() * 1.5;
      x.beginPath(); x.moveTo(px, py);
      for (let s = 0; s < 9; s++) { px += (rng() - 0.5) * 50; py += (rng() - 0.5) * 50; x.lineTo(px, py); }
      x.stroke();
    }
    // patched seams
    x.strokeStyle = 'rgba(0,5,9,0.35)'; x.lineWidth = 3;
    x.strokeRect(1.5, 1.5, 509, 509);
    return c;
  }

  if (kind === 'pavers' || kind === 'market' || kind === 'cobble') {
    const pal = kind === 'market'
      ? ['#5b4a42', '#66534a', '#53433d', '#6e584c', '#4c3d39', '#61504a']
      : kind === 'cobble'
        ? ['#2c3d42', '#34474b', '#26363c', '#3a4b4e', '#263b3d']
        : ['#2b3b42', '#33454b', '#25343b', '#3a4c52', '#2e4046'];
    x.fillStyle = '#0d171c'; x.fillRect(0, 0, 512, 512);
    const tw = 64, th = 42.666;
    for (let row = 0; row < 12; row++) {
      const off = (row % 2) * (tw / 2) + (kind === 'cobble' ? (rng() - 0.5) * 10 : 0);
      for (let col = -1; col < 9; col++) {
        const px = col * tw + off + 2, py = row * th + 2;
        const colr = pal[Math.floor(rng() * pal.length)];
        x.fillStyle = colr;
        rr(x, px, py, tw - 4, th - 4, kind === 'cobble' ? 7 : 3); x.fill();
        x.fillStyle = 'rgba(255,220,190,0.06)'; x.fillRect(px + 2, py + 2, tw - 8, 2);
        x.fillStyle = 'rgba(0,0,0,0.2)'; x.fillRect(px + 2, py + th - 8, tw - 8, 3);
        if (rng() > 0.7) {
          x.fillStyle = 'rgba(52,86,52,0.34)';
          x.beginPath(); x.ellipse(px + rng() * (tw - 8), py + (rng() > 0.5 ? th - 7 : 7), 8 + rng() * 8, 4 + rng() * 3, rng() * 3, 0, 7); x.fill();
        }
      }
    }
    softBlotches(x, 512, 512, rng, ['rgba(4,14,18,0.42)', 'rgba(70,110,100,0.14)', 'rgba(255,160,100,0.05)'], 10, 40, 110);
    grain(x, 512, 512, rng, 3500, 0.075);
    return c;
  }

  if (kind === 'plaza') {
    x.fillStyle = '#102129'; x.fillRect(0, 0, 512, 512);
    for (let gy = 0; gy < 4; gy++) {
      for (let gx = 0; gx < 4; gx++) {
        const px = gx * 128, py = gy * 128;
        const alt = (gx + gy) % 2 === 0;
        x.fillStyle = alt ? '#243d44' : '#1d343d';
        x.fillRect(px + 3, py + 3, 122, 122);
        x.strokeStyle = 'rgba(255,205,150,0.16)'; x.lineWidth = 2;
        x.strokeRect(px + 9, py + 9, 110, 110);
        // inlaid diamond / star
        x.save();
        x.translate(px + 64, py + 64);
        x.rotate(Math.PI / 4);
        x.strokeStyle = 'rgba(190,150,100,0.26)'; x.lineWidth = 2.5;
        x.strokeRect(-30, -30, 60, 60);
        x.strokeStyle = 'rgba(100,200,190,0.18)';
        x.strokeRect(-18, -18, 36, 36);
        x.restore();
        x.fillStyle = 'rgba(0,0,0,0.18)';
        x.fillRect(px + 3, py + 118, 122, 7);
        if (rng() > 0.68) {
          x.fillStyle = 'rgba(58,96,66,0.32)';
          x.beginPath(); x.ellipse(px + 20 + rng() * 88, py + 20 + rng() * 88, 16 + rng() * 18, 7 + rng() * 8, rng() * 3, 0, 7); x.fill();
        }
      }
    }
    softBlotches(x, 512, 512, rng, ['rgba(3,12,18,0.36)', 'rgba(80,140,130,0.12)'], 8, 50, 130);
    grain(x, 512, 512, rng, 3200, 0.06);
    return c;
  }

  if (kind === 'moss') {
    x.fillStyle = '#16281f'; x.fillRect(0, 0, 512, 512);
    softBlotches(x, 512, 512, rng, ['rgba(42,74,44,0.75)', 'rgba(66,98,55,0.5)', 'rgba(24,48,40,0.65)', 'rgba(92,110,58,0.34)', 'rgba(14,28,24,0.6)'], 30, 26, 95);
    for (let i = 0; i < 2600; i++) {
      const px = rng() * 512, py = rng() * 512;
      x.strokeStyle = rng() > 0.55 ? 'rgba(108,134,72,0.45)' : 'rgba(30,62,42,0.5)';
      x.lineWidth = 1;
      x.beginPath(); x.moveTo(px, py); x.lineTo(px + (rng() - 0.5) * 5, py - 2 - rng() * 5); x.stroke();
    }
    for (let i = 0; i < 26; i++) {
      x.fillStyle = 'rgba(50,38,30,0.5)';
      x.beginPath(); x.ellipse(rng() * 512, rng() * 512, 4 + rng() * 10, 2 + rng() * 5, rng() * 3, 0, 7); x.fill();
    }
    return c;
  }

  if (kind === 'roof') {
    x.fillStyle = '#253238'; x.fillRect(0, 0, 512, 512);
    softBlotches(x, 512, 512, rng, ['rgba(8,18,24,0.45)', 'rgba(60,86,92,0.22)', 'rgba(44,72,56,0.25)'], 18, 30, 100);
    x.strokeStyle = 'rgba(4,10,14,0.5)'; x.lineWidth = 3;
    for (let p = 0; p <= 512; p += 128) {
      x.beginPath(); x.moveTo(p, 0); x.lineTo(p, 512); x.stroke();
      x.beginPath(); x.moveTo(0, p); x.lineTo(512, p); x.stroke();
    }
    grain(x, 512, 512, rng, 5000, 0.09);
    return c;
  }

  if (kind === 'woodfloor') {
    x.fillStyle = '#4a3023'; x.fillRect(0, 0, 512, 512);
    for (let row = 0; row < 8; row++) {
      const py = row * 64;
      for (let col = -1; col < 3; col++) {
        const off = (row % 2) * 85;
        const px = col * 170 + off;
        x.fillStyle = ['#583928', '#4d3123', '#64412d', '#422b20', '#5d3b29'][Math.floor(rng() * 5)];
        x.fillRect(px + 2, py + 2, 166, 60);
        x.fillStyle = 'rgba(255,210,170,0.07)'; x.fillRect(px + 2, py + 2, 166, 2);
        x.fillStyle = 'rgba(0,0,0,0.3)'; x.fillRect(px + 2, py + 59, 166, 3);
        for (let i = 0; i < 3; i++) {
          x.fillStyle = `rgba(20,10,8,${0.1 + rng() * 0.1})`;
          x.fillRect(px + 8, py + 8 + rng() * 44, 40 + rng() * 110, 1.5);
        }
      }
    }
    grain(x, 512, 512, rng, 3000, 0.05);
    return c;
  }
  return c;
}
