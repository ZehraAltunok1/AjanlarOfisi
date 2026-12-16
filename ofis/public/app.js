// AjanlarOfisi office screen. Reads /api/* (local server) and draws the newsroom as a
// pixel-art night hall: stone walls, floating candles, agents as little characters in chairs.
import { seatImage, characterImage } from './sprites.js';
import { createBackdrop } from './sahne.js';

const NS = 'http://www.w3.org/2000/svg';
const $ = (s) => document.querySelector(s);

/* ---------- cast ---------- */
const DESKS = {
  'yayin-yonetmeni': { label: 'Yayın Yönetmeni', short: 'Günü yönetir, ajanları sırayla çağırır', x: 480, y: 205 },
  'haber-avcisi': { label: 'Haber Avcısı', short: 'Kaynakları tarar, aday haber toplar', x: 130, y: 370 },
  dogrulayici: { label: 'Doğrulayıcı', short: 'İddiaları birincil kaynaktan kontrol eder', x: 330, y: 370 },
  yazar: { label: 'Yazar', short: 'Daily Brief ve Deep Dive yazar', x: 530, y: 370 },
  bekci: { label: 'Bekçi', short: 'Kurallara göre denetler (Haiku), çeviriyi de', x: 770, y: 385 },
  cevirmen: { label: 'Çevirmen', short: 'Kabul edilen yazıları Türkçeye çevirir', x: 760, y: 530 },
  yayinci: { label: 'Yayıncı', short: 'Onaylı yazıları gazeteye dizer', x: 560, y: 520 },
  'icerik-uretici': { label: 'İçerik Üreticisi', short: 'Yayınlanan sayıdan bülten, LinkedIn ve dizi paketi hazırlar', x: 130, y: 530 },
  zehra: { label: 'Zehra · Patron', short: 'Yayın onayı burada verilir', x: 840, y: 225 },
};
// Who sits where in the night hall: [character, chair style] (see sprites.js).
const CAST = {
  'yayin-yonetmeni': ['dragon', 'owl'],
  'haber-avcisi': ['cat', 'cat'],
  dogrulayici: ['owl', 'wizard'],
  yazar: ['wizard', 'wizard'],
  bekci: ['witch', 'witch'],
  cevirmen: ['frog', 'frog'],
  yayinci: ['mouse', 'cat'],
  'icerik-uretici': ['mouse', 'owl'],
  zehra: ['boss', 'witch'],
};
// Extras: people who stand in the office but have no job in the run (no events, not clickable).
// Removed for now at Zehra's request (2026-12-16); to bring back, restore:
// { id: 'enes-ercan', label: 'Enes Ercan', note: 'figüran · Zehra\'nın yanında', x: 736, y: 186, who: 'guest' },
const FIGURANTS = [];

function drawFigurant(svg, f) {
  const g = el('g', { class: 'figurant', id: `fig-${f.id}` }, svg);
  const t = el('title', {}, g);
  t.textContent = `${f.label} — ${f.note}`;
  el('ellipse', { cx: f.x, cy: f.y + 37, rx: 16, ry: 3, fill: '#000', opacity: 0.35 }, g);
  const img = characterImage(f.who);
  pix(g, img.src, f.x - img.w, f.y + 37 - img.h * 2, img.w * 2, img.h * 2);
  text(g, f.x, f.y + 52, f.label.toUpperCase(), { 'text-anchor': 'middle', fill: '#cdbf9f', 'font-size': 8, class: 'wall-text' });
}

const ORDER = ['haber-avcisi', 'dogrulayici', 'yazar', 'bekci', 'cevirmen', 'zehra', 'yayinci', 'icerik-uretici'];

