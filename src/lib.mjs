// Shared layout, icons and product visuals for the Loopform site build.
import { SKUS, FORMATS, scorePack, PICKUPS, HUBS, MATERIALS, PLACED, ledgerTotals, fmtKg, STATUS_LABEL } from './assets/js/model.js';
import { packArt } from './assets/js/art.js';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------------- Icons ---------------- */
const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  minus: '<path d="M5 12h14"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  play: '<path d="M6 4l14 8-14 8z"/>',
  bottle: '<path d="M10 2h4v3l2 3v12a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8l2-3z"/><path d="M8 12h8"/>',
  sachet: '<path d="M5 3h14v18H5z"/><path d="M5 7h14M9 3l-1 2M15 3l1 2"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  chat: '<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.6A8.5 8.5 0 1 1 21 11.5z"/>',
  scale: '<path d="M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0zM8 21h8"/>',
  ledger: '<path d="M4 4h16v16H4z"/><path d="M4 9h16M9 9v11"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 18v-6M9 15l3 3 3-3"/>',
  factory: '<path d="M2 21V10l6 4V10l6 4V4h4l2 17z"/>',
  drop: '<path d="M12 2s7 7.5 7 13a7 7 0 0 1-14 0c0-5.5 7-13 7-13z"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 3.1a4 4 0 0 1 0 7.8M22 21a7 7 0 0 0-4-6.3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  building: '<path d="M4 21V4h11v17M15 9h5v12M8 8h3M8 12h3M8 16h3"/>',
  palette: '<path d="M12 22a10 10 0 1 1 10-10c0 3-2.5 3-4 3h-2a2 2 0 0 0-1 3.7A2 2 0 0 1 12 22z"/><circle cx="7.5" cy="10.5" r="1"/><circle cx="12" cy="7" r="1"/><circle cx="16.5" cy="10.5" r="1"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/>',
  pin: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  recycle: '<path d="M7 19H4.8a1.8 1.8 0 0 1-1.6-2.7L7 9.5M11 19h8.2a1.8 1.8 0 0 0 1.6-2.7l-1.2-2.1M14 16l-3 3 3 3M8.3 13.6 7 9.5l-4.2 1.1M9.3 5.6l1.2-2.1a1.8 1.8 0 0 1 3 0l4 7M17.5 10.5l-1.2-4.1L20.4 5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  cpu: '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 9h6v6H9zM9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>'
};
export const icon = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n] || ''}</svg>`;

/* ---------------- Logo: a closed loop around a pack ---------------- */
export function logoMark(size = 30) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><circle cx="16" cy="16" r="11" fill="none" stroke="#2b50e8" stroke-width="4" stroke-linecap="round" stroke-dasharray="54 69.1" transform="rotate(-90 16 16)"/><path d="M6.4 7.6 2.4 11.4l6.4 1.3z" fill="#2b50e8"/><rect x="12" y="12" width="8" height="8" rx="2" fill="#0f9e98"/></svg>`;
}

/* ---------------- Badges ---------------- */
const B = { now: ['badge-now', 'Available now'], dev: ['badge-dev', 'In development'], roadmap: ['badge-roadmap', 'Roadmap'], proposed: ['badge-proposed', 'Proposed'], sample: ['badge-sample', 'Sample data'], estimate: ['badge-estimate', 'Estimate'] };
export const badge = (k, t) => `<span class="badge ${B[k][0]}">${t || B[k][1]}</span>`;
export const gradeChip = (g, lg) => `<span class="grade g-${g.key}${lg ? ' lg' : ''}" aria-label="Grade ${g.grade}">${g.grade}</span>`;
export const stChip = (s, label) => `<span class="st st-${s}">${label || STATUS_LABEL[s] || 'Unavailable'}</span>`;
export const yes = (t = 'Yes') => `<span class="yes">${icon('check')}${t}</span>`;
export const no = (t = 'No') => `<span class="no">${icon('minus')}${t}</span>`;
export const part = (t) => `<span class="part">${icon('clock')}${t}</span>`;

/* ---------------- Navigation & layout ---------------- */
export const NAV = [['/product/', 'Product'], ['/how-it-works/', 'How it works'], ['/solutions/', 'Solutions'], ['/technology/', 'Technology'], ['/security/', 'Security'], ['/pricing/', 'Pricing'], ['/about/', 'About'], ['/about/#team', 'Team']];

export const initials = (name) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();

