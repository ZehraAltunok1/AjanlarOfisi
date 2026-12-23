// Kariyer Paneli: view of the job-search department's run files (../IsArama).
// Its only write is Zehra's own "başvurdum" list (IsArama/basvurular.json, ADR-018).
// Nothing here sends mail or fills forms. Sending happens only when Zehra names a draft in chat (ANAYASA Madde 10.1).

const $ = (s) => document.querySelector(s);
const esc = (v) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const safeUrl = (u) => (/^https?:\/\//i.test(u ?? '') ? u : null);
const DAY = 86400000;

const app = { base: null, run: null, date: null, filter: 'hepsi', source: 'hepsi', bfilter: 'hepsi', open: new Set(), sig: '' };

async function getJson(url) {
  const r = await fetch(url, { cache: 'no-store' });
  if (!r.ok) return null;
  return r.json();
}

async function saveBasvuru(body) {
  const r = await fetch('/api/kariyer/basvuru', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!r.ok) {
    toast('Kaydedilemedi.');
    return false;
  }
  app.base.basvurular = (await r.json()).basvurular;
  app.sig = '';
  render();
  return true;
}

const BDURUM = {
  yapilacak: 'Senden işlem bekliyor',
  basvurdum: 'Başvurdum',
  degerlendirmede: 'Değerlendirmede',
  mulakat: 'Mülakat',
  teklif: 'Teklif',
  olumsuz: 'Olumsuz',
};
const BDURUM_RANK = Object.fromEntries(Object.keys(BDURUM).map((k, i) => [k, i]));

function today() {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

// "5 gün kaldı" style countdown for YYYY-MM-DD deadlines.
function deadline(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s ?? '')) return { text: s || 'tarih yok', cls: 'none', days: Infinity };
  const [y, m, d] = s.split('-').map(Number);
  const days = Math.round((new Date(y, m - 1, d) - today()) / DAY);
  const pretty = new Date(y, m - 1, d).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' });
  if (days < 0) return { text: `${pretty} · geçti`, cls: 'past', days };
  if (days === 0) return { text: `${pretty} · bugün`, cls: 'soon', days };
  return { text: `${pretty} · ${days} gün`, cls: days <= 3 ? 'soon' : days <= 7 ? 'near' : 'far', days };
}

const words = (t) => (t ?? '').trim().split(/\s+/).filter(Boolean).length;

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ---------- setup checklist ---------- */
function renderSetup(b) {
  const items = [
    { ok: b.madde10, text: 'ANAYASA Madde 10 yürürlükte', hint: '' },
    { ok: b.klasor, text: 'Özel klasör: Masaüstü\\IsArama', hint: 'Klasör bulunamadı.' },
    { ok: b.profil.dolu, text: 'Profil dolduruldu', hint: 'IsArama\\profil\\profil.md: hedef roller, şehirler, diller.' },
    { ok: b.profil.imza, text: 'İmza yazıldı', hint: 'IsArama\\profil\\imza.md: mailin sonuna eklenecek satırlar.' },
    {
      ok: b.profil.cv.length > 0,
      text: b.profil.cv.length ? `CV eklendi (${b.profil.cv.join(', ')})` : 'CV eklendi',
      hint: 'CV dosyanı (PDF) IsArama\\profil klasörüne koy.',
    },
  ];
  const done = items.every((i) => i.ok);
  $('#kurulum').hidden = done;
  $('#kurulum-list').innerHTML = items
    .map(
      (i) => `<li class="${i.ok ? 'ok' : 'todo'}"><span class="mark" aria-hidden="true">${i.ok ? '✓' : ''}</span>
        <span><strong>${esc(i.text)}</strong>${!i.ok && i.hint ? `<small>${esc(i.hint)}</small>` : ''}</span>
        <span class="sr-only">${i.ok ? 'tamam' : 'bekliyor'}</span></li>`,
    )
    .join('');
}