const STATUS = {
  uyuyor: { label: 'uyuyor', color: 'var(--s-uyuyor)' },
  calisiyor: { label: 'çalışıyor', color: 'var(--s-calisiyor)' },
  bitti: { label: 'bitti', color: 'var(--s-bitti)' },
  red: { label: 'red verdi / aldı', color: 'var(--s-red)' },
  bekliyor: { label: 'onay bekliyor', color: 'var(--s-bekliyor)' },
  takildi: { label: 'takıldı', color: 'var(--s-takildi)' },
};
const EVENT_TR = {
  basladi: 'başladı', bitti: 'bitirdi', teslim: 'teslim', kabul: 'kabul', red: 'red',
  takildi: 'takıldı', 'onay-bekliyor': 'onay bekliyor', onaylandi: 'onaylandı', yayinlandi: 'yayınlandı',
};
const EVENT_COLOR = {
  basladi: 'var(--s-calisiyor)', bitti: 'var(--s-bitti)', teslim: 'var(--ink-soft)', kabul: 'var(--s-bitti)',
  red: 'var(--s-red)', takildi: 'var(--s-takildi)', 'onay-bekliyor': 'var(--s-bekliyor)', yayinlandi: 'var(--oxblood)',
};

/* ---------- state ---------- */
const app = { state: null, run: null, team: 'blog', date: null, selected: null, cursor: null, replaying: false, timer: null };

/* ---------- svg helpers ---------- */
function el(tag, attrs = {}, parent) {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
  if (parent) parent.appendChild(n);
  return n;
}
const rect = (p, x, y, w, h, fill, extra = {}) => el('rect', { x, y, width: w, height: h, fill, ...extra }, p);
const text = (p, x, y, str, attrs = {}) => {
  const t = el('text', { x, y, ...attrs }, p);
  t.textContent = str;
  return t;
};

// crisp pixel-art bitmap inside the SVG
const pix = (p, href, x, y, w, h, extra = {}) => el('image', { href, x, y, width: w, height: h, class: 'pix', ...extra }, p);

