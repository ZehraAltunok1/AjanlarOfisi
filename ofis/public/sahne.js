// Night-hall backdrop for the office: a 320x310 pixel canvas behind the 960x930 SVG
// (1 canvas pixel = 3 SVG units). Static stone, windows and floor are drawn once;
// stars twinkle and candles float and flicker on top. Honours prefers-reduced-motion.

const W = 320, H = 310;
// Kariyer Kanadı: a lower wing behind a stone partition with an arched doorway (canvas y >= DIV).
const DIV = 196, DIV_H = 18, DOOR_X = 160;
const C = {
  ink: '#120a1c', mortar: '#1f1730',
  stone: ['#2a2140', '#2f2546', '#352a4d', '#3b2f55'],
  stoneHi: '#4b3d66', stoneLo: '#1a1228',
  sky: ['#0f0c2e', '#1a1240', '#2a1650', '#3d1d5c', '#55246a'],
  star: ['#fff4dc', '#d7c8ff', '#9d8fd6'],
  woodK: '#1b1020', woodD: '#3b2416', woodM: '#5c3a24', woodL: '#8a5a3b', woodH: '#b07a4e',
  floor: ['#2c1b14', '#30201a', '#362317'],
  gold: '#c98f2c', goldH: '#f6d673', bordo: '#6a1826', bordoH: '#8c2335', plum: '#3a1848', plumH: '#4f2160',
  cream: '#f2e3c0', creamH: '#fff6e0', creamS: '#cbb58e',
};
const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
const dither = (x, y, d) => BAYER[y & 3][x & 3] / 16 < d;
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createBackdrop(canvas, { lights = [] } = {}) {
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const bg = document.createElement('canvas');
  bg.width = W;
  bg.height = H;
  const b = bg.getContext('2d');
  const R = (c, x, y, w, h, col) => {
    c.fillStyle = col;
    c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };
  const rand = rng(424);
  const WALL = 37;
  const stars = [];

  // ---- stone wall ----
  R(b, 0, 0, W, WALL, C.mortar);
  for (let y = 0, row = 0; y < WALL; y += 5, row++) {
    for (let x = row % 2 ? -6 : 0; x < W; x += 12) {
      R(b, x + 1, y + 1, 11, 4, C.stone[Math.floor(rand() * 4)]);
      if (rand() < 0.3) R(b, x + 1, y + 1, 11, 1, C.stoneHi + '66');
    }
  }
  // arched windows (left part of the wall, clear of the sign, clock and board)
  const arch = (y, t, r) => {
    const ay = t + r;
    if (y >= ay) return r;
    const dy = ay - y;
    return dy > r ? -1 : Math.floor(Math.sqrt(r * r - dy * dy));
  };
  for (const cx of [26, 66]) {
    const hw = 11, top = 4, bottom = 33;
    for (let y = top - 3; y < bottom; y++) {
      const ho = arch(y, top - 3, hw + 3);
      if (ho > 0) R(b, cx - ho, y, ho * 2, 1, C.stoneHi);
      const hi = arch(y, top - 1, hw + 1);
      if (hi > 0) R(b, cx - hi, y, hi * 2, 1, C.ink);
    }
    for (let y = top; y < bottom; y++) {
      const h = arch(y, top, hw);
      if (h <= 0) continue;
      const band = ((y - top) / (bottom - top)) * (C.sky.length - 1);
      const i = Math.floor(band), f = band - i;
      for (let x = cx - h; x < cx + h; x++) R(b, x, y, 1, 1, dither(x, y, f) ? C.sky[Math.min(4, i + 1)] : C.sky[i]);
    }
    for (let i = 0; i < 16; i++) {
      const y = top + 2 + Math.floor(rand() * (bottom - top - 4));
      const h = arch(y, top, hw) - 1;
      if (h < 2) continue;
      const x = cx - h + Math.floor(rand() * h * 2);
      if (rand() < 0.45) stars.push({ x, y, ph: rand() * 6.28, sp: 1 + rand() * 2 });
      else R(b, x, y, 1, 1, C.star[1 + Math.floor(rand() * 2)]);
    }
    R(b, cx, top, 1, bottom - top, C.ink);
    R(b, cx - hw, top + hw + 7, hw * 2, 1, C.ink);
    R(b, cx - hw - 3, bottom, hw * 2 + 6, 2, C.stoneHi);
  }
  // moon in the first window
  for (let y = -3; y <= 3; y++)
    for (let x = -3; x <= 3; x++) if (x * x + y * y <= 9) R(b, 20 + x, 11 + y, 1, 1, (x + 1) ** 2 + (y - 1) ** 2 <= 9 ? '#f8eac8' : C.sky[1]);
  // small banners between the windows and beside the board
  for (const [px, col, hi] of [[46, C.bordo, C.bordoH], [92, C.plum, C.plumH], [226, C.bordo, C.bordoH]]) {
    R(b, px - 4, 2, 9, 1, C.gold);
    R(b, px - 3, 3, 7, 22, col);
    R(b, px - 3, 3, 1, 22, hi);
    R(b, px - 2, 25, 5, 1, col);
    R(b, px - 1, 26, 3, 1, col);
    R(b, px, 27, 1, 1, col);
    R(b, px, 10, 1, 5, C.goldH);
    R(b, px - 2, 12, 5, 1, C.goldH);
  }
  // vault shadow
  for (let y = 0; y < WALL; y++) for (let x = 0; x < W; x++) if (dither(x, y, Math.max(0, 1 - y / 16) * 0.6)) R(b, x, y, 1, 1, C.ink);
  // wainscot rail
  R(b, 0, WALL, W, 2, C.woodL);
  R(b, 0, WALL, W, 1, C.woodH);
  R(b, 0, WALL + 2, W, 1, C.woodK);

  // ---- floor ----
  for (let y = WALL + 3, row = 0; y < H; y += 5, row++) {
    R(b, 0, y, W, 5, C.floor[row % 3]);
    R(b, 0, y, W, 1, '#24160f');
    for (let x = Math.floor(rand() * 40); x < W; x += 34 + Math.floor(rand() * 20)) R(b, x, y + 1, 1, 4, '#24160f');
  }
  // newsroom carpet runner (under the three front desks)
  const rug = (x, y, w, h, col, hi) => {
    R(b, x - 1, y - 1, w + 2, h + 2, C.woodK);
    R(b, x, y, w, h, col);
    R(b, x + 2, y + 2, w - 4, 1, C.gold);
    R(b, x + 2, y + h - 3, w - 4, 1, C.gold);
    R(b, x + 2, y + 2, 1, h - 4, C.gold);
    R(b, x + w - 3, y + 2, 1, h - 4, C.gold);
    for (let i = x + 6; i < x + w - 6; i += 8) {
      R(b, i, y + Math.floor(h / 2), 2, 1, hi);
      R(b, i + 1, y + Math.floor(h / 2) - 1, 1, 3, hi);
    }
    for (let i = x; i < x + w; i += 2) {
      R(b, i, y - 2, 1, 1, C.creamS);
      R(b, i, y + h + 1, 1, 1, C.creamS);
    }
  };
  rug(20, 100, 194, 44, C.bordo, C.bordoH);
  // boss dais: raised plum platform with steps and curtains
  R(b, 232, 42, 86, 58, C.woodK);
  R(b, 233, 43, 84, 56, C.woodD);
  R(b, 233, 43, 84, 1, C.woodH);
  R(b, 233, 97, 84, 2, C.woodK);
  rug(238, 48, 74, 44, C.plum, C.plumH);
  for (const cx of [234, 315]) {
    for (let y = 40; y < 96; y++) {
      const sway = Math.round(Math.sin(y / 5) * 1);
      R(b, cx - 2 + sway, y, 4, 1, y % 6 < 3 ? C.bordo : C.bordoH);
    }
    R(b, cx - 3, 66, 6, 2, C.gold);
  }
  // ---- partition wall with an arched doorway into the career wing ----
  R(b, 0, DIV - 1, W, 1, C.woodK);
  R(b, 0, DIV, W, DIV_H, C.mortar);
  for (let y = DIV, row = 0; y < DIV + DIV_H - 2; y += 5, row++) {
    for (let x = row % 2 ? -6 : 0; x < W; x += 12) {
      R(b, x + 1, y + 1, 11, 4, C.stone[Math.floor(rand() * 4)]);
      if (rand() < 0.3) R(b, x + 1, y + 1, 11, 1, C.stoneHi + '66');
    }
  }
  R(b, 0, DIV + DIV_H - 2, W, 2, C.woodL);
  R(b, 0, DIV + DIV_H - 2, W, 1, C.woodH);
  // doorway: dark arch with a gold keystone and a wood frame
  for (let y = DIV - 2; y < DIV + DIV_H; y++) {
    const ho = arch(y, DIV - 2, 13);
    if (ho > 0) R(b, DOOR_X - ho, y, ho * 2, 1, C.woodD);
    const hi = arch(y, DIV, 11);
    if (hi > 0) R(b, DOOR_X - hi, y, hi * 2, 1, '#0d0814');
  }
  R(b, DOOR_X - 2, DIV - 3, 4, 3, C.gold);
  R(b, DOOR_X - 1, DIV - 3, 2, 1, C.goldH);
  // teal banners on the partition
  for (const px of [48, 272]) {
    R(b, px - 4, DIV + 1, 9, 1, C.gold);
    R(b, px - 3, DIV + 2, 7, 13, '#1f4a52');
    R(b, px - 3, DIV + 2, 1, 13, '#2f6b74');
    R(b, px - 1, DIV + 15, 3, 1, '#1f4a52');
    R(b, px, DIV + 6, 1, 4, C.goldH);
  }
  // wing floor: a cooler, darker oak so the two rooms read apart
  for (let y = DIV + DIV_H, row = 0; y < H; y += 5, row++) {
    R(b, 0, y, W, 5, ['#26191a', '#2a1c1c', '#2f2020'][row % 3]);
    R(b, 0, y, W, 1, '#1c1212');
    for (let x = Math.floor(rand() * 40); x < W; x += 34 + Math.floor(rand() * 20)) R(b, x, y + 1, 1, 4, '#1c1212');
  }
  // teal career carpet under the wing desks
  rug(58, 232, 250, 62, '#1f3a46', '#2f5a68');
  // warm pools of light around desks
  for (const l of lights) {
    for (let y = l.y - 22; y < l.y + 22; y++)
      for (let x = l.x - 34; x < l.x + 34; x++) {
        const dx = (x - l.x) / 34, dy = (y - l.y) / 22;
        const d = 1 - Math.sqrt(dx * dx + dy * dy);
        if (y > WALL + 3 && d > 0 && dither(x, y, d * 0.35)) R(b, x, y, 1, 1, '#5a3420');
      }
  }
  // floor vignette
  for (let y = WALL + 3; y < H; y++)
    for (let x = 0; x < W; x++) {
      const e = Math.min(x, W - 1 - x, H - 1 - y, y > DIV ? (y - DIV - DIV_H) * 2 + 8 : 99) / 26;
      if (e < 1 && dither(x, y, (1 - e) * 0.5)) R(b, x, y, 1, 1, '#140c0a');
    }

  // ---- animated layer ----
  const candles = Array.from({ length: 18 }, (_, i) => ({
    x: Math.round(8 + rand() * (W - 16)),
    y: i < 13 ? Math.round(4 + rand() * 54) : Math.round(DIV + DIV_H + 3 + rand() * 12),
    h: 5 + Math.round(rand() * 4),
    amp: 1 + rand() * 1.6,
    sp: 0.4 + rand() * 0.4,
    ph: rand() * 6.28,
    fl: rand() * 100,
  }));
  const flames = [
    [[1, -1, '#fff4c2'], [1, -2, '#ffd166'], [1, -3, '#ff9a2e']],
    [[1, -1, '#fff4c2'], [1, -2, '#ffd166'], [0, -2, '#ff9a2e'], [1, -3, '#ff9a2e']],
    [[1, -1, '#fff4c2'], [1, -2, '#ffd166'], [2, -3, '#ff9a2e']],
  ];
  function glow(x, y, r, a) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(255,170,70,${a})`);
    g.addColorStop(1, 'rgba(255,170,70,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function frame(t) {
    ctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(bg, 0, 0);
    for (const s of stars) {
      const v = Math.sin(t * s.sp + s.ph);
      R(ctx, s.x, s.y, 1, 1, v > 0.5 ? C.star[0] : v > -0.3 ? C.star[1] : C.star[2]);
    }
    for (const c of candles) {
      const y = Math.round(c.y + Math.sin(t * c.sp + c.ph) * c.amp);
      const fl = Math.sin(t * 9 + c.fl) * 0.5 + Math.sin(t * 23 + c.fl) * 0.5;
      ctx.globalCompositeOperation = 'lighter';
      glow(c.x + 1, y - 2, 10 + fl, 0.18 + fl * 0.03);
      ctx.globalCompositeOperation = 'source-over';
      R(ctx, c.x - 1, y, 5, c.h, '#2b1a1a');
      R(ctx, c.x, y, 3, c.h - 1, C.cream);
      R(ctx, c.x, y, 1, c.h - 1, C.creamH);
      R(ctx, c.x + 2, y, 1, c.h - 1, C.creamS);
      for (const [dx, dy, col] of flames[Math.floor(((Math.sin(t * 11 + c.fl) + 1) / 2) * 2.999)]) R(ctx, c.x + dx, y + dy - 1, 1, 1, col);
    }
  }

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let raf = 0, last = 0;
  const loop = (now) => {
    raf = requestAnimationFrame(loop);
    if (now - last < 1000 / 24) return;
    last = now;
    frame(now / 1000);
  };
  const sync = () => {
    cancelAnimationFrame(raf);
    if (reduce.matches || document.hidden) frame(2.2);
    else raf = requestAnimationFrame(loop);
  };
  reduce.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  sync();
}
