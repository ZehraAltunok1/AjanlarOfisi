// Shared with the personal site's salon page (kisisel-site/src/salon/hall.js); unitH added here.
// The night hall, drawn on a low-resolution canvas and scaled up with crisp pixels.
// Static parts (walls, windows, table) are drawn once per resize into an offscreen
// canvas; candles, flames, stars and the crystal ball are animated on top.

const C = {
  ink: '#120a1c',
  stone: ['#2a2140', '#2f2546', '#352a4d', '#3b2f55'],
  mortar: '#1f1730',
  stoneHi: '#4b3d66',
  stoneLo: '#1a1228',
  sky: ['#0f0c2e', '#1a1240', '#2a1650', '#3d1d5c', '#55246a'],
  star: ['#fff4dc', '#d7c8ff', '#9d8fd6'],
  woodK: '#1b1020', woodD: '#3b2416', woodM: '#5c3a24', woodL: '#8a5a3b', woodH: '#b07a4e',
  floor: ['#2c1b14', '#33201a', '#3a2418'],
  gold: '#c98f2c', goldH: '#f6d673',
  cream: '#f2e3c0', creamH: '#fff6e0', creamS: '#cbb58e',
  bordo: '#7c1d2e', bordoH: '#a83246', plum: '#4b1f5c', plumH: '#6e3585', navy: '#22306a', navyH: '#3a4fa3',
};

const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];
const dither = (x, y, d) => BAYER[y & 3][x & 3] / 16 < d;

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ onScale?: (s: number) => void, unitH?: number }} [opts]
 */