/* ---------- scene ---------- */
function drawRoom(svg) {
  // Stone walls, windows, floor, carpet and the boss dais are painted by sahne.js on a canvas
  // behind this SVG; here we only draw the props that carry data or need crisp text.
  // hanging masthead plaque
  for (const cx of [322, 578]) rect(svg, cx, 0, 2, 16, '#c98f2c');
  rect(svg, 298, 14, 304, 54, '#1b1020');
  rect(svg, 302, 18, 296, 46, '#241232', { stroke: '#c98f2c', 'stroke-width': 3 });
  text(svg, 450, 52, 'The Noonwire', { 'text-anchor': 'middle', fill: '#f6e7c1', 'font-size': 30, class: 'mast' });
  text(svg, 450, 86, 'HABER SALONU', { 'text-anchor': 'middle', fill: '#d9a441', 'font-size': 11, class: 'wall-text' });
  // astronomical clock
  const clock = el('g', { id: 'clock' }, svg);
  el('circle', { cx: 655, cy: 50, r: 28, fill: '#1b1020' }, clock);
  el('circle', { cx: 655, cy: 50, r: 25, fill: '#241232', stroke: '#c98f2c', 'stroke-width': 4 }, clock);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    rect(clock, 655 + Math.sin(a) * 19 - 1.5, 50 - Math.cos(a) * 19 - 1.5, 3, 3, i % 3 ? '#8a7be0' : '#f6d673');
  }
  el('line', { id: 'hand-h', x1: 655, y1: 50, x2: 655, y2: 37, stroke: '#f6e7c1', 'stroke-width': 4 }, clock);
  el('line', { id: 'hand-m', x1: 655, y1: 50, x2: 655, y2: 31, stroke: '#f6d673', 'stroke-width': 2 }, clock);
  rect(clock, 652, 47, 6, 6, '#c98f2c');
  text(svg, 655, 96, '12:00 = YAYIN', { 'text-anchor': 'middle', fill: '#cdbf9f', 'font-size': 9, class: 'wall-text' });
  // status board: slate in a carved frame
  rect(svg, 708, 10, 228, 84, '#1b1020');
  rect(svg, 712, 14, 220, 76, '#1d2a2a', { stroke: '#8a5a3b', 'stroke-width': 4 });
  text(svg, 724, 36, 'DURUM PANOSU', { fill: '#d9a441', 'font-size': 10, class: 'wall-text' });
  text(svg, 724, 58, '', { id: 'board-1', fill: '#f6e7c1', 'font-size': 11, class: 'wall-text' });
  text(svg, 724, 78, '', { id: 'board-2', fill: '#cdbf9f', 'font-size': 9, class: 'wall-text' });

  text(svg, 712, 146, 'PATRON KÜRSÜSÜ', { fill: '#d9a441', 'font-size': 10, class: 'wall-text' });
  // printing press: dark iron with gold trim
  const press = el('g', {}, svg);
  rect(press, 336, 484, 128, 78, '#1b1020');
  rect(press, 340, 488, 120, 70, '#3b3347');
  rect(press, 340, 488, 120, 4, '#c98f2c');
  rect(press, 350, 498, 100, 14, '#241f2e');
  for (const cx of [375, 425]) {
    el('circle', { cx, cy: 535, r: 15, fill: '#1b1020' }, press);
    el('circle', { cx, cy: 535, r: 12, fill: '#5a5068', stroke: '#c98f2c', 'stroke-width': 2 }, press);
    rect(press, cx - 2, 523, 4, 24, '#2b2536');
  }
  rect(press, 330, 558, 140, 8, '#1b1020');
  text(svg, 400, 584, 'BASKI MAKİNESİ', { 'text-anchor': 'middle', fill: '#cdbf9f', 'font-size': 9, class: 'wall-text' });
  el('g', { id: 'press-out' }, svg);
  // arched door
  const door = el('g', {}, svg);
  el('path', { d: 'M876 584 V494 Q876 462 908 462 Q940 462 940 494 V584 Z', fill: '#1b1020' }, door);
  el('path', { d: 'M882 584 V496 Q882 468 908 468 Q934 468 934 496 V584 Z', fill: '#5c3a24' }, door);
  for (const y of [500, 540]) rect(door, 882, y, 52, 4, '#2b2536');
  rect(door, 906, 468, 4, 116, '#3b2416');
  el('circle', { cx: 924, cy: 530, r: 3, fill: '#f6d673' }, door);
  // potted plants
  for (const [px, py] of [[40, 470], [640, 160], [930, 330]]) {
    rect(svg, px - 11, py - 1, 22, 20, '#1b1020');
    rect(svg, px - 10, py, 20, 18, '#7c1d2e');
    rect(svg, px - 10, py, 20, 3, '#a83246');
    rect(svg, px - 14, py - 16, 28, 18, '#2f6e34');
    rect(svg, px - 6, py - 26, 12, 12, '#5fae48');
    rect(svg, px - 2, py - 30, 4, 4, '#f6d673');
  }
  // bubbling cauldron (where the water cooler used to be)
  const pot = el('g', { class: 'cauldron' }, svg);
  el('ellipse', { cx: 44, cy: 296, rx: 22, ry: 18, fill: '#1b1020' }, pot);
  el('ellipse', { cx: 44, cy: 294, rx: 19, ry: 15, fill: '#2b2536' }, pot);
  el('ellipse', { cx: 44, cy: 281, rx: 18, ry: 5, fill: '#5fae48' }, pot);
  for (const [bx, d] of [[36, 0], [46, 0.6], [52, 1.2]]) el('rect', { x: bx, y: 272, width: 4, height: 4, fill: '#a5e88a', class: 'bubble-up', style: `animation-delay:${d}s` }, pot);
  rect(pot, 26, 312, 6, 6, '#1b1020');
  rect(pot, 56, 312, 6, 6, '#1b1020');
}

function drawFlow(svg) {
  const g = el('g', { id: 'flow', opacity: 0.3 }, svg);
  const pts = ORDER.map((id) => DESKS[id]);
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    el('line', { x1: a.x, y1: a.y + 48, x2: b.x, y2: b.y + 48, stroke: '#d9a441', 'stroke-width': 2, 'stroke-dasharray': '4 6' }, g);
  }
  const ed = DESKS['yayin-yonetmeni'];
  for (const id of ORDER) {
    const d = DESKS[id];
    el('line', { x1: ed.x, y1: ed.y + 30, x2: d.x, y2: d.y - 60, stroke: '#d9a441', 'stroke-width': 1, 'stroke-dasharray': '2 8' }, g);
  }
}