/* ---------- stats ---------- */
const DURUM = {
  kurulum: 'kurulum',
  calisiyor: 'çalışıyor',
  'onay-bekliyor': 'onay bekliyor',
  tamam: 'tamam',
  takildi: 'takıldı',
};
function renderStats(b, r) {
  const sent = new Set(b.gonderilenler.map((g) => `${g.D}/${g.taslak}`));
  const pending = r ? r.taslaklar.filter((t) => r.bekci.kararlar[t.id]?.karar === 'kabul' && !sent.has(`${r.date}/${t.id}`)).length : 0;
  const durum = b.durum?.durum ?? 'kurulum';
  const cells = [
    ['Durum', `<span class="pill st-${esc(durum)}">${esc(DURUM[durum] ?? durum)}</span>`],
    ['İlan', r ? r.ilanlar.length : '—'],
    ['Etkinlik', r ? r.etkinlikler.length : '—'],
    ['Başvur önerisi', r ? r.eslesme.filter((e) => e.oneri === 'başvur').length : '—'],
    ['Onay bekleyen', pending],
    ['Gönderilen (toplam)', b.gonderilenler.length],
  ];
  $('#stats').innerHTML = cells
    .map(([k, v]) => `<div class="stat"><span class="k">${esc(k)}</span><span class="v">${typeof v === 'number' ? v : v}</span></div>`)
    .join('');
}

/* ---------- drafts ---------- */
function renderDrafts(b, r) {
  const box = $('#taslaklar');
  if (!r) {
    box.innerHTML = `<p class="empty">Henüz koşu yok. Profil ve CV hazır olunca Claude'a <code>iş arama koşusunu başlat</code> yazman yeter.</p>`;
    return;
  }
  if (!r.taslaklar.length) {
    box.innerHTML = `<p class="empty">Bu koşuda mail taslağı yok.</p>`;
    return;
  }
  const byId = Object.fromEntries([...r.ilanlar, ...r.etkinlikler].map((x) => [x.id, x]));
  const sent = new Map(b.gonderilenler.map((g) => [`${g.D}/${g.taslak}`, g]));
  box.innerHTML = r.taslaklar
    .map((t) => {
      const ilan = byId[t.ilan] ?? {};
      const v = r.bekci.kararlar[t.id];
      const s = sent.get(`${r.date}/${t.id}`);
      const dl = deadline(ilan['son-tarih']);
      const form = (t.yol ?? '').startsWith('form');
      // For form drafts the 180-word limit applies to the cover text only (before the field list).
      const n = words(form ? (t.govde ?? '').split(/^\[Form alanlar/m)[0].replace(/^\[[^\]]*\]\s*$/m, '') : t.govde);
      const status = s
        ? `<span class="pill st-tamam">${s.yol === 'gmail-taslak' ? 'Gmail taslağı oluşturuldu' : 'gönderildi'}</span>`
        : v?.karar === 'kabul'
          ? '<span class="pill st-kabul">Bekçi: kabul</span>'
          : v?.karar === 'red'
            ? '<span class="pill st-red">Bekçi: düzeltme</span>'
            : '<span class="pill st-bekliyor">Bekçi bekleniyor</span>';
      const cmd = `gönder: ${r.date} / ${t.id}`;
      let action;
      if (s) action = `<p class="note">Gönderildi: ${esc(new Date(s.t).toLocaleString('tr-TR'))} · ${esc(s.kime)}</p>`;
      else if (v?.karar !== 'kabul') action = `<p class="note warn">${esc(v?.gerekce || 'Bekçi bu taslağı henüz kabul etmedi; gönderilemez.')}</p>`;
      else if (form) action = `<p class="note">Bu başvuru form ile yapılıyor. Metni kopyala, formu <strong>sen</strong> gönder.</p>`;
      else
        action = `<div class="send"><span>Göndermek için Claude'a yaz:</span><code>${esc(cmd)}</code>
          <button type="button" class="btn small" data-copy="${esc(cmd)}">Komutu kopyala</button></div>`;
      const link = safeUrl(ilan.link);
      const open = app.open.has(t.id) ? ' open' : '';
      return `<article class="draft${s ? ' is-sent' : ''}">
        <header>
          <div>
            <h3>${esc(t.konu || t.id)}</h3>
            <p class="meta">${esc(ilan.kurum ?? '')}${ilan.baslik ? ` · ${esc(ilan.baslik)}` : ''}</p>
          </div>
          ${status}
        </header>
        <dl class="fields">
          <div><dt>Kime</dt><dd>${esc(t.kime || '—')}</dd></div>
          <div><dt>Ek</dt><dd>${esc(t.ek || '—')}</dd></div>
          <div><dt>Son tarih</dt><dd><span class="dl ${dl.cls}">${esc(dl.text)}</span></dd></div>
          <div><dt>${form ? 'Ön yazı' : 'Uzunluk'}</dt><dd class="${n > 180 ? 'over' : ''}">${n} kelime</dd></div>
        </dl>
        <details data-id="${esc(t.id)}"${open}>
          <summary>${form ? 'Form metnini' : 'Mail metnini'} göster</summary>
          <pre class="body">${esc(t.govde ?? '')}</pre>
          <div class="row">
            <button type="button" class="btn small ghost" data-copytext="${esc(t.id)}">Metni kopyala</button>
            ${link ? `<a class="btn small ghost" href="${esc(link)}" target="_blank" rel="noopener noreferrer">İlanı aç ↗</a>` : ''}
          </div>
        </details>
        ${action}
      </article>`;
    })
    .join('');
}

