#!/usr/bin/env node
// AjanlarOfisi — local-only office screen (ADR-004). No dependencies.
// Run: node ofis/server.mjs  → http://127.0.0.1:4400
// Reads the agents' own files (event logs, status, ledger) and serves them read-only.
// One exception (ADR-018): Zehra's own "başvurdum" ticks in the Kariyer Paneli are saved to IsArama/basvurular.json.
// That write sends nothing anywhere and is never an approval to send mail (ANAYASA 10.1).

import { createServer } from 'node:http';
import { readFile, readdir, rename, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');
const PUBLIC = join(HERE, 'public');
// The job-search team keeps its data outside this public repo (ANAYASA Madde 10.4):
// <Desktop>/IsArama next to AjanlarOfisi. Only read here, never served outside this machine.
// `--ornek` swaps in the fictional sample data in ofis/ornek-isarama (for demos and checks) on port 4401.
const ORNEK = process.argv.includes('--ornek');
const IS_ARAMA = ORNEK ? join(HERE, 'ornek-isarama') : resolve(ROOT, '..', 'IsArama');
const PRIVATE_TEAMS = { 'is-arama': IS_ARAMA };
const teamDir = (name) => PRIVATE_TEAMS[name] ?? join(ROOT, 'takimlar', name);
const PORT = Number(process.env.OFIS_PORT ?? (ORNEK ? 4401 : 4400));
const HOST = '127.0.0.1'; // never expose outside this machine

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
};

const SAFE_NAME = /^[a-z0-9-]+$/;
const SAFE_DATE = /^\d{4}-\d{2}-\d{2}$/;
const SAFE_FILE = /^0[1-9]-[a-z0-9-]+(\.tr)?\.md$/; // e.g. 03-ozet.md, 03-ozet.tr.md (Turkish translation)

const readText = async (p) => (existsSync(p) ? readFile(p, 'utf8') : '');
const readJson = async (p, fallback) => {
  try {
    return JSON.parse(await readFile(p, 'utf8'));
  } catch {
    return fallback;
  }
};

function frontmatter(md) {
  const m = md.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const out = {};
  if (!m) return out;
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z_]+):\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2].trim();
  }
  return out;
}

async function agents() {
  const dir = join(ROOT, '.claude', 'agents');
  if (!existsSync(dir)) return [];
  const files = (await readdir(dir)).filter((f) => f.endsWith('.md'));
  return Promise.all(
    files.map(async (f) => {
      const fm = frontmatter(await readFile(join(dir, f), 'utf8'));
      return { id: fm.name ?? f.replace(/\.md$/, ''), description: fm.description ?? '', model: fm.model ?? '' };
    }),
  );
}

function parseLedger(md) {
  const lessons = [];
  const proposals = [];
  let section = '';
  for (const line of md.split(/\r?\n/)) {
    if (line.startsWith('## ')) section = line.slice(3).trim().toLowerCase();
    const m = line.match(/^- (\d{4}-\d{2}-\d{2}) · ([a-z-]+) · (.+)$/);
    if (!m) continue;
    const item = { date: m[1], agent: m[2], text: m[3] };
    (section.startsWith('kural') ? proposals : lessons).push(item);
  }
  return { lessons, proposals };
}

async function teams() {
  const dir = join(ROOT, 'takimlar');
  const names = (await readdir(dir)).filter((n) => SAFE_NAME.test(n));
  return Promise.all(
    names.map(async (name) => {
      const tdir = teamDir(name);
      const kosu = join(tdir, 'kosu');
      const runs = existsSync(kosu) ? (await readdir(kosu)).filter((d) => SAFE_DATE.test(d)).sort().reverse() : [];
      return {
        name,
        status: await readJson(join(tdir, 'durum.json'), {}),
        runs,
        ledger: parseLedger(await readText(join(tdir, 'defter.md'))),
      };
    }),
  );
}

async function run(team, date) {
  const rdir = join(teamDir(team), 'kosu', date);
  if (!existsSync(rdir)) return null;
  const raw = await readText(join(rdir, 'olaylar.jsonl'));
  const events = raw
    .split(/\r?\n/)
    .filter(Boolean)
    .map((l) => {
      try {
        return JSON.parse(l);
      } catch {
        return null;
      }
    })
    .filter(Boolean);
  const files = [];
  for (const f of (await readdir(rdir)).sort()) {
    if (!SAFE_FILE.test(f)) continue;
    const s = await stat(join(rdir, f));
    files.push({ name: f, bytes: s.size });
  }
  return { team, date, events, files };
}

/* ---------- Kariyer Paneli: structured reads of the job-search run files ---------- */
// Record format: takimlar/is-arama/kurallar.md → "Kayıt biçimi".
const fold = (k) => k.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').replace(/\s+/g, '-');