function drawDesk(svg, id) {
  const d = DESKS[id];
  const { x, y } = d;
  const [who, chair] = CAST[id];
  const g = el('g', { class: 'desk st-uyuyor', id: `desk-${id}`, tabindex: 0, role: 'button', 'aria-label': `${d.label} masası` }, svg);
  // transparent hit area so the whole desk zone is clickable
  rect(g, x - 72, y - 110, 144, 176, 'transparent');
  rect(g, x - 72, y - 110, 144, 176, 'none', { class: 'halo', stroke: '#f6d673', 'stroke-width': 3, 'stroke-dasharray': '6 4' });
  // chair + character (two frames: idle / busy), 2.5 SVG units per sprite pixel
  const seat = el('g', { class: 'char seat' }, g);
  pix(seat, seatImage(who, false, chair), x - 50, y - 108, 100, 165, { class: 'pix f0' });
  pix(seat, seatImage(who, true, chair), x - 50, y - 108, 100, 165, { class: 'pix f1' });
  text(g, x + 22, y - 64, 'z Z', { class: 'zzz' });
  // low desk in front of the chair
  rect(g, x - 59, y - 1, 118, 10, '#1b1020');
  rect(g, x - 58, y, 116, 8, '#8a5a3b');
  rect(g, x - 58, y, 116, 2, '#b07a4e');
  rect(g, x - 59, y + 8, 118, 23, '#1b1020');
  rect(g, x - 58, y + 8, 116, 22, '#5c3a24');
  rect(g, x - 50, y + 13, 100, 12, '#4a2e1c');
  rect(g, x - 4, y + 17, 8, 4, '#c98f2c');
  rect(g, x - 54, y + 30, 6, 11, '#3b2416');
  rect(g, x + 48, y + 30, 6, 11, '#3b2416');
  // open spellbook on a stand (glows while the agent works)
  rect(g, x + 37, y - 6, 4, 6, '#3b2416');
  rect(g, x + 24, y - 25, 32, 20, '#1b1020');
  rect(g, x + 26, y - 23, 13, 16, '#f2e3c0');
  rect(g, x + 41, y - 23, 13, 16, '#f2e3c0');
  rect(g, x + 39, y - 23, 2, 16, '#cbb58e');
  rect(g, x + 26, y - 23, 28, 16, '#ffe08a', { class: 'screen', opacity: 0 });
  for (const ly of [-19, -15, -11]) {
    rect(g, x + 28, y + ly, 8, 2, '#9b8a6a');
    rect(g, x + 43, y + ly, 8, 2, '#9b8a6a');
  }
  // status orb on a little gold stand
  rect(g, x - 37, y - 2, 14, 3, '#c98f2c');
  el('circle', { cx: x - 30, cy: y - 9, r: 7, class: 'lamp', fill: STATUS.uyuyor.color, stroke: '#1b1020', 'stroke-width': 2 }, g);
  rect(g, x - 34, y - 13, 3, 3, '#ffffff', { opacity: 0.7 });
  // candle
  rect(g, x - 53, y - 16, 6, 16, '#f2e3c0', { stroke: '#1b1020', 'stroke-width': 1 });
  rect(g, x - 51, y - 23, 3, 6, '#ffd166', { class: 'flame' });
  // name plate
  const plate = el('g', { class: 'plate' }, g);
  rect(plate, x - 66, y + 44, 132, 18, '#241232', { stroke: '#c98f2c', 'stroke-width': 2 });
  text(plate, x, y + 57, d.label.toUpperCase(), { 'text-anchor': 'middle', fill: '#f6e7c1' });
  // bubble
  const b = el('g', { class: 'bubble', id: `bubble-${id}`, visibility: 'hidden' }, g);
  rect(b, x - 70, y - 136, 140, 24, '#f6e7c1', { stroke: '#1b1020', 'stroke-width': 2 });
  rect(b, x - 6, y - 114, 8, 6, '#f6e7c1');
  text(b, x, y - 120, '', { 'text-anchor': 'middle', fill: '#1b1020' });

  const pick = () => select(id);
  g.addEventListener('click', pick);
  g.addEventListener('keydown', (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), pick()));
}