/** Founder cards, shown on the home page and the About page. */
export function founderCards(c) {
  return `<div class="team">${c.founders.map((f) => `
    <article class="person">
      ${f.photo ? `<img src="${esc(f.photo)}" alt="${esc(f.name)}" width="84" height="84" loading="lazy">` : `<span class="initials" aria-hidden="true">${esc(initials(f.name))}</span>`}
      <h3>${esc(f.name)}</h3>
      <span class="role">${esc(f.title)}, ${esc(c.name)}</span>
      ${f.bio ? `<p>${esc(f.bio)}</p>` : ''}
      ${f.linkedin ? `<a class="arrow-link" href="${esc(f.linkedin)}" rel="noopener" target="_blank">LinkedIn profile</a>` : ''}
    </article>`).join('')}</div>${c.companyLinkedin ? `<p class="mt-1 mb-0"><a class="arrow-link" href="${esc(c.companyLinkedin)}" rel="noopener" target="_blank">${esc(c.name)} company page on LinkedIn</a></p>` : ''}`;
}

export function header(c, p) {
  return `<header class="site-header" data-header>
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}<span class="wordmark">${esc(c.name.toLowerCase())}</span></a>
    <nav class="nav" aria-label="Main">
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu" aria-label="Open menu">${icon('menu', 'i-open')}${icon('x', 'i-close')}</button>
      <div class="nav-menu" id="nav-menu">
        <ul class="nav-links">${NAV.map(([h, l]) => `<li><a href="${h}"${p.path === h ? ' aria-current="page"' : ''}>${l}</a></li>`).join('')}</ul>
        <div class="nav-actions">
          <a class="nav-demo" href="/demo/"${p.path === '/demo/' ? ' aria-current="page"' : ''}>${icon('play')}Live demo</a>
          <a class="btn btn-primary btn-sm" href="/contact/">Request early access</a>
        </div>
      </div>
    </nav>
  </div>
</header>`;
}

export function footer(c) {
  const legal = c.legalName ? `${esc(c.legalName)}${c.registrationCountry ? `, registered in ${esc(c.registrationCountry)}` : ''}.` : '';
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}<span class="wordmark">${esc(c.name.toLowerCase())}</span></a>
        <p>Recyclable pack design and verified plastic recovery for consumer brands. First market: ${esc(c.firstMarket)}.</p>
        ${c.founders.length ? `<p>Founded in ${c.foundedYear} by ${c.founders.map((f) => `<a href="/about/#team">${esc(f.name)}</a>, ${esc(f.title)}`).join('; ')}.</p>` : ''}
        <p><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
        ${c.address ? `<p>${esc(c.address)}</p>` : ''}
        ${c.companyLinkedin ? `<p><a href="${esc(c.companyLinkedin)}" rel="noopener" target="_blank">${esc(c.name)} company page on LinkedIn</a></p>` : ''}
      </div>
      <div><h2>Product</h2><ul>
        <li><a href="/product/#pack-studio">Pack Studio</a></li><li><a href="/product/#loop-line">Loop Line</a></li><li><a href="/product/#epr-ledger">EPR Ledger</a></li><li><a href="/demo/">Live demo</a></li><li><a href="/pricing/">Pricing</a></li></ul></div>
      <div><h2>Solutions</h2><ul>
        <li><a href="/solutions/#beverage">Beverage &amp; water</a></li><li><a href="/solutions/#fmcg">Food &amp; personal care</a></li><li><a href="/solutions/#pros">PROs</a></li><li><a href="/solutions/#agencies">Design agencies</a></li><li><a href="/solutions/#collectors">Collectors &amp; hubs</a></li></ul></div>
      <div><h2>Company</h2><ul>
        <li><a href="/about/">About</a></li><li><a href="/about/#team">Team</a></li><li><a href="/how-it-works/">How it works</a></li><li><a href="/technology/">Technology</a></li><li><a href="/security/">Security</a></li><li><a href="/contact/">Contact</a></li></ul></div>
    </div>
    <div class="footer-status">
      <p>${esc(c.name)} is in development. Features are labelled <em>in development</em> or <em>roadmap</em> where they are not yet available. Recyclability scores are estimates, not certifications. The demo runs on fictional sample data.</p>
      <p>© ${c.foundedYear} ${esc(c.name)}. ${legal} <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a></p>
    </div>
  </div>
