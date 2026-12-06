// Loopform interactive demo. SAMPLE DATA ONLY: runs entirely in the browser.
import { SKUS, FORMATS, MAX_RECYCLED, scorePack, suggestions, MATERIALS, HUBS, MONTHS, PLACED, PICKUPS, STATUS_LABEL, counts, ledgerTotals, fmtKg } from './model.js';
import { packArt } from './art.js';

const KEY = 'loopform-demo-v1';
const app = document.getElementById('demo-app');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fresh = () => ({ sku: SKUS[0].id, cfgs: {}, status: {}, added: [], nextId: 121 });
let state = load();
const ui = { material: '', month: '' };
let chat = null; // in-memory Loop Line conversation

function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.cfgs) return { ...fresh(), ...s }; } catch (e) { /* storage unavailable */ }
  return fresh();
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }
const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const wait = (ms) => new Promise((r) => setTimeout(r, reduced ? 0 : ms));
const gchip = (g, lg) => `<span class="grade g-${g.key}${lg ? ' lg' : ''}">${g.grade}</span>`;
const st = (p) => (p.kg === null || p.kg === undefined) && p.status !== 'rejected' ? `<span class="st st-na">No weight</span> <span class="st st-${p.status}">${STATUS_LABEL[p.status]}</span>` : `<span class="st st-${p.status}">${STATUS_LABEL[p.status]}</span>`;
function toast(msg) {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2600);
}
const pickups = () => PICKUPS.map((p) => ({ ...p, status: state.status[p.id] || p.status })).concat(state.added.map((p) => ({ ...p, status: state.status[p.id] || p.status })));
const cfgFor = (sku) => ({ ...sku.start, ...(state.cfgs[sku.id] || {}) });

/* ---------------- Shell ---------------- */
function shell(route, inner) {
  const tab = (h, l, k) => `<a href="${h}"${route === k ? ' aria-current="page"' : ''}>${l}</a>`;
  return `<div class="app-top"><span class="tag">Demo · Sample data</span><nav class="app-tabs" aria-label="Demo modules">${tab('#/studio', 'Pack Studio', 'studio')}${tab('#/loop', 'Loop Line', 'loop')}${tab('#/ledger', 'EPR Ledger', 'ledger')}</nav><button class="app-reset" type="button" data-reset>Reset demo data</button></div><div class="app-body">${inner}</div>`;
}

/* ---------------- Pack Studio ---------------- */
function studioView() {
  const sku = SKUS.find((s) => s.id === state.sku) || SKUS[0];
  const cfg = cfgFor(sku);
  const f = FORMATS[sku.format];
  const sel = (key) => `<div class="ctrl"><label for="c-${key}">${f.controls[key].label}</label><select id="c-${key}" data-ctl="${key}">${Object.entries(f.controls[key].options).map(([k, o]) => `<option value="${k}"${cfg[key] === k ? ' selected' : ''}>${esc(o.label)}</option>`).join('')}</select></div>`;
  return `<div class="app-h"><h2 tabindex="-1" data-focus>Pack Studio</h2><span class="small muted">Change the pack and watch the estimate recalculate</span></div>
    <div class="sku-pick" role="group" aria-label="Sample products">${SKUS.map((s) => `<button type="button" data-sku="${s.id}" aria-pressed="${s.id === sku.id}"><span>${s.id}</span>${esc(s.name)}</button>`).join('')}</div>
    <div class="cols">
      <div>
        <div class="panel">
          <h3>Pack specification <span class="badge badge-sample">Sample product</span></h3>
          <p class="small muted" style="margin-top:-6px">${esc(sku.brand)} · ${f.label}</p>
          ${['material', 'colour', 'label', 'cap'].map(sel).join('')}
          <div class="ctrl"><label for="c-rc">Recycled content <output id="rc-out">${Math.min(cfg.recycled, MAX_RECYCLED[sku.format])}%</output></label><input type="range" id="c-rc" min="0" max="${MAX_RECYCLED[sku.format]}" step="5" value="${Math.min(cfg.recycled, MAX_RECYCLED[sku.format])}"></div>
          <button type="button" class="app-reset" style="margin-left:0" data-reset-sku>Restore this product's starting design</button>
        </div>
      </div>
      <div>
        <div class="panel" id="result"></div>
        <div class="panel"><h3>What would raise the grade</h3><ul class="sugg" id="sugg"></ul><p class="small muted" style="margin:10px 0 0">Suggestions come from the demo rules, not a live AI model.</p></div>
      </div>
    </div>`;
}