function buildScene() {
  const svg = $('#office');
  // warm light pools under each desk on the backdrop canvas (SVG units / 3 = canvas pixels)
  createBackdrop($('#hall'), { lights: Object.values(DESKS).map((d) => ({ x: Math.round(d.x / 3), y: Math.round((d.y + 10) / 3) })) });
  drawRoom(svg);
  drawFlow(svg);
  for (const id of Object.keys(DESKS)) drawDesk(svg, id);
  for (const f of FIGURANTS) drawFigurant(svg, f);
  el('g', { id: 'flyers' }, svg);
  tickClock();
  setInterval(tickClock, 30_000);
}

function tickClock() {
  const now = new Date();
  const h = (now.getHours() % 12) + now.getMinutes() / 60;
  const m = now.getMinutes();
  $('#hand-h')?.setAttribute('transform', `rotate(${h * 30} 655 50)`);
  $('#hand-m')?.setAttribute('transform', `rotate(${m * 6} 655 50)`);
}

/* ---------- derive state from events ---------- */
function derive(events, upto = events.length - 1) {
  const st = Object.fromEntries(Object.keys(DESKS).map((k) => [k, 'uyuyor']));
  const notes = {};
  for (let i = 0; i <= upto && i < events.length; i++) {
    const e = events[i];
    const who = e.ajan;
    if (e.not) notes[who] = e.not;
    switch (e.olay) {
      case 'basladi':
        st[who] = 'calisiyor';
        break;
      case 'bitti':
      case 'kabul':
        st[who] = 'bitti';
        break;
      case 'red':
        st[who] = 'red';
        break;
      case 'takildi':
        st[who] = 'takildi';
        break;
      case 'onay-bekliyor':
        st[who] = 'bitti';
        st.zehra = 'bekliyor';
        break;
      case 'teslim':
        if (e.kimden === 'zehra') {
          st.zehra = 'bitti';
          notes.zehra = 'onaylandı';
        }
        // Bekçi sends a rejected draft back: to Yazar (English) or Çevirmen (Turkish).
        if (e.kimden === 'bekci' && st.bekci === 'red' && e.kime in st) st[e.kime] = 'red';
        break;
      case 'yayinlandi':
        st[who] = 'bitti';
        st['yayin-yonetmeni'] = 'bitti';
        // Publishing only happens after Zehra's approval, even if no explicit hand-off was logged.
        if (st.zehra === 'bekliyor') {
          st.zehra = 'bitti';
          notes.zehra = 'onaylandı';
        }
        break;
    }
  }
  return { st, notes };
}

/* ---------- render ---------- */
function paint(upto) {
  const events = app.run?.events ?? [];
  const { st, notes } = derive(events, upto ?? events.length - 1);
  for (const id of Object.keys(DESKS)) {
    const g = $(`#desk-${id}`);
    g.setAttribute('class', `desk st-${st[id]}${app.selected === id ? ' selected' : ''}`);
    const lamp = g.querySelector('.lamp');
    lamp.setAttribute('fill', STATUS[st[id]].color);
    lamp.style.color = STATUS[st[id]].color; // drop-shadow glow uses currentColor
    const bubble = $(`#bubble-${id}`);
    const showNote = st[id] === 'calisiyor' || st[id] === 'red' || st[id] === 'bekliyor' || st[id] === 'takildi';
    const msg = st[id] === 'bekliyor' ? 'onayını bekliyorum!' : st[id] === 'red' && id === 'bekci' ? 'RED!' : notes[id] ?? '';
    bubble.setAttribute('visibility', showNote && msg ? 'visible' : 'hidden');
    bubble.querySelector('text').textContent = msg.length > 24 ? `${msg.slice(0, 23)}…` : msg;
  }
  const published = events.slice(0, (upto ?? events.length - 1) + 1).some((e) => e.olay === 'yayinlandi');
  const out = $('#press-out');
  out.innerHTML = '';
  if (published) {
    rect(out, 470, 520, 46, 34, '#f7f2e6', { stroke: '#1a1814', 'stroke-width': 2 });
    text(out, 493, 536, 'No.', { 'text-anchor': 'middle', 'font-size': 9, class: 'wall-text', fill: '#1a1814' });
    rect(out, 476, 542, 34, 3, '#1a1814');
    rect(out, 476, 548, 26, 2, '#8a8a8a');
  }
  const durum = app.state?.teams.find((t) => t.name === app.team)?.status?.durum ?? '—';
  $('#board-1').textContent = `${app.date ?? '—'} · ${durum.toUpperCase()}`;
  $('#board-2').textContent = `${events.length} olay · ${(app.run?.files ?? []).length} dosya`;
  renderTimeline(upto);
  renderSide(st, notes);
}