</footer>`;
}

export function layout(c, p) {
  const site = `https://www.${c.domain}`;
  const url = site + p.path;
  const title = p.path === '/' ? p.title : `${p.title} | ${c.name}`;
  const org = {
    '@context': 'https://schema.org', '@type': 'Organization', name: c.name,
    ...(c.legalName ? { legalName: c.legalName } : {}),
    url: site + '/', logo: site + '/assets/img/logo-mark.svg', email: c.email, foundingDate: String(c.foundedYear),
    description: 'Loopform is building recyclable packaging design and WhatsApp-based plastic recovery records for consumer brands, starting in Nigeria.',
    ...(c.founders.length ? { founder: c.founders.map((f) => ({ '@type': 'Person', name: f.name, jobTitle: f.title, ...(f.linkedin ? { sameAs: [f.linkedin] } : {}) })) } : {}),
    ...(c.address ? { address: c.address } : {}),
    ...(c.companyLinkedin ? { sameAs: [c.companyLinkedin] } : {}),
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: c.email }]
  };
  const ld = [org];
  if (p.path === '/') ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: c.name, url: site + '/' });
  if (p.path !== '/' && !p.noindex) ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' }, { '@type': 'ListItem', position: 2, name: p.crumb || p.title, item: url }] });
  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(c.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site}/assets/img/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0f1630">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@500;600;650;700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap">
<link rel="stylesheet" href="/assets/css/site.css">
${p.styles || ''}
<script>document.documentElement.classList.remove('no-js')</script>
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(c, p)}
<main id="main" tabindex="-1">
${p.body}
</main>
${footer(c)}
<script src="/assets/js/site.js" defer></script>
${p.scripts || ''}
</body>
</html>
`;
}

export function ctaBand(title = 'Pilot Loopform with your brand', text = 'We are looking for a Lagos brand or PRO and one aggregator hub to pilot Loopform. Tell us about your packaging and where it ends up.') {
  return `<section class="section-tight"><div class="container">
  <div class="cta reveal">
    <div><h2>${title}</h2><p>${text}</p></div>
    <div class="btn-row"><a class="btn btn-white" href="/contact/">Request early access ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/demo/">Explore the live demo</a></div>
  </div>