/* ---------- deadline calendar and sent log ---------- */
function renderTimeline(b) {
  const el = $('#takvim');
  if (!b.takvim.length) {
    el.innerHTML = '<li class="empty">Yaklaşan son tarih yok.</li>';
    return;
  }
  const applied = new Set(b.gonderilenler.map((g) => g.taslak));
  el.innerHTML = b.takvim
    .map((x) => {
      const done = applied.has(x.id);
      const dl = done ? { text: 'gönderildi', cls: 'done' } : deadline(x['son-tarih']);
      const link = safeUrl(x.link);
      const title = esc(x.baslik || x.id);
      return `<li class="${dl.cls}${done ? ' is-done' : ''}">
        <span class="dl ${dl.cls}">${esc(dl.text)}</span>
        <span class="what">${link ? `<a href="${esc(link)}" target="_blank" rel="noopener noreferrer">${title}</a>` : title}
          <small>${esc(x.kurum ?? '')} · ${x.tur === 'etkinlik' ? 'etkinlik' : 'ilan'}</small></span>
      </li>`;
    })
    .join('');
}

function renderSent(b) {
  const el = $('#gonderilenler');
  if (!b.gonderilenler.length) {
    el.innerHTML = '<li class="empty">Henüz gönderilen mail yok.</li>';
    return;
  }
  el.innerHTML = b.gonderilenler
    .slice(0, 12)
    .map(
      (g) => `<li><span class="when">${esc(new Date(g.t).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' }))}</span>
        <span class="what">${esc(g.konu)}<small>${esc(g.kime)} · ${g.yol === 'gmail-taslak' ? 'Gmail taslağı' : 'gönderildi'}</small></span></li>`,
    )
    .join('');
}