const hhmm = (iso) => (iso ? iso.slice(11, 16) : '');
const nameOf = (id) => DESKS[id]?.label ?? id;

function renderTimeline(upto) {
  const ol = $('#timeline');
  ol.innerHTML = '';
  const events = app.run?.events ?? [];
  events.forEach((e, i) => {
    const li = document.createElement('li');
    if (upto != null && i > upto) li.className = 'future';
    if (upto != null && i === upto) li.className = 'current';
    const flow = e.olay === 'teslim' ? `${nameOf(e.kimden)} → ${nameOf(e.kime)}` : nameOf(e.ajan);
    li.innerHTML = `<span class="time"></span><span class="who"></span><span><span class="pill"></span></span><span class="note"></span>`;
    li.querySelector('.time').textContent = hhmm(e.t);
    li.querySelector('.who').textContent = flow;
    const pill = li.querySelector('.pill');
    pill.textContent = EVENT_TR[e.olay] ?? e.olay;
    pill.style.background = EVENT_COLOR[e.olay] ?? 'var(--ink-soft)';
    li.querySelector('.note').textContent = [e.not, e.cikti ? `→ ${e.cikti}` : ''].filter(Boolean).join(' ');
    ol.appendChild(li);
  });
  if (!events.length) ol.innerHTML = '<li><span></span><span class="hint">Bu koşuda henüz olay yok.</span></li>';
  // scroll only inside the timeline box, never the whole page
  const cur = ol.querySelector('.current');
  if (cur) ol.scrollTop = Math.max(0, cur.offsetTop - ol.offsetTop - ol.clientHeight / 2);
}

function fileButton(name) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'filelink';
  b.textContent = name;
  b.addEventListener('click', () => openFile(name));
  return b;
}