function renderStudio() {
  const sku = SKUS.find((s) => s.id === state.sku) || SKUS[0];
  const cfg = cfgFor(sku);
  const r = scorePack(sku, cfg);
  const yn = (v, a = 'Allowed', b = 'Not allowed') => (v === null ? '<span class="na-t">Not applicable</span>' : v ? `<span class="ok-t">${a}</span>` : `<span class="no-t">${b}</span>`);
  document.getElementById('result').innerHTML = `<h3>Recyclability estimate <span class="badge badge-estimate">Estimate · not certified</span></h3>
    <div class="result-top"><div class="pack-art">${packArt(sku, cfg)}</div>
      <div><div class="ratio">${gchip(r, true)}<div><div class="big-num">~${r.score}%</div><div class="small muted">estimated recyclability</div></div></div>
      <div class="meter" aria-hidden="true"><i class="m-${r.key}" style="width:${r.score}%"></i></div><div class="meter-ticks" aria-hidden="true"><span style="left:70%">C 70</span><span style="left:80%">B 80</span><span style="left:95%">A 95</span></div></div></div>
    <dl class="kv mt-1"><dt>Plastic per unit</dt><dd>${r.plasticGrams} g</dd><dt>Virgin plastic per unit</dt><dd>${r.virginGrams} g</dd><dt>Recycled content</dt><dd>${r.recycled}%</dd>${r.nonPlasticGrams ? `<dt>Non-plastic parts</dt><dd>${r.nonPlasticGrams} g</dd>` : ''}<dt>Plastic per 100,000 units</dt><dd>${Math.round(r.plasticGrams * 100).toLocaleString('en-NG')} kg</dd></dl>
    <div class="checks">
      <div><span>EU PPWR, by 2030 (grade C or better)</span>${yn(r.eu2030)}</div>
      <div><span>EU PPWR, from 2038 (grade B or better)</span>${yn(r.eu2038)}</div>
      <div><span>Nigeria rPET minimum, 2028 (25%)</span>${yn(r.ng2028, 'Met', 'Not met')}</div>
      <div><span>Nigeria rPET minimum, 2030 (50%)</span>${yn(r.ng2030, 'Met', 'Not met')}</div>
    </div>
    ${r.notes.length ? `<ul class="why">${r.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : '<p class="small muted" style="margin:12px 0 0">No design issues found by the demo rules.</p>'}`;
  const s = suggestions(sku, cfg, 4);
  document.getElementById('sugg').innerHTML = s.length ? s.map((x) => `<li><span>${esc(x.label)}</span><span class="small">~${x.from}% → <b>~${x.to}%</b></span><button type="button" data-apply="${x.key}:${x.val}">Apply</button></li>`).join('') : '<li><span>This design already scores the maximum under the demo rules.</span></li>';
}

function bindStudio() {
  const sku = SKUS.find((s) => s.id === state.sku) || SKUS[0];
  const set = (patch) => { state.cfgs[sku.id] = { ...cfgFor(sku), ...patch }; save(); renderStudio(); };
  app.querySelectorAll('[data-ctl]').forEach((el) => el.addEventListener('change', () => set({ [el.dataset.ctl]: el.value })));
  const rc = app.querySelector('#c-rc');
  rc.addEventListener('input', () => { app.querySelector('#rc-out').textContent = rc.value + '%'; set({ recycled: Number(rc.value) }); });
  app.querySelector('[data-reset-sku]').addEventListener('click', () => { delete state.cfgs[sku.id]; save(); render(); toast(`${sku.id} restored to its starting design.`); });
  app.querySelector('#sugg').addEventListener('click', (e) => {
    const b = e.target.closest('[data-apply]'); if (!b) return;
    const [k, v] = b.dataset.apply.split(':');
    set({ [k]: v }); const el = app.querySelector(`[data-ctl="${k}"]`); if (el) el.value = v;
    toast('Change applied.');
  });
  renderStudio();
}

/* ---------------- Loop Line ---------------- */
const PHOTOS = { pet: 'PET bottles on the scale', sachet: 'Sachets on the scale', mixed: 'Mixed plastic on the scale', hdpe: 'HDPE containers on the scale' };
function newChat() { chat = { step: 0, material: null, photo: null, kg: undefined, hub: null, record: null, log: [{ me: false, html: 'Hi DEMO-C08. What did you collect?' }] }; }

function loopView() {
  if (!chat) newChat();
  return `<div class="app-h"><h2 tabindex="-1" data-focus>Loop Line</h2><span class="small muted">A collector logs a pickup; the hub confirms it</span></div>
    <div class="cols">
      <div class="mock"><div class="chat-head"><span class="av">LF</span><span>Loopform<small>Collector DEMO-C08 · simulated chat</small></span><span class="tag">Sample data</span></div><div class="chat chat-live" id="chat"></div></div>
      <div><div class="panel" id="hub"></div></div>
    </div>`;
}

function renderChat() {
  const box = document.getElementById('chat');
  let html = chat.log.map((m) => `<div class="bubble${m.me ? ' me' : ''}${m.cls ? ' ' + m.cls : ''}">${m.html}</div>`).join('');
  if (chat.step === 0) html += `<div class="quick">${Object.entries(MATERIALS).map(([k, m]) => `<button type="button" data-mat="${k}">${m.label}</button>`).join('')}</div>`;
  if (chat.step === 1) html += `<div class="quick">${Object.entries(PHOTOS).map(([k, l]) => `<button type="button" data-photo="${k}">Photo: ${l}</button>`).join('')}</div>`;
  if (chat.step === 2) html += `<form class="wt" data-weight><label class="sr-only" for="kg">Weight in kg</label><input id="kg" type="number" min="0.1" max="500" step="0.1" placeholder="kg"><button class="act" type="submit">Send</button></form><div class="quick" style="align-self:flex-end"><button type="button" data-skip>No weight (scale unavailable)</button></div>`;
  if (chat.step === 3) html += `<div class="quick">${Object.entries(HUBS).map(([k, h]) => `<button type="button" data-hub="${k}">${h.name}</button>`).join('')}</div>`;
  if (chat.step === 5) html += `<div class="quick"><button type="button" data-again>Log another pickup</button></div>`;
  box.innerHTML = html;
  box.scrollTop = box.scrollHeight;
  const kg = box.querySelector('#kg'); if (kg) kg.focus({ preventScroll: true });
}

function renderHub() {
  const hub = document.getElementById('hub');
  const rec = chat.record && pickups().find((p) => p.id === chat.record);
  if (!rec) { hub.innerHTML = `<h3>Hub view <span class="badge badge-sample">Sample hub</span></h3><p class="hub-empty">When the collector finishes logging, the receiving hub sees the drop-off here and confirms or rejects it. Only confirmed records with a weight count in the brand's ledger.</p>`; return; }
  const can = typeof rec.kg === 'number';
  hub.innerHTML = `<h3>${esc(HUBS[rec.hub].name)} <span class="badge badge-sample">Sample hub</span></h3>
    <dl class="kv"><dt>Record</dt><dd>${rec.id}</dd><dt>Material</dt><dd>${MATERIALS[rec.material].label}</dd><dt>Weight</dt><dd>${fmtKg(rec.kg)}</dd><dt>AI photo check</dt><dd>${rec.ai === 'high' ? 'Matches (high confidence)' : 'Mismatch (low confidence)'}</dd><dt>Status</dt><dd>${st(rec)}</dd></dl>
    ${rec.note ? `<p class="small muted" style="margin:10px 0 0">${esc(rec.note)}</p>` : ''}
    ${rec.status === 'pending' || rec.status === 'flagged' ? `<div class="btn-row mt-1"><button class="act" type="button" data-hubconfirm${can ? '' : ' disabled'}>Confirm receipt</button><button class="act rej" type="button" data-hubreject>Reject</button></div>${can ? '' : '<p class="small muted" style="margin:8px 0 0">A record without a weight can\'t be confirmed into the ledger.</p>'}` : ''}
    <p class="mt-1"><a class="text-link" href="#/ledger">See it in the ledger</a></p>`;
}