/* ---------- applications ---------- */
function renderApplied(b) {
  const all = Object.entries(b.basvurular ?? {}).map(([id, x]) => ({ id, ...x }));
  const counts = {};
  for (const x of all) counts[x.durum] = (counts[x.durum] ?? 0) + 1;
  if (app.bfilter !== 'hepsi' && !counts[app.bfilter]) app.bfilter = 'hepsi';
  $('#bfilters').innerHTML = [['hepsi', 'Hepsi', all.length], ...Object.entries(BDURUM).filter(([k]) => counts[k]).map(([k, v]) => [k, v, counts[k]])]
    .map(([k, v, n]) => `<button type="button" data-b="${k}" aria-pressed="${app.bfilter === k}">${esc(v)} <span class="n">${n}</span></button>`)
    .join('');
  const rows = all
    .filter((x) => app.bfilter === 'hepsi' || x.durum === app.bfilter)
    .sort((a, b) => (BDURUM_RANK[a.durum] ?? 9) - (BDURUM_RANK[b.durum] ?? 9) || (b.tarih ?? '').localeCompare(a.tarih ?? ''));
  const tb = $('#basvurular');
  if (!rows.length) {
    tb.innerHTML = '<tr><td colspan="5" class="empty">Henüz işaretli başvuru yok.</td></tr>';
    return;
  }
  tb.innerHTML = rows
    .map((x) => {
      const link = safeUrl(x.link);
      const title = esc(x.baslik || x.id);
      const pretty = /^\d{4}-\d{2}-\d{2}$/.test(x.tarih ?? '')
        ? new Date(x.tarih + 'T12:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })
        : '—';
      const opts = Object.entries(BDURUM)
        .map(([k, v]) => `<option value="${k}"${k === x.durum ? ' selected' : ''}>${esc(v)}</option>`)
        .join('');
      return `<tr class="d-${esc(x.durum)}">
        <td class="nowrap">${pretty}</td>
        <td class="t"><strong>${esc(x.kurum)}</strong> · ${link ? `<a href="${esc(link)}" target="_blank" rel="noopener noreferrer">${title}</a>` : title}
          ${x.not ? `<small>${esc(x.not)}</small>` : ''}</td>
        <td>${esc(x.kaynak || '—')}</td>
        <td><select class="durum" data-id="${esc(x.id)}" aria-label="${esc(x.kurum)} durumu">${opts}</select></td>
        <td><button type="button" class="icon-btn" data-del="${esc(x.id)}" title="Listeden çıkar" aria-label="${esc(x.kurum)} başvurusunu listeden çıkar">×</button></td>
      </tr>`;
    })
    .join('');
}

/* ---------- listings table ---------- */
// Where a record came from: the "kaynak" field, else guessed from the link's host.
const HOSTS = [
  [/youthall\./i, 'Youthall'],
  [/coderspace\./i, 'Coderspace'],
  [/linkedin\./i, 'LinkedIn'],
  [/kariyer\.net/i, 'Kariyer.net'],
  [/indeed\./i, 'Indeed'],
];
function source(x) {
  if (x.kaynak) return x.kaynak;
  for (const [re, name] of HOSTS) if (re.test(x.link ?? '')) return name;
  return 'Şirket / diğer';
}
function renderSources(rows) {
  const box = $('#sources');
  const counts = new Map();
  for (const x of rows) counts.set(source(x), (counts.get(source(x)) ?? 0) + 1);
  if (app.source !== 'hepsi' && !counts.has(app.source)) app.source = 'hepsi';
  const items = [['hepsi', rows.length], ...[...counts].sort((a, b) => b[1] - a[1])];
  box.innerHTML = items
    .map(([k, n]) => `<button type="button" data-s="${esc(k)}" aria-pressed="${app.source === k}">${k === 'hepsi' ? 'Tüm kaynaklar' : esc(k)} <span class="n">${n}</span></button>`)
    .join('');
}
const ONERI_RANK = { başvur: 0, izle: 1, geç: 2 };
function renderListings(r) {
  const tb = $('#ilanlar');
  if (!r) {
    tb.innerHTML = '<tr><td colspan="7" class="empty">Koşu yok.</td></tr>';
    $('#sources').innerHTML = '';
    return;
  }
  const match = Object.fromEntries(r.eslesme.map((e) => [e.id, e]));
  const all = [...r.ilanlar.map((x) => ({ ...x, tur: 'ilan' })), ...r.etkinlikler.map((x) => ({ ...x, tur: 'etkinlik' }))];
  renderSources(all);
  const rows = all
    .map((x) => ({ ...x, m: match[x.id] ?? {} }))
    .filter((x) => app.filter === 'hepsi' || x.m.oneri === app.filter)
    .filter((x) => app.source === 'hepsi' || source(x) === app.source)
    .sort(
      (a, b) =>
        (ONERI_RANK[a.m.oneri] ?? 3) - (ONERI_RANK[b.m.oneri] ?? 3) ||
        Number(b.m.puan ?? 0) - Number(a.m.puan ?? 0) ||
        deadline(a['son-tarih']).days - deadline(b['son-tarih']).days,
    );
  if (!rows.length) {
    tb.innerHTML = '<tr><td colspan="7" class="empty">Bu süzgeçte kayıt yok.</td></tr>';
    return;
  }
  tb.innerHTML = rows
    .map((x) => {
      const p = Math.max(0, Math.min(5, Number(x.m.puan) || 0));
      const dl = deadline(x['son-tarih']);
      const link = safeUrl(x.link);
      const title = esc(x.baslik || x.id);
      const warn = x.not ? `<small class="warn">${esc(x.not)}</small>` : '';
      const extra = x.tur === 'etkinlik' && x['etkinlik-tarihi'] ? `<small>Etkinlik: ${esc(x['etkinlik-tarihi'])}</small>` : '';
      const ap = app.base.basvurular?.[x.id];
      return `<tr${ap ? ' class="is-applied"' : ''}>
        <td class="tick"><label><input type="checkbox" data-tick="${esc(x.id)}"${ap ? ' checked' : ''} />
          <span class="sr-only">${title} için başvurdum</span></label>${ap && ap.durum !== 'basvurdum' ? `<small>${esc(BDURUM[ap.durum] ?? '')}</small>` : ''}</td>
        <td><span class="score" aria-label="${p} / 5"><span class="meter"><span style="width:${p * 20}%"></span></span>${p}/5</span></td>
        <td class="t">${link ? `<a href="${esc(link)}" target="_blank" rel="noopener noreferrer">${title}</a>` : title}
          <small>${esc(x.kurum ?? '')} · ${x.tur} · <span class="src">${esc(source(x))}</span></small>${extra}${x.m.gerekce ? `<small class="why">${esc(x.m.gerekce)}</small>` : ''}${warn}</td>
        <td>${esc(x.yer ?? '')}<small>${esc(x.dil ?? '')}</small></td>
        <td><span class="dl ${dl.cls}">${esc(dl.text)}</span></td>
        <td>${esc(x.yol ?? '')}</td>
        <td>${x.m.oneri ? `<span class="chip o-${esc(x.m.oneri)}">${esc(x.m.oneri)}</span>` : '—'}</td>
      </tr>`;
    })
    .join('');
}

/* ---------- load and wire ---------- */
function render() {
  const b = app.base;
  const r = app.run;
  $('#ornek').hidden = !b.ornek;
  renderSetup(b);
  renderStats(b, r);
  renderDrafts(b, r);
  renderTimeline(b);
  renderSent(b);
  renderApplied(b);
  renderListings(r);
  $('#rapor').textContent = r?.rapor?.trim() || 'Rapor yok.';
}

async function load(initial = false) {
  const base = await getJson('/api/kariyer');
  if (!base) return;
  const sel = $('#run');
  if (initial || sel.options.length !== base.runs.length) {
    const keep = app.date;
    sel.innerHTML = base.runs.length ? base.runs.map((d) => `<option>${d}</option>`).join('') : '<option value="">koşu yok</option>';
    app.date = keep && base.runs.includes(keep) ? keep : (base.runs[0] ?? null);
    if (app.date) sel.value = app.date;
  }
  const run = app.date ? await getJson(`/api/kariyer/run?date=${app.date}`) : null;
  const sig = JSON.stringify([base, run, app.filter, app.source]);
  if (sig === app.sig) return;
  app.sig = sig;
  app.base = base;
  app.run = run;
  render();
}

$('#run').addEventListener('change', (e) => {
  app.date = e.target.value || null;
  app.open.clear();
  load();
});

$('#ilanlar').addEventListener('change', async (e) => {
  const box = e.target.closest('input[data-tick]');
  if (!box) return;
  const id = box.dataset.tick;
  const r = app.run;
  const x = [...(r?.ilanlar ?? []), ...(r?.etkinlikler ?? [])].find((y) => y.id === id);
  box.disabled = true;
  const ok = box.checked
    ? await saveBasvuru({ id, baslik: x?.baslik, kurum: x?.kurum, kaynak: x ? source(x) : '', link: x?.link, durum: 'basvurdum' })
    : await saveBasvuru({ id, sil: true });
  if (ok) toast(box.checked ? 'Başvurdum olarak işaretlendi.' : 'İşaret kaldırıldı.');
  else box.checked = !box.checked;
  box.disabled = false;
});

$('#basvurular').addEventListener('change', async (e) => {
  const sel = e.target.closest('select.durum');
  if (!sel) return;
  if (await saveBasvuru({ id: sel.dataset.id, durum: sel.value })) toast('Durum güncellendi.');
});

$('#basvurular').addEventListener('click', async (e) => {
  const btn = e.target.closest('button[data-del]');
  if (!btn) return;
  const x = app.base.basvurular?.[btn.dataset.del];
  if (!confirm(`${x?.kurum ?? ''} · ${x?.baslik ?? ''} listeden çıkarılsın mı?`)) return;
  if (await saveBasvuru({ id: btn.dataset.del, sil: true })) toast('Listeden çıkarıldı.');
});

$('#bfilters').addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-b]');
  if (!btn) return;
  app.bfilter = btn.dataset.b;
  renderApplied(app.base);
});