function renderSide(st, notes) {
  const side = $('#side');
  side.innerHTML = '';
  const events = app.run?.events ?? [];
  const team = app.state?.teams.find((t) => t.name === app.team);

  if (!app.selected) {
    const first = events[0]?.t;
    const last = events.at(-1)?.t;
    const mins = first && last ? Math.round((new Date(last) - new Date(first)) / 60000) : 0;
    const reds = events.filter((e) => e.olay === 'red').length;
    const kabul = events.filter((e) => e.olay === 'kabul').length;
    side.innerHTML = `<h2>Günün özeti</h2><p class="role">Bir masaya tıkla: o ajanın görevi, son notu ve dersleri.</p>
      <dl>
        <dt>KOŞU</dt><dd>${app.date ?? '—'}</dd>
        <dt>DURUM</dt><dd><span class="pill" id="durum-pill"></span></dd>
        <dt>SÜRE</dt><dd>${mins} dk (${hhmm(first)}–${hhmm(last)})</dd>
        <dt>OLAY</dt><dd>${events.length}</dd>
        <dt>BEKÇİ</dt><dd>${kabul} kabul · ${reds} red</dd>
      </dl>`;
    const durum = team?.status?.durum ?? '—';
    const pill = side.querySelector('#durum-pill');
    pill.textContent = durum;
    pill.style.background =
      durum === 'yayinlandi' ? 'var(--s-bitti)' : durum === 'onay-bekliyor' ? 'var(--s-bekliyor)' : durum === 'takildi' ? 'var(--s-takildi)' : 'var(--s-calisiyor)';
    if (st.zehra === 'bekliyor') {
      const n = document.createElement('div');
      n.className = 'notice';
      n.textContent = 'Taslaklar onayını bekliyor. Okumak için aşağıdaki dosyalara tıkla; onaylamak için Claude\'a "onayla" yaz.';
      side.appendChild(n);
    }
    const h = document.createElement('h3');
    h.textContent = 'KOŞU DOSYALARI';
    side.appendChild(h);
    const ul = document.createElement('ul');
    for (const f of app.run?.files ?? []) {
      const li = document.createElement('li');
      li.appendChild(fileButton(f.name));
      ul.appendChild(li);
    }
    side.appendChild(ul);
    return;
  }

  const id = app.selected;
  const d = DESKS[id];
  const meta = app.state?.agents.find((a) => a.id === id);
  const mine = events.filter((e) => e.ajan === id || e.kimden === id || e.kime === id);
  const outputs = [...new Set(events.filter((e) => e.ajan === id && e.cikti).map((e) => e.cikti))];
  const lessons = (team?.ledger.lessons ?? []).filter((l) => l.agent === id).slice(0, 3);
  const proposals = (team?.ledger.proposals ?? []).filter((l) => l.agent === id);

  side.innerHTML = `<h2></h2><p class="role"></p><dl>
      <dt>DURUM</dt><dd><span class="pill" id="st-pill"></span></dd>
      <dt>MODEL</dt><dd id="m-model"></dd>
      <dt>SON NOT</dt><dd id="m-note"></dd>
      <dt>OLAY</dt><dd>${mine.length}</dd></dl>
      <button type="button" id="back">← Günün özeti</button>`;
  side.querySelector('h2').textContent = d.label;
  side.querySelector('.role').textContent = meta?.description || d.short;
  const pill = side.querySelector('#st-pill');
  pill.textContent = STATUS[st[id]].label;
  pill.style.background = STATUS[st[id]].color;
  side.querySelector('#m-model').textContent = meta?.model || (id === 'zehra' ? 'insan 🙂' : id === 'yayin-yonetmeni' ? 'ana oturum' : '—');
  side.querySelector('#m-note').textContent = notes[id] ?? '—';
  side.querySelector('#back').addEventListener('click', () => select(null));

  if (outputs.length) {
    const h = document.createElement('h3');
    h.textContent = 'ÜRETTİKLERİ';
    side.appendChild(h);
    const ul = document.createElement('ul');
    for (const o of outputs) {
      const li = document.createElement('li');
      li.appendChild(fileButton(o));
      ul.appendChild(li);
    }
    side.appendChild(ul);
  }
  for (const [title, list] of [['DEFTERDEKİ DERSLERİ', lessons], ['KURAL ÖNERİLERİ', proposals]]) {
    if (!list.length) continue;
    const h = document.createElement('h3');
    h.textContent = title;
    side.appendChild(h);
    const ul = document.createElement('ul');
    for (const l of list) {
      const li = document.createElement('li');
      li.textContent = `${l.date}: ${l.text}`;
      ul.appendChild(li);
    }
    side.appendChild(ul);
  }
}

function renderLedger() {
  const box = $('#ledger');
  box.innerHTML = '';
  const team = app.state?.teams.find((t) => t.name === app.team);
  const items = [
    ...(team?.ledger.proposals ?? []).map((l) => ({ ...l, kind: 'kural önerisi' })),
    ...(team?.ledger.lessons ?? []).map((l) => ({ ...l, kind: 'ders' })),
  ];
  if (!items.length) box.innerHTML = '<p class="hint">Defter boş.</p>';
  for (const l of items) {
    const div = document.createElement('div');
    div.className = 'ledger-item';
    div.innerHTML = '<b></b> <span></span>';
    div.querySelector('b').textContent = `${l.date} · ${nameOf(l.agent)} · ${l.kind}`.toUpperCase();
    div.querySelector('span').textContent = l.text;
    box.appendChild(div);
  }
}

/* ---------- interactions ---------- */
function select(id) {
  app.selected = id;
  paint(app.cursor);
}

async function openFile(name) {
  const res = await fetch(`/api/file?team=${app.team}&date=${app.date}&name=${encodeURIComponent(name)}`);
  $('#viewer-title').textContent = `${app.date} / ${name}`;
  $('#viewer-body').textContent = res.ok ? await res.text() : 'Dosya okunamadı.';
  $('#viewer').hidden = false;
  $('#viewer').scrollIntoView({ behavior: 'smooth' });
}
$('#viewer-close').addEventListener('click', () => ($('#viewer').hidden = true));