async function say(html, cls) { await wait(450); chat.log.push({ me: false, html, cls }); renderChat(); }
function me(html) { chat.log.push({ me: true, html }); }

function bindLoop() {
  renderChat(); renderHub();
  app.querySelector('#chat').addEventListener('click', async (e) => {
    const t = e.target.closest('button'); if (!t || t.type === 'submit') return;
    if (t.dataset.mat) { chat.material = t.dataset.mat; me(MATERIALS[chat.material].label); chat.step = -1; renderChat(); await say('Send a photo of the load on the scale.'); chat.step = 1; renderChat(); }
    else if (t.dataset.photo) { chat.photo = t.dataset.photo; me(`[photo: ${PHOTOS[chat.photo].toLowerCase()}]`); chat.step = -1; renderChat(); await say('Weight in kg?'); chat.step = 2; renderChat(); }
    else if ('skip' in t.dataset) { chat.kg = null; me('No weight, the scale is unavailable'); chat.step = -1; renderChat(); await say('No weight recorded. I won\'t estimate one from the photo. The record will show the weight as <b>unavailable</b> and won\'t count. Where was it dropped off?', 'flag'); chat.step = 3; renderChat(); }
    else if (t.dataset.hub) { chat.hub = t.dataset.hub; me(HUBS[chat.hub].name); chat.step = -1; renderChat(); await finish(); }
    else if ('again' in t.dataset) { newChat(); renderChat(); renderHub(); }
  });
  app.querySelector('#chat').addEventListener('submit', async (e) => {
    if (!e.target.matches('[data-weight]')) return;
    e.preventDefault();
    const v = parseFloat(e.target.querySelector('#kg').value);
    if (!(v > 0 && v <= 500)) { toast('Enter a weight between 0.1 and 500 kg, or choose "No weight".'); return; }
    chat.kg = Math.round(v * 10) / 10; me(`${chat.kg}`); chat.step = -1; renderChat();
    await say('Where was it dropped off? Share a location pin or pick the hub.'); chat.step = 3; renderChat();
  });
  app.querySelector('#hub').addEventListener('click', async (e) => {
    const id = chat.record; if (!id) return;
    if (e.target.closest('[data-hubconfirm]')) { decide(id, 'confirmed'); await say(receipt(id), 'ok'); renderHub(); }
    if (e.target.closest('[data-hubreject]')) { decide(id, 'rejected'); await say(`<b>${id}</b> was rejected by ${HUBS[chat.hub].name}. It won't count. Contact the hub if this is a mistake.`, 'flag'); renderHub(); }
  });
}