function records(md) {
  const out = [];
  const parts = md.split(/^### +/m).slice(1);
  for (const part of parts) {
    const lines = part.split(/\r?\n/);
    const id = lines[0].trim().split(/\s/)[0];
    if (!SAFE_NAME.test(id)) continue;
    const rec = { id };
    const body = part.match(/```text\r?\n([\s\S]*?)\r?\n```/);
    if (body) rec.govde = body[1];
    for (const line of lines.slice(1)) {
      if (line.startsWith('```')) break;
      const kv = line.match(/^- ([^:]{1,30}):\s*(.*)$/);
      if (kv) rec[fold(kv[1])] = kv[2].trim();
    }
    out.push(rec);
  }
  return out;
}

function bekciVerdicts(md) {
  const rounds = md.split(/^## Round /m).slice(1);
  if (!rounds.length) return { tur: 0, kararlar: {} };
  const last = rounds[rounds.length - 1];
  const kararlar = {};
  for (const line of last.split(/\r?\n/)) {
    const m = line.match(/^- ([a-z0-9-]+):\s*(kabul|red)\b\s*(?:[—–-]\s*)?(.*)$/i);
    if (m) kararlar[m[1]] = { karar: m[2].toLowerCase(), gerekce: m[3].trim() };
  }
  return { tur: rounds.length, kararlar };
}

const readJsonl = async (p) =>
  (await readText(p))
    .split(/\r?\n/)
    .filter(Boolean)
    .map((l) => {
      try {
        return JSON.parse(l);
      } catch {
        return null;
      }
    })
    .filter(Boolean);

// A profile counts as filled once any bullet under a heading (other than "Not") has text.
function profileFilled(md) {
  let section = '';
  for (const line of md.split(/\r?\n/)) {
    if (line.startsWith('## ')) section = line.slice(3).trim().toLowerCase();
    if (section && section !== 'not' && /^- \S/.test(line)) return true;
  }
  return false;
}

async function kariyerRun(date) {
  const rdir = join(IS_ARAMA, 'kosu', date);
  if (!existsSync(rdir)) return null;
  const rd = (n) => readText(join(rdir, n));
  return {
    date,
    ilanlar: records(await rd('01-ilanlar.md')),
    etkinlikler: records(await rd('02-etkinlikler.md')),
    eslesme: records(await rd('03-eslesme.md')),
    taslaklar: records(await rd('04-taslaklar.md')),
    bekci: bekciVerdicts(await rd('05-bekci.md')),
    rapor: await rd('06-rapor.md'),
    events: await readJsonl(join(rdir, 'olaylar.jsonl')),
  };
}

async function kariyer() {
  const ok = existsSync(IS_ARAMA);
  const kosu = join(IS_ARAMA, 'kosu');
  const runs = ok && existsSync(kosu) ? (await readdir(kosu)).filter((d) => SAFE_DATE.test(d)).sort().reverse() : [];
  const pdir = join(IS_ARAMA, 'profil');
  const cv = existsSync(pdir) ? (await readdir(pdir)).filter((f) => /\.(pdf|docx?)$/i.test(f)) : [];
  const imza = await readText(join(pdir, 'imza.md'));
  const gonderilenler = await readJsonl(join(IS_ARAMA, 'gonderilenler.jsonl'));
  // Deadline calendar across every run: newest record per id wins.
  const seen = new Map();
  for (const d of runs) {
    for (const [file, tur] of [['01-ilanlar.md', 'ilan'], ['02-etkinlikler.md', 'etkinlik']]) {
      for (const rec of records(await readText(join(kosu, d, file)))) if (!seen.has(rec.id)) seen.set(rec.id, { ...rec, tur, kosu: d });
    }
  }
  const today = new Date().toISOString().slice(0, 10);
  const takvim = [...seen.values()]
    .filter((r) => SAFE_DATE.test(r['son-tarih'] ?? '') && r['son-tarih'] >= today)
    .sort((a, b) => a['son-tarih'].localeCompare(b['son-tarih']))
    .slice(0, 40);
  return {
    ornek: ORNEK,
    klasor: ok,
    madde10: /^## Madde 10\b/m.test(await readText(join(ROOT, 'ANAYASA.md'))),
    profil: { dolu: profileFilled(await readText(join(pdir, 'profil.md'))), imza: /^(?!#|\().*\S/m.test(imza.replace(/^#.*$/gm, '')), cv },
    durum: await readJson(join(IS_ARAMA, 'durum.json'), {}),
    runs,
    gonderilenler: gonderilenler.reverse(),
    basvurular: await basvurular(),
    takvim,
  };
}

/* ---------- Zehra's application ticks (the panel's only write) ---------- */
const BASVURU_FILE = join(IS_ARAMA, 'basvurular.json');
const BASVURU_DURUM = ['basvurdum', 'degerlendirmede', 'mulakat', 'olumsuz', 'teklif', 'yapilacak'];
const SAFE_ID = /^[a-z0-9][a-z0-9-]{0,79}$/;
const clip = (v, n) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n) : '');
let basvuruLock = Promise.resolve();

async function basvurular() {
  const data = await readJson(BASVURU_FILE, {});
  return data && typeof data === 'object' && !Array.isArray(data) ? data : {};
}

function readBody(req, limit = 4096) {
  return new Promise((ok, fail) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > limit) {
        fail(new Error('too large'));
        req.destroy();
      } else chunks.push(c);
    });
    req.on('end', () => ok(Buffer.concat(chunks).toString('utf8')));
    req.on('error', fail);
  });
}