export function createHall(canvas, { onScale, unitH = 205 } = {}) {
  const ctx = canvas.getContext('2d');
  const bg = document.createElement('canvas');
  const bctx = bg.getContext('2d');
  let W = 0, H = 0, S = 3;
  let L = null; // layout
  let raf = 0, running = false, last = 0;

  const R = (c, x, y, w, h, col) => {
    c.fillStyle = col;
    c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  function layout() {
    const host = canvas.parentElement;
    const vw = host.clientWidth, vh = host.clientHeight;
    S = Math.max(2, Math.min(6, Math.floor(Math.min(vh / unitH, vw / 118))));
    W = Math.ceil(vw / S);
    H = Math.ceil(vh / S);
    canvas.width = bg.width = W;
    canvas.height = bg.height = H;
    canvas.style.width = W * S + 'px';
    canvas.style.height = H * S + 'px';
    onScale?.(S);

    const rand = rng(1907);
    const floorY = Math.round(H * 0.62);
    const cx = Math.round(W / 2);

    // windows: a big one behind the table, smaller ones stepping outwards
    const wins = [];
    const bigW = Math.max(14, Math.min(23, Math.round(W * 0.14)));
    wins.push({ cx, hw: bigW, top: Math.round(H * 0.07), bottom: floorY - 30, big: true });
    const step = Math.max(58, Math.round(bigW * 2 + 34));
    for (let k = 1; cx + k * step + 14 < W + 10; k++) {
      for (const s of [-1, 1]) {
        wins.push({ cx: cx + s * k * step, hw: 11, top: Math.round(H * 0.13), bottom: floorY - 34 });
      }
    }
    const pillars = [];
    for (let k = 0; cx + (k + 0.5) * step < W + 8; k++) {
      pillars.push(cx + (k + 0.5) * step, cx - (k + 0.5) * step);
    }

    const tw = Math.min(232, Math.round(W * 0.66)) & ~1;
    const table = { cx, tw, top: floorY + 5 };

    const nCandles = Math.max(6, Math.min(20, Math.round(W / 24)));
    const candles = [];
    for (let i = 0; i < nCandles; i++) {
      candles.push({
        x: Math.round(6 + rand() * (W - 12)),
        y: Math.round(H * 0.05 + rand() * H * 0.36),
        h: 6 + Math.round(rand() * 5),
        amp: 1.5 + rand() * 2,
        sp: 0.35 + rand() * 0.4,
        ph: rand() * Math.PI * 2,
        fl: rand() * 100,
      });
    }
    const motes = Array.from({ length: 16 }, () => ({
      x: rand() * W,
      y: rand() * H,
      sp: 1 + rand() * 2.5,
      ph: rand() * 6.28,
    }));
    L = { floorY, cx, wins, pillars, table, candles, motes, stars: [], rand };
    drawStatic();
  }

  // ---------- static layer ----------
  function drawStatic() {
    const c = bctx;
    const { floorY, wins, pillars, table, rand } = L;

    // stone wall
    R(c, 0, 0, W, floorY, C.mortar);
    const bh = 5, bw = 12;
    for (let y = 0, row = 0; y < floorY; y += bh, row++) {
      const off = row % 2 ? -6 : 0;
      for (let x = off; x < W; x += bw) {
        const col = C.stone[Math.floor(rand() * C.stone.length)];
        R(c, x + 1, y + 1, bw - 1, bh - 1, col);
        if (rand() < 0.35) R(c, x + 1, y + 1, bw - 1, 1, C.stoneHi + '66');
        if (rand() < 0.12) R(c, x + 3 + Math.floor(rand() * 6), y + 2, 2, 1, C.stoneLo);
      }
    }

    // pillars
    for (const px of pillars) {
      R(c, px - 6, 0, 12, floorY, C.stone[3]);
      R(c, px - 6, 0, 1, floorY, C.stoneHi);
      R(c, px - 5, 0, 1, floorY, C.stone[2]);
      R(c, px + 4, 0, 2, floorY, C.stoneLo);
      for (let y = 6; y < floorY; y += 9) R(c, px - 6, y, 12, 1, C.mortar);
      R(c, px - 8, floorY - 20, 16, 4, C.stone[2]);
      R(c, px - 8, floorY - 20, 16, 1, C.stoneHi);
    }

    // windows
    L.stars = [];
    for (const w of wins) drawWindow(c, w);

    // banners on pillars (alternating colours, simple star emblem)
    const banners = [[C.bordo, C.bordoH], [C.plum, C.plumH], [C.navy, C.navyH]];
    pillars.forEach((px, i) => {
      const [col, hi] = banners[i % 3];
      const top = Math.round(H * 0.1), len = Math.round(Math.min(46, H * 0.22));
      R(c, px - 8, top - 2, 16, 2, C.gold);
      R(c, px - 7, top, 14, len, col);
      R(c, px - 7, top, 1, len, hi);
      R(c, px - 7, top, 14, 1, C.goldH);
      R(c, px + 6, top, 1, len, C.ink);
      for (let i2 = 0; i2 < 4; i2++) {
        R(c, px - 7 + i2, top + len + i2, 7 - i2 * 2 + 0, 1, col);
        R(c, px + i2, top + len + i2, 7 - i2 * 2, 1, col);
      }
      const ey = top + Math.round(len * 0.42);
      R(c, px - 1, ey - 3, 2, 8, C.goldH);
      R(c, px - 4, ey, 8, 2, C.goldH);
      R(c, px - 2, ey - 1, 4, 4, C.gold);
      R(c, px - 5, top + 3, 1, len - 6, C.gold);
      R(c, px + 4, top + 3, 1, len - 6, C.gold);
    });

    // darker vault at the top + side vignette (ordered dither)
    for (let y = 0; y < floorY; y++) {
      const dTop = Math.max(0, 1 - y / (H * 0.3)) * 0.75;
      for (let x = 0; x < W; x++) {
        const edge = Math.min(x, W - 1 - x) / (W * 0.18);
        const d = Math.max(dTop, Math.max(0, 1 - edge) * 0.55);
        if (d > 0 && dither(x, y, d)) R(c, x, y, 1, 1, C.ink);
      }
    }

    // wainscot
    R(c, 0, floorY - 14, W, 14, C.woodD);
    for (let x = 2; x < W; x += 9) R(c, x, floorY - 12, 1, 11, C.woodM);
    R(c, 0, floorY - 15, W, 2, C.woodL);
    R(c, 0, floorY - 15, W, 1, C.woodH);
    R(c, 0, floorY - 1, W, 1, C.woodK);

    // floor planks with perspective
    let y = floorY, h = 2, row = 0;
    while (y < H) {
      R(c, 0, y, W, h, C.floor[row % 3]);
      R(c, 0, y, W, 1, '#24160f');
      const seam = 14 + h * 6;
      for (let x = Math.floor(rand() * seam); x < W; x += seam) R(c, x, y + 1, 1, h - 1, '#24160f');
      y += h;
      row++;
      if (row % 2 === 0) h++;
    }
    // warm pool of light under the table
    const { cx, tw, top } = table;
    for (let yy = floorY; yy < H; yy++) {
      for (let x = 0; x < W; x++) {
        const dx = (x - cx) / (tw * 0.75), dy = (yy - top - 10) / (H * 0.3);
        const d = 1 - Math.sqrt(dx * dx + dy * dy);
        if (d > 0 && dither(x, yy, d * 0.45)) R(c, x, yy, 1, 1, '#4e2e1c');
      }
    }
    // vignette on floor edges
    for (let yy = floorY; yy < H; yy++) {
      for (let x = 0; x < W; x++) {
        const edge = Math.min(x, W - 1 - x) / (W * 0.2);
        const d = Math.max(0, 1 - edge) * 0.5 + ((yy - floorY) / (H - floorY)) * 0.12;
        if (dither(x, yy, d)) R(c, x, yy, 1, 1, '#140c0a');
      }
    }

    drawTable(c);
  }

  function drawWindow(c, w) {
    const { cx, hw, top, bottom, big } = w;
    const arch = (y, t, r) => {
      const ay = t + r;
      if (y >= ay) return r;
      const dy = ay - y;
      return dy > r ? -1 : Math.floor(Math.sqrt(r * r - dy * dy));
    };
    const half = (y) => arch(y, top, hw);
    // stone frame + dark reveal
    for (let y = top - 4; y < bottom; y++) {
      const ho = arch(y, top - 4, hw + 4);
      if (ho > 0) {
        R(c, cx - ho, y, ho * 2, 1, C.stoneHi);
        R(c, cx - ho, y, 1, 1, C.stone[1]);
      }
      const hi = arch(y, top - 1, hw + 1);
      if (hi > 0) R(c, cx - hi, y, hi * 2, 1, C.ink);
    }
    // sky
    const sky = C.sky;
    for (let y = top; y < bottom; y++) {
      const h = half(y);
      if (h <= 0) continue;
      const t = (y - top) / (bottom - top);
      const band = t * (sky.length - 1);
      const i = Math.floor(band), f = band - i;
      for (let x = cx - h; x < cx + h; x++) {
        const col = dither(x, y, f) ? sky[Math.min(sky.length - 1, i + 1)] : sky[i];
        R(c, x, y, 1, 1, col);
      }
    }
    // stars
    const n = Math.round(((bottom - top) * hw * 2) / 38);
    for (let i = 0; i < n; i++) {
      const y = top + 2 + Math.floor(L.rand() * (bottom - top - 8));
      const h = half(y) - 1;
      if (h < 2) continue;
      const x = cx - h + Math.floor(L.rand() * h * 2);
      const tier = L.rand();
      if (tier < 0.35) L.stars.push({ x, y, ph: L.rand() * 6.28, sp: 1 + L.rand() * 2 });
      else R(c, x, y, 1, 1, C.star[tier < 0.7 ? 1 : 2]);
    }
    // moon in the big window
    if (big) {
      const mx = cx - Math.round(hw * 0.4), my = top + Math.round(hw * 0.9), r = Math.max(4, Math.round(hw * 0.28));
      for (let y = -r; y <= r; y++)
        for (let x = -r; x <= r; x++) {
          if (x * x + y * y > r * r) continue;
          const sh = (x + 2) * (x + 2) + (y - 1) * (y - 1) <= r * r;
          R(c, mx + x, my + y, 1, 1, sh ? '#f8eac8' : '#2a1650');
        }
      // a few lit crater pixels
      R(c, mx - r + 1, my, 1, 1, '#e2cfa3');
    }
    // lead mullions
    const bars = big ? [-Math.round(hw / 2), 0, Math.round(hw / 2)] : [0];
    for (const b of bars) R(c, cx + b, top + (b === 0 ? 0 : 3), 1, bottom - top, C.ink);
    for (let y = top + hw + 6; y < bottom - 4; y += big ? 14 : 12) {
      const h = half(y);
      R(c, cx - h, y, h * 2, 1, C.ink);
    }
    // sill
    R(c, cx - hw - 4, bottom, hw * 2 + 8, 3, C.stoneHi);
    R(c, cx - hw - 4, bottom + 2, hw * 2 + 8, 1, C.stoneLo);
  }

  function drawTable(c) {
    const { cx, tw, top } = L.table;
    const x0 = cx - tw / 2;
    // shadow
    for (let y = top + 12; y < top + 34; y++)
      for (let x = x0 - 4; x < x0 + tw + 4; x++) if (dither(x, y, 0.5)) R(c, x, y, 1, 1, '#140c0a');
    // legs
    const legs = tw > 140 ? [x0 + 6, x0 + tw / 2 - 30, x0 + tw / 2 + 27, x0 + tw - 10] : [x0 + 5, x0 + tw - 9];
    for (const lx of legs) {
      R(c, lx - 1, top + 8, 6, 26, C.woodK);
      R(c, lx, top + 8, 4, 25, C.woodD);
      R(c, lx, top + 8, 1, 25, C.woodM);
      R(c, lx - 1, top + 18, 6, 2, C.woodM);
    }
    // top surface (slight perspective)
    for (let i = 0; i < 7; i++) {
      const inset = (6 - i) * 2;
      R(c, x0 + inset - 1, top + i, tw - inset * 2 + 2, 1, C.woodK);
      R(c, x0 + inset, top + i, tw - inset * 2, 1, i % 3 === 1 ? C.woodL : C.woodM);
    }
    R(c, x0 + 12, top, tw - 24, 1, C.woodH);
    // runner
    const rw = Math.round(tw * 0.42);
    R(c, cx - rw / 2, top + 1, rw, 6, C.bordo);
    R(c, cx - rw / 2, top + 1, rw, 1, C.bordoH);
    R(c, cx - rw / 2, top + 6, rw, 1, C.gold);
    // front edge / apron
    R(c, x0 - 1, top + 7, tw + 2, 5, C.woodK);
    R(c, x0, top + 7, tw, 4, C.woodD);
    R(c, x0, top + 7, tw, 1, C.woodL);
    R(c, cx - rw / 2, top + 7, rw, 6, C.bordo);
    for (let x = cx - rw / 2; x < cx + rw / 2; x += 2) R(c, x, top + 13, 1, 1, C.gold);
    R(c, cx - rw / 2, top + 12, rw, 1, C.gold);

    // books (left)
    const bx = Math.round(cx - tw * 0.34);
    const book = (x, y, w, col, hi) => {
      R(c, x - 1, y - 1, w + 2, 5, C.woodK);
      R(c, x, y, w, 3, col);
      R(c, x, y, w, 1, hi);
      R(c, x + w - 3, y, 2, 3, C.cream);
      R(c, x + 2, y + 1, 1, 1, C.goldH);
    };
    book(bx - 9, top - 3, 18, C.bordo, C.bordoH);
    book(bx - 8, top - 7, 15, C.navy, C.navyH);
    book(bx - 6, top - 11, 13, C.plum, C.plumH);
    // a leaning book
    for (let i = 0; i < 12; i++) R(c, bx + 11 + Math.floor(i / 3), top - 1 - i, 3, 1, i === 0 ? C.woodK : '#2f6e34');

    if (tw > 120) {
      // open book (right)
      const ox = Math.round(cx + tw * 0.27);
      R(c, ox - 12, top - 1, 24, 2, C.woodK);
      for (let i = 0; i < 4; i++) {
        R(c, ox - 11 + i, top - 2 - i, 10 - i, 1, i === 3 ? C.creamH : C.cream);
        R(c, ox + 1, top - 2 - i, 10 - i, 1, i === 3 ? C.creamH : C.cream);
      }
      R(c, ox, top - 6, 1, 6, C.creamS);
      for (const ly of [3, 4]) {
        R(c, ox - 8, top - ly, 5, 1, '#9b8a6a');
        R(c, ox + 3, top - ly, 5, 1, '#9b8a6a');
      }
      // ink pot + quill
      const ix = ox + 16;
      R(c, ix - 3, top - 5, 6, 5, C.woodK);
      R(c, ix - 2, top - 4, 4, 4, '#1d2a52');
      R(c, ix - 1, top - 4, 1, 1, '#5a74c8');
      for (let i = 0; i < 9; i++) R(c, ix + Math.floor(i / 3), top - 6 - i, 1, 1, i > 5 ? C.creamH : C.cream);
      // potion
      const px = Math.round(cx - tw * 0.18);
      R(c, px - 3, top - 7, 6, 7, C.woodK);
      R(c, px - 2, top - 5, 4, 5, '#2bb3a6');
      R(c, px - 2, top - 5, 1, 2, '#9ff5ea');
      R(c, px - 1, top - 9, 2, 3, C.cream);
      R(c, px - 1, top - 10, 2, 1, C.woodM);
    }
    // crystal-ball stand
    R(c, cx - 7, top - 2, 14, 3, C.woodK);
    R(c, cx - 6, top - 2, 12, 2, C.gold);
    R(c, cx - 6, top - 2, 12, 1, C.goldH);
    R(c, cx - 4, top - 4, 8, 2, C.gold);
    // table candlesticks
    L.tableCandles = [Math.round(cx - tw * 0.45), Math.round(cx + tw * 0.45)].map((x) => {
      R(c, x - 3, top - 1, 7, 2, C.gold);
      R(c, x - 3, top - 1, 7, 1, C.goldH);
      R(c, x, top - 4, 1, 3, C.gold);
      R(c, x - 2, top - 5, 5, 1, C.gold);
      return { x: x - 1, y: top - 13, h: 8, fl: x };
    });
    L.ball = { x: cx, y: top - 13, r: 9 };
  }

  // ---------- animated layer ----------
  const flameShapes = [
    [[1, -1, '#fff4c2'], [1, -2, '#ffd166'], [1, -3, '#ff9a2e'], [1, -4, '#ff9a2e']],
    [[1, -1, '#fff4c2'], [1, -2, '#ffd166'], [0, -2, '#ff9a2e'], [1, -3, '#ff9a2e']],
    [[1, -1, '#fff4c2'], [1, -2, '#ffd166'], [2, -2, '#ff9a2e'], [1, -3, '#ffd166'], [2, -4, '#ff9a2e']],
  ];
  function glow(x, y, r, color, a) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color.replace('A', a.toFixed(3)));
    g.addColorStop(1, color.replace('A', '0'));
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function candle(x, y, h, t, fl) {
    const flick = Math.sin(t * 9 + fl) * 0.5 + Math.sin(t * 23 + fl * 2) * 0.5;
    ctx.globalCompositeOperation = 'lighter';
    glow(x + 1, y - 3, 13 + flick, 'rgba(255,170,70,A)', 0.2 + flick * 0.04);
    ctx.globalCompositeOperation = 'source-over';
    R(ctx, x - 1, y, 5, h, '#2b1a1a');
    R(ctx, x, y, 3, h - 1, C.cream);
    R(ctx, x, y, 1, h - 1, C.creamH);
    R(ctx, x + 2, y, 1, h - 1, C.creamS);
    R(ctx, x + 2, y + 1, 1, 2, C.creamH);
    R(ctx, x + 1, y - 1, 1, 1, '#2b1a1a');
    const shape = flameShapes[Math.floor(((Math.sin(t * 11 + fl) + 1) / 2) * 2.999)];
    for (const [dx, dy, col] of shape) R(ctx, x + dx, y + dy - 1, 1, 1, col);
  }

  function frame(t) {
    ctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(bg, 0, 0);

    // twinkling stars
    for (const s of L.stars) {
      const v = Math.sin(t * s.sp + s.ph);
      R(ctx, s.x, s.y, 1, 1, v > 0.55 ? C.star[0] : v > -0.2 ? C.star[1] : C.star[2]);
      if (v > 0.92) {
        R(ctx, s.x - 1, s.y, 1, 1, C.star[2]);
        R(ctx, s.x + 1, s.y, 1, 1, C.star[2]);
      }
    }

    // crystal ball
    const { x: bx, y: by, r } = L.ball;
    const pulse = (Math.sin(t * 1.3) + 1) / 2;
    ctx.globalCompositeOperation = 'lighter';
    glow(bx, by, 30 + pulse * 6, 'rgba(140,120,255,A)', 0.16 + pulse * 0.12);
    glow(bx, by + 14, 46, 'rgba(255,160,70,A)', 0.07);
    ctx.globalCompositeOperation = 'source-over';
    const ramp = ['#24164f', '#3a2580', '#5a43b5', '#8a7be0', '#bfe9ff'];
    for (let y = -r; y <= r; y++)
      for (let x = -r; x <= r; x++) {
        const d2 = x * x + y * y;
        if (d2 > r * r) continue;
        if (d2 > (r - 1) * (r - 1)) {
          R(ctx, bx + x, by + y, 1, 1, '#1b1020');
          continue;
        }
        const d = Math.sqrt(d2) / r;
        const a = Math.atan2(y, x);
        const swirl = Math.sin(a * 2 + d * 5 - t * 1.6) * 0.5 + 0.5;
        let v = (1 - d) * 0.9 + swirl * 0.45 + pulse * 0.25 - 0.2;
        const i = Math.max(0, Math.min(ramp.length - 1, Math.floor(v * ramp.length)));
        R(ctx, bx + x, by + y, 1, 1, ramp[i]);
      }
    R(ctx, bx - 4, by - 5, 2, 1, '#ffffff');
    R(ctx, bx - 5, by - 4, 1, 2, '#ffffff');
    R(ctx, bx - 2, by - 6, 1, 1, '#dff6ff');

    // golden dust over the table
    for (const m of L.motes) {
      const yy = ((m.y - t * m.sp * 2) % H + H) % H;
      const xx = m.x + Math.sin(t * 0.6 + m.ph) * 3;
      const dx = xx - bx, dy = yy - by;
      if (dx * dx + dy * dy > 70 * 70) continue;
      if (Math.sin(t * 2 + m.ph) > 0) R(ctx, xx, yy, 1, 1, '#f6d673');
    }

    // floating candles
    for (const cd of L.candles) {
      const y = Math.round(cd.y + Math.sin(t * cd.sp + cd.ph) * cd.amp);
      candle(cd.x, y, cd.h, t, cd.fl);
    }
    for (const cd of L.tableCandles) candle(cd.x, cd.y, cd.h, t, cd.fl);

    // whole-room warm breathing light
    ctx.globalCompositeOperation = 'lighter';
    glow(L.cx, L.table.top - 10, Math.max(W, H) * 0.55, 'rgba(255,150,60,A)', 0.05 + Math.sin(t * 3.1) * 0.008);
    ctx.globalCompositeOperation = 'source-over';
  }

  function loop(now) {
    raf = requestAnimationFrame(loop);
    if (now - last < 1000 / 30) return;
    last = now;
    frame(now / 1000);
  }

  return {
    resize() {
      layout();
      frame(running ? performance.now() / 1000 : 2.2);
    },
    start() {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(loop);
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
      frame(2.2);
    },
    get running() {
      return running;
    },
  };
}