function receipt(id) {
  const p = pickups().find((x) => x.id === id);
  const total = pickups().filter((x) => x.collector === 'DEMO-C08' && x.month === '2026-11' && counts(x)).reduce((a, x) => a + x.kg, 0);
  return `Receipt <b>${id}</b>\n${MATERIALS[p.material].label} · ${fmtKg(p.kg)} confirmed by ${HUBS[p.hub].name}\nYour total this month: ${fmtKg(total)}`;
}

async function finish() {
  const match = chat.photo === chat.material;
  const id = `DEMO-P${state.nextId++}`;
  const rec = { id, month: '2026-11', day: 30, collector: 'DEMO-C08', hub: chat.hub, material: chat.material, kg: chat.kg, ai: match ? 'high' : 'low', status: match ? 'pending' : 'flagged', note: chat.kg === null ? 'No weight given. Shown as unavailable and not counted.' : match ? '' : `Photo looks like ${PHOTOS[chat.photo].replace(' on the scale', '').toLowerCase()}, not ${MATERIALS[chat.material].label.toLowerCase()}. Sent for review.` };
  state.added.push(rec); chat.record = id; save();
  await say(match ? `Photo matches ${MATERIALS[chat.material].label} (high confidence).` : `The photo doesn't look like ${MATERIALS[chat.material].label}. Sent to a person for review.`, match ? 'ok' : 'flag');
  await say(`Saved as <b>${id}</b>. Waiting for ${HUBS[chat.hub].name} to confirm receipt.`);
  chat.step = 5; renderChat(); renderHub();
}