// Only the panel itself, on this machine, may write: same-origin JSON (other sites can't send it without CORS).
function localWriteAllowed(req) {
  const hosts = [`${HOST}:${PORT}`, `localhost:${PORT}`];
  const origin = req.headers.origin;
  return (
    hosts.includes(req.headers.host ?? '') &&
    (!origin || hosts.some((h) => origin === `http://${h}`)) &&
    (req.headers['content-type'] ?? '').startsWith('application/json')
  );
}

async function saveBasvuru(input) {
  const id = String(input?.id ?? '');
  if (!SAFE_ID.test(id)) throw Object.assign(new Error('bad id'), { code: 400 });
  const run = async () => {
    const all = await basvurular();
    if (input.sil === true) delete all[id];
    else {
      const durum = BASVURU_DURUM.includes(input.durum) ? input.durum : 'basvurdum';
      const prev = all[id] ?? {};
      all[id] = {
        baslik: clip(input.baslik, 200) || prev.baslik || id,
        kurum: clip(input.kurum, 120) || prev.kurum || '',
        kaynak: clip(input.kaynak, 40) || prev.kaynak || '',
        link: /^https?:\/\//.test(input.link ?? '') ? clip(input.link, 500) : prev.link || '',
        tarih: SAFE_DATE.test(input.tarih ?? '') ? input.tarih : prev.tarih || new Date().toISOString().slice(0, 10),
        durum,
        not: input.not !== undefined ? clip(input.not, 300) : prev.not || '',
        guncellendi: new Date().toISOString(),
      };
    }
    const tmp = BASVURU_FILE + '.tmp';
    await writeFile(tmp, JSON.stringify(all, null, 2) + '\n', 'utf8');
    await rename(tmp, BASVURU_FILE);
    return all;
  };
  basvuruLock = basvuruLock.then(run, run);
  return basvuruLock;
}

function send(res, code, body, type = 'application/json; charset=utf-8') {
  res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? '/', `http://${HOST}`);
    if (url.pathname === '/api/kariyer/basvuru' && req.method === 'POST') {
      if (!existsSync(IS_ARAMA)) return send(res, 404, { error: 'no IsArama folder' });
      if (!localWriteAllowed(req)) return send(res, 403, { error: 'local panel only' });
      let input;
      try {
        input = JSON.parse(await readBody(req));
      } catch {
        return send(res, 400, { error: 'bad json' });
      }
      try {
        return send(res, 200, { basvurular: await saveBasvuru(input) });
      } catch (err) {
        return send(res, err.code ?? 500, { error: String(err.message) });
      }
    }
    if (req.method !== 'GET') return send(res, 405, { error: 'read-only' });

    if (url.pathname === '/api/state') {
      return send(res, 200, { now: new Date().toISOString(), agents: await agents(), teams: await teams() });
    }
    if (url.pathname === '/api/run') {
      const team = url.searchParams.get('team') ?? '';
      const date = url.searchParams.get('date') ?? '';
      if (!SAFE_NAME.test(team) || !SAFE_DATE.test(date)) return send(res, 400, { error: 'bad params' });
      const data = await run(team, date);
      return data ? send(res, 200, data) : send(res, 404, { error: 'no run' });
    }
    if (url.pathname === '/api/kariyer') return send(res, 200, await kariyer());
    if (url.pathname === '/api/kariyer/run') {
      const date = url.searchParams.get('date') ?? '';
      if (!SAFE_DATE.test(date)) return send(res, 400, { error: 'bad params' });
      const data = await kariyerRun(date);
      return data ? send(res, 200, data) : send(res, 404, { error: 'no run' });
    }
    if (url.pathname === '/api/file') {
      const team = url.searchParams.get('team') ?? '';
      const date = url.searchParams.get('date') ?? '';
      const name = url.searchParams.get('name') ?? '';
      if (!SAFE_NAME.test(team) || !SAFE_DATE.test(date) || !SAFE_FILE.test(name)) return send(res, 400, { error: 'bad params' });
      const p = join(teamDir(team), 'kosu', date, name);
      return existsSync(p) ? send(res, 200, await readFile(p, 'utf8'), 'text/plain; charset=utf-8') : send(res, 404, 'not found', 'text/plain');
    }

    const rel = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
    const p = resolve(PUBLIC, rel);
    if (!p.startsWith(PUBLIC) || !existsSync(p)) return send(res, 404, 'not found', 'text/plain');
    return send(res, 200, await readFile(p), TYPES[extname(p)] ?? 'application/octet-stream');
  } catch (err) {
    return send(res, 500, { error: String(err?.message ?? err) });
  }
});

server.listen(PORT, HOST, () =>
  console.log(`AjanlarOfisi ofis ekranı → http://${HOST}:${PORT}  ·  Kariyer Paneli → /kariyer.html${ORNEK ? '  (ÖRNEK VERİ)' : ''}`),
);