</div></section>`;
}

/* ---------------- Visuals (computed from the demo model) ---------------- */
export { packArt };

function meter(score, key) {
  return `<div class="meter" aria-hidden="true"><i class="m-${key}" style="width:${score}%"></i></div><div class="meter-ticks" aria-hidden="true"><span style="left:70%">C 70</span><span style="left:80%">B 80</span><span style="left:95%">A 95</span></div>`;
}

export function packMock(id = 'DEMO-SKU-01', cfg = null, title = null) {
  const sku = SKUS.find((s) => s.id === id);
  const conf = cfg || sku.start;
  const r = scorePack(sku, conf);
  const f = FORMATS[sku.format];
  return `<div class="mock" role="img" aria-label="Sample Pack Studio estimate for ${sku.id}: about ${r.score}% recyclable, grade ${r.grade}, ${r.plasticGrams} grams of plastic per unit.">
    <div class="mock-bar"><span class="mock-title">${title || `Pack Studio · ${sku.id}`}</span><span class="tag">Demo data</span></div>
    <div class="mock-body">
      <div class="pack-row">
        <div class="pack-art">${packArt(sku, conf)}</div>
        <div>
          <b>${sku.name}</b>
          <div class="ratio">${gradeChip(r, true)}<div><div class="big-num">~${r.score}%</div><div class="small muted">recyclability estimate</div></div></div>
          ${meter(r.score, r.key)}
        </div>
      </div>
      <dl class="kv mt-1">
        <dt>${f.controls.material.label}</dt><dd>${f.controls.material.options[conf.material].label}</dd>
        <dt>Plastic per unit</dt><dd>${r.plasticGrams} g</dd>
        <dt>Recycled content</dt><dd>${r.recycled}%</dd>
      </dl>
    </div>
  </div>`;
}

const scalePhoto = `<svg viewBox="0 0 170 104" class="scale-photo" aria-hidden="true"><rect width="170" height="104" fill="#d9d2c4"/><rect x="30" y="80" width="110" height="14" rx="3" fill="#6b7285"/><rect x="70" y="86" width="30" height="6" rx="1" fill="#b9f0d0"/>${Array.from({ length: 16 }, (_, i) => `<rect x="${38 + (i % 8) * 12}" y="${i < 8 ? 52 : 30}" width="10" height="26" rx="4" fill="${['#cfe8f3', '#b6d9f2', '#9fd3a6'][i % 3]}" stroke="#4a5a70" stroke-width=".8"/>`).join('')}</svg>`;

export function chatPickupMock() {
  return `<div class="mock" role="img" aria-label="Concept: a collector logs a 42.5 kilogram PET pickup over a WhatsApp chat, sample data.">
    <div class="chat-head"><span class="av">${logoMark(18)}</span><span>Loopform<small>Loop Line · concept</small></span><span class="tag">Sample data</span></div>
    <div class="chat">
      <div class="bubble">What did you collect?</div>
      <div class="quick"><span>PET bottles</span><span>HDPE</span><span>Sachets</span><span>Mixed</span></div>
      <div class="bubble me">PET bottles<span class="meta">10:02</span></div>
      <div class="bubble">Send a photo of the load on the scale.</div>
      <div class="bubble me" style="padding:5px">${scalePhoto}<span class="meta">10:03</span></div>
      <div class="bubble">Weight in kg?</div>
      <div class="bubble me">42.5<span class="meta">10:03</span></div>
      <div class="bubble ok">Photo matches PET bottles (high confidence). Waiting for Northfield Yard to confirm receipt.</div>
    </div>
  </div>`;
}

export function ledgerMock() {
  const list = PICKUPS.filter((p) => p.month === '2026-11');
  const t = ledgerTotals(list);
  const pet = t.by.pet;
  const rate = Math.round((pet / PLACED.kg.pet) * 1000) / 10;
  const rows = list.slice(0, 5).map((p) => `<tr><td class="mono">${p.id}</td><td>${MATERIALS[p.material].label}</td><td class="num">${fmtKg(p.kg)}</td><td>${p.kg === null ? stChip('na', 'No weight') : stChip(p.status)}</td></tr>`).join('');
  return `<div class="mock" role="img" aria-label="Sample EPR Ledger for November 2026: ${fmtKg(pet)} of PET recovered and confirmed against ${PLACED.kg.pet} kilograms placed on the market.">
    <div class="mock-bar"><span class="mock-title">EPR Ledger · ${PLACED.brand} · Nov 2026</span><span class="tag">Demo data</span></div>
    <div class="mock-body">
      <div class="ratio"><div><div class="big-num">${fmtKg(pet)}</div><div class="small muted">PET recovered and confirmed</div></div><div class="small muted" style="margin-left:auto;text-align:right">of ${PLACED.kg.pet.toLocaleString('en-NG')} kg placed<br>on the market · <b style="color:var(--ink)">${rate}%</b></div></div>
      <div class="meter" aria-hidden="true" style="margin-bottom:12px"><i class="m-a" style="width:${Math.max(2, rate)}%"></i></div>
      <table class="ltable"><thead><tr><th>Record</th><th>Material</th><th class="num">Weight</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table>
    </div>
  </div>`;
}

export function reviewMock() {
  const p = PICKUPS.find((x) => x.id === 'DEMO-P119');
  return `<div class="mock" role="img" aria-label="Concept: a pickup flagged for review because the photo looks like mixed plastic rather than sachets.">
    <div class="mock-bar"><span class="mock-title">Review queue · ${p.id}</span><span class="tag">Sample data</span></div>
    <div class="mock-body">
      <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center"><b>${MATERIALS[p.material].label} · ${fmtKg(p.kg)} · ${HUBS[p.hub].name}</b>${stChip('flagged')}</div>
      <p class="small muted" style="margin:8px 0 12px">${p.note}</p>
      <dl class="kv"><dt>Collector</dt><dd>${p.collector}</dd><dt>AI photo check</dt><dd>Low confidence</dd><dt>Counts in ledger</dt><dd>Only after a person confirms</dd></dl>
      <div class="btn-row mt-1"><span class="btn btn-sm btn-ink" aria-hidden="true">Confirm</span><span class="btn btn-sm btn-line" aria-hidden="true">Reject</span></div>
    </div>
  </div>`;
}

export function exportMock() {
  return `<div class="mock" role="img" aria-label="Concept: an EPR evidence export listing confirmed pickups with photos and confirmations.">
    <div class="mock-bar"><span class="mock-title">Export · EPR evidence · Q4 2026</span><span class="tag">Sample data</span></div>
    <div class="mock-body">
      <dl class="kv"><dt>Format</dt><dd>PDF summary + CSV records</dd><dt>Records included</dt><dd>Confirmed only</dd><dt>Each record has</dt><dd>Photo, weight, hub confirmation</dd><dt>AI involvement</dt><dd>Shown per record</dd></dl>
      <div class="chips mt-1"><span class="chip">${icon('file')} evidence-q4-2026.pdf</span><span class="chip">${icon('file')} pickups-q4-2026.csv</span></div>
    </div>
  </div>`;
}

export { SKUS, scorePack, PICKUPS, PLACED };