function decide(id, status) { state.status[id] = status; save(); }

/* ---------------- EPR Ledger ---------------- */
function ledgerView() {
  const all = pickups();
  const rows = all.filter((p) => (!ui.material || p.material === ui.material) && (!ui.month || p.month === ui.month)).sort((a, b) => (a.month + String(a.day).padStart(2, '0')).localeCompare(b.month + String(b.day).padStart(2, '0')));
  const t = ledgerTotals(rows);
  const months = ui.month ? 1 : Object.keys(MONTHS).length;
  const mats = ui.material ? [ui.material] : Object.keys(MATERIALS);
  const placed = mats.reduce((a, m) => a + PLACED.kg[m], 0) * months;
  const rate = placed ? Math.round((t.total / placed) * 1000) / 10 : null;
  const review = rows.filter((p) => p.status === 'pending' || p.status === 'flagged').length;
  const opt = (obj, cur, key) => Object.entries(obj).map(([k, v]) => `<option value="${k}"${cur === k ? ' selected' : ''}>${typeof v === 'string' ? v : v[key]}</option>`).join('');
  return `<div class="app-h"><h2 tabindex="-1" data-focus>EPR Ledger · ${esc(PLACED.brand)}</h2><span class="small muted">Only confirmed records with a weight count</span></div>
    <div class="filters">
      <label>Material<select data-f="material"><option value="">All materials</option>${opt(MATERIALS, ui.material, 'label')}</select></label>
      <label>Month<select data-f="month"><option value="">Oct–Nov 2026</option>${opt(MONTHS, ui.month)}</select></label>
      <button class="btn btn-line btn-sm" type="button" data-csv>Export CSV</button>
    </div>
    <div class="kpis">
      <div><b>${fmtKg(t.total)}</b><span>Recovered and confirmed</span></div>
      <div><b>${placed.toLocaleString('en-NG')} kg</b><span>Placed on market (sample)</span></div>
      <div><b>${rate === null ? '-' : rate + '%'}</b><span>Recovered vs placed</span></div>
      <div><b>${review}</b><span>Awaiting hub or review</span></div>
    </div>
    <div class="bymat">${Object.keys(MATERIALS).map((m) => `<div><b>${fmtKg(t.by[m])}</b>${MATERIALS[m].label}</div>`).join('')}</div>
    <div class="table-wrap"><table class="ledger">
      <caption class="sr-only">Sample pickups in the ledger</caption>
      <thead><tr><th>Record</th><th>Date</th><th>Collector</th><th>Hub</th><th>Material</th><th class="num">Weight</th><th>AI check</th><th>Status</th><th><span class="sr-only">Actions</span></th></tr></thead>
      <tbody>${rows.map((p) => `<tr><td class="mono">${p.id}</td><td class="mono">${p.month.slice(5)}/${String(p.day).padStart(2, '0')}</td><td class="mono">${p.collector}</td><td>${esc(HUBS[p.hub].name)}</td><td>${MATERIALS[p.material].label}</td><td class="num">${fmtKg(p.kg)}</td><td>${p.ai === 'high' ? 'Match' : 'Low confidence'}</td><td>${st(p)}</td><td>${p.status === 'pending' || p.status === 'flagged' ? `<div class="acts"><button class="act" type="button" data-ok="${p.id}"${typeof p.kg === 'number' ? '' : ' disabled title="No weight: cannot be counted"'}>Confirm</button><button class="act rej" type="button" data-no="${p.id}">Reject</button></div>` : ''}</td></tr>${p.note ? `<tr class="note-row"><td colspan="9">${esc(p.note)}</td></tr>` : ''}`).join('') || '<tr><td colspan="9" class="muted">No records match these filters.</td></tr>'}</tbody>
    </table></div>
    <p class="small muted mt-1">In the product, confirmation happens at the receiving hub; here you can act as the hub. Placed-on-market figures are fictional.</p>`;
}