const TR = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', İ: 'i' };
$('#bekle').addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = e.target;
  const kurum = f.kurum.value.trim();
  const baslik = f.baslik.value.trim();
  const slug = (kurum + ' ' + baslik).toLowerCase().replace(/[çğıöşüİ]/g, (c) => TR[c] ?? c).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50);
  const id = `el-${slug || 'basvuru'}-${Date.now().toString(36)}`;
  if (await saveBasvuru({ id, kurum, baslik, tarih: f.tarih.value, kaynak: 'Elle', durum: 'basvurdum' })) {
    f.reset();
    toast('Başvuru eklendi.');
  }
});

$('#sources').addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-s]');
  if (!btn) return;
  app.source = btn.dataset.s;
  load();
});

$('#filters').addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-f]');
  if (!btn) return;
  app.filter = btn.dataset.f;
  for (const b of document.querySelectorAll('#filters button')) b.setAttribute('aria-pressed', String(b === btn));
  load();
});

document.addEventListener('toggle', (e) => {
  const d = e.target;
  if (d.matches?.('details[data-id]')) d.open ? app.open.add(d.dataset.id) : app.open.delete(d.dataset.id);
}, true);

document.addEventListener('click', async (e) => {
  const c = e.target.closest('[data-copy], [data-copytext]');
  if (!c) return;
  const text = c.dataset.copy ?? app.run?.taslaklar.find((t) => t.id === c.dataset.copytext)?.govde ?? '';
  try {
    await navigator.clipboard.writeText(text);
    toast(c.dataset.copy ? 'Komut kopyalandı. Claude\'a sohbette yapıştır.' : 'Metin kopyalandı.');
  } catch {
    toast('Kopyalanamadı; metni elle seç.');
  }
});

load(true);
setInterval(load, 5000);