function fly(fromId, toId, ms) {
  const a = DESKS[fromId];
  const b = DESKS[toId];
  if (!a || !b) return;
  const g = el('g', { class: 'paper-fly' }, $('#flyers'));
  rect(g, -10, -12, 20, 24, '#f2e3c0', { stroke: '#1b1020', 'stroke-width': 2 });
  rect(g, -10, -12, 20, 4, '#cbb58e');
  rect(g, -6, -4, 12, 2, '#9b8a6a');
  rect(g, -6, 0, 9, 2, '#9b8a6a');
  el('circle', { cx: 4, cy: 7, r: 4, fill: '#a83246', stroke: '#1b1020', 'stroke-width': 1 }, g);
  const t0 = performance.now();
  const dur = Math.max(400, ms * 0.9);
  const step = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    const e = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
    const x = a.x + (b.x - a.x) * e;
    const y = a.y - 30 + (b.y - a.y) * e - Math.sin(p * Math.PI) * 60;
    g.setAttribute('transform', `translate(${x} ${y}) rotate(${p * 360})`);
    if (p < 1) requestAnimationFrame(step);
    else g.remove();
  };
  requestAnimationFrame(step);
}

function replay() {
  const events = app.run?.events ?? [];
  if (!events.length) return;
  clearInterval(app.timer);
  app.replaying = true;
  $('#replay').textContent = '■ Durdur';
  const speed = Number($('#speed').value);
  let i = -1;
  app.cursor = -1;
  paint(-1);
  app.timer = setInterval(() => {
    i++;
    if (i >= events.length) return stopReplay();
    app.cursor = i;
    const e = events[i];
    if (e.olay === 'teslim') fly(e.kimden, e.kime, speed);
    paint(i);
  }, speed);
}
function stopReplay() {
  clearInterval(app.timer);
  app.replaying = false;
  app.cursor = null;
  $('#replay').textContent = '▶ Tekrar oynat';
  paint();
}
$('#replay').addEventListener('click', () => (app.replaying ? stopReplay() : replay()));

/* ---------- data ---------- */
async function loadState() {
  const res = await fetch('/api/state');
  app.state = await res.json();
}
async function loadRun() {
  if (!app.date) {
    app.run = { events: [], files: [] };
    return;
  }
  const res = await fetch(`/api/run?team=${app.team}&date=${app.date}`);
  app.run = res.ok ? await res.json() : { events: [], files: [] };
}

function fillSelectors() {
  const teamSel = $('#team');
  teamSel.innerHTML = '';
  for (const t of app.state.teams) teamSel.add(new Option(({ blog: 'Blog · Noonwire', medya: 'Medya · Paylaşım' })[t.name] ?? t.name, t.name));
  teamSel.value = app.team;
  const runSel = $('#run');
  runSel.innerHTML = '';
  const team = app.state.teams.find((t) => t.name === app.team);
  for (const r of team?.runs ?? []) runSel.add(new Option(r, r));
  if (!app.date) app.date = team?.runs[0] ?? null;
  runSel.value = app.date ?? '';
}
$('#team').addEventListener('change', async (e) => {
  app.team = e.target.value;
  app.date = null;
  fillSelectors();
  await loadRun();
  renderLedger();
  paint();
});
$('#run').addEventListener('change', async (e) => {
  app.date = e.target.value;
  stopReplay();
  await loadRun();
  paint();
});

async function poll() {
  try {
    const before = app.run?.events.length ?? 0;
    const prevRuns = app.state?.teams.find((t) => t.name === app.team)?.runs.length ?? 0;
    await loadState();
    const team = app.state.teams.find((t) => t.name === app.team);
    if ((team?.runs.length ?? 0) !== prevRuns) {
      app.date = team.runs[0];
      fillSelectors();
    }
    await loadRun();
    $('#live').classList.remove('off');
    if (app.replaying) return;
    const fresh = app.run.events.slice(before);
    for (const e of fresh) if (e.olay === 'teslim') fly(e.kimden, e.kime, 900);
    renderLedger();
    paint();
  } catch {
    $('#live').classList.add('off');
  }
}

async function main() {
  buildScene();
  await loadState();
  fillSelectors();
  await loadRun();
  renderLedger();
  paint();
  setInterval(poll, 4000);
}
main();