function csv() {
  const rows = pickups().filter((p) => (!ui.material || p.material === ui.material) && (!ui.month || p.month === ui.month));
  const head = ['record_id', 'date', 'collector_id', 'hub', 'material', 'weight_kg', 'ai_photo_check', 'status', 'counts_in_ledger', 'note'];
  const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = [head.join(',')].concat(rows.map((p) => [p.id, `${p.month}-${String(p.day).padStart(2, '0')}`, p.collector, HUBS[p.hub].name, MATERIALS[p.material].label, p.kg ?? '', p.ai, STATUS_LABEL[p.status], counts(p) ? 'yes' : 'no', p.note || ''].map(q).join(',')));
  const blob = new Blob(['# Loopform demo export - SAMPLE DATA ONLY, fictional records\n' + lines.join('\n') + '\n'], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = 'loopform-demo-ledger-sample.csv';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  toast(`Exported ${rows.length} sample records.`);
}

/* ---------------- Router ---------------- */
let first = true;
function route() { const h = location.hash.replace(/^#\/?/, ''); return ['loop', 'ledger'].includes(h) ? h : 'studio'; }
function render() {
  const r = route();
  app.innerHTML = shell(r, r === 'loop' ? loopView() : r === 'ledger' ? ledgerView() : studioView());
  if (r === 'studio') bindStudio();
  if (r === 'loop') bindLoop();
  if (!first || location.hash) { const f = app.querySelector('[data-focus]'); if (f) f.focus({ preventScroll: true }); if (first) app.scrollIntoView({ block: 'start' }); }
  first = false;
}

app.addEventListener('click', (e) => {
  const s = e.target.closest('[data-sku]'); if (s) { state.sku = s.dataset.sku; save(); render(); return; }
  const ok = e.target.closest('[data-ok]'); if (ok) { decide(ok.dataset.ok, 'confirmed'); render(); toast(`${ok.dataset.ok} confirmed and counted.`); return; }
  const no = e.target.closest('[data-no]'); if (no) { decide(no.dataset.no, 'rejected'); render(); toast(`${no.dataset.no} rejected. It won't count.`); return; }
  if (e.target.closest('[data-csv]')) { csv(); return; }
  if (e.target.closest('[data-reset]')) {
    if (!window.confirm('Reset the demo? This clears your pack changes, logged pickups and confirmations in this browser.')) return;
    state = fresh(); chat = null; Object.assign(ui, { material: '', month: '' }); save(); render(); toast('Demo data reset.');
  }
});
app.addEventListener('change', (e) => { const f = e.target.dataset.f; if (f) { ui[f] = e.target.value; render(); } });
window.addEventListener('hashchange', render);
render();
