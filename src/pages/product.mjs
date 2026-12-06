import { icon, badge, ctaBand, logoMark, packMock, chatPickupMock, reviewMock, ledgerMock, exportMock, gradeChip, SKUS, scorePack } from '../lib.mjs';
import { suggestions } from '../assets/js/model.js';

const feature = ({ id, status, extra = '', step, title, does, users, benefit, visual }) => `
<article class="feature" id="${id}">
  <div class="f-copy">
    <div class="f-meta">${badge(status)}${extra}<span class="f-step">${step}</span></div>
    <h3>${title}</h3>
    ${does}
    <p class="small muted"><b>Used by:</b> ${users}</p>
    <div class="benefit"><b>What it changes:</b> ${benefit}</div>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

function suggestMock() {
  const sku = SKUS[0];
  const r = scorePack(sku, sku.start);
  const s = suggestions(sku, sku.start, 4);
  return `<div class="mock" role="img" aria-label="Sample Pack Studio suggestions for ${sku.id}: changes that would raise the recyclability estimate.">
    <div class="mock-bar"><span class="mock-title">What would raise the grade · ${sku.id}</span><span class="tag">Demo data</span></div>
    <div class="mock-body">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">${gradeChip(r)}<span><b>Now: ~${r.score}%</b> <span class="small muted">· ${sku.name}</span></span></div>
      <table class="ltable"><thead><tr><th>Change</th><th class="num">Estimate</th><th>Grade</th></tr></thead><tbody>
      ${s.map((x) => `<tr><td style="white-space:normal">${x.label}</td><td class="num">~${x.to}%</td><td>${gradeChip({ grade: x.grade, key: x.to >= 95 ? 'a' : x.to >= 80 ? 'b' : x.to >= 70 ? 'c' : 'x' })}</td></tr>`).join('')}
      </tbody></table>
      <p class="small muted" style="margin:10px 0 0">Combine changes to go further. Demo rules, not an accredited assessment.</p>
    </div>
  </div>`;
}

function weightMock() {
  const sku = SKUS[0];
  const a = scorePack(sku, sku.start);
  const b = scorePack(sku, { material: 'pet', colour: 'clear', label: 'washoff', cap: 'pp', recycled: 50 });
  const per = (g) => `${Math.round(g * 100000 / 1000).toLocaleString('en-NG')} kg`;
  return `<div class="mock" role="img" aria-label="Sample comparison of plastic weight and recycled content for two versions of ${sku.id}.">
    <div class="mock-bar"><span class="mock-title">Plastic per 100,000 units · ${sku.id}</span><span class="tag">Demo data</span></div>
    <div class="mock-body">
      <table class="ltable"><thead><tr><th></th><th class="num">Current</th><th class="num">Redesign</th></tr></thead><tbody>
        <tr><td>Recyclability estimate</td><td class="num">~${a.score}% (${a.grade})</td><td class="num">~${b.score}% (${b.grade})</td></tr>
        <tr><td>Plastic per unit</td><td class="num">${a.plasticGrams} g</td><td class="num">${b.plasticGrams} g</td></tr>
        <tr><td>Recycled content</td><td class="num">${a.recycled}%</td><td class="num">${b.recycled}%</td></tr>
        <tr><td>Virgin plastic / 100k units</td><td class="num">${per(a.virginGrams)}</td><td class="num">${per(b.virginGrams)}</td></tr>
        <tr><td>Nigeria rPET 2028 (25%)</td><td class="num">${a.ng2028 ? 'Met' : 'Not met'}</td><td class="num">${b.ng2028 ? 'Met' : 'Not met'}</td></tr>
      </tbody></table>
    </div>
  </div>`;
}

function hubMock() {
  return `<div class="mock" role="img" aria-label="Concept: an aggregator hub confirms a pickup in one tap and the collector receives a receipt.">
    <div class="chat-head"><span class="av">${logoMark(18)}</span><span>Loopform<small>Northfield Yard · concept</small></span><span class="tag">Sample data</span></div>
    <div class="chat">
      <div class="bubble">New drop-off from DEMO-C01\nPET bottles · 52.4 kg · photo attached\nAI photo check: matches (high confidence)</div>
      <div class="quick"><span>Confirm receipt</span><span>Reject</span></div>
      <div class="bubble me">Confirm receipt<span class="meta">16:40</span></div>
      <div class="bubble ok">Confirmed <b>DEMO-P118</b>. Receipt sent to DEMO-C01: 52.4 kg PET, monthly total 102.2 kg.</div>
    </div>
  </div>`;
}

export default (c) => ({
  path: '/product/',
  title: 'Product: Pack Studio, Loop Line and EPR Ledger',
  crumb: 'Product',
  description: `Every part of ${c.name}: AI pack concepts with recyclability estimates, WhatsApp pickup logging with photo checks and hub confirmation, and an EPR Ledger with PDF and CSV evidence exports.`,
  body: `
<section class="page-hero grid-bg">
  <div class="container">
    <span class="label">Platform overview</span>
    <h1>From the pack on the shelf to the plastic at the hub.</h1>
    <p class="lede">${c.name} links each pack design to the plastic recovered from it, so the brand that designs a pack can prove where it ended up. Here is every part and where it stands.</p>
    <div class="btn-row"><a class="btn btn-primary" href="/contact/">Request early access ${icon('arrow')}</a><a class="btn btn-line" href="/demo/">Explore the live demo</a></div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Loopform modules and their stage</caption>
        <thead><tr><th scope="col">Module</th><th scope="col">What it does</th><th scope="col">Who uses it</th><th scope="col">Stage</th></tr></thead>
        <tbody>
          <tr><th scope="row"><a href="#pack-studio">Pack Studio</a></th><td>Generates 3 to 6 packaging concepts from brand rules and product specs. Each gets a recyclability estimate, plastic weight per unit, recycled-content share and a note on what would raise its grade.</td><td>Brand and packaging teams, design agencies</td><td>${badge('dev')}</td></tr>
          <tr><th scope="row"><a href="#loop-line">Loop Line</a></th><td>A WhatsApp chat for logging each pickup with material, weight, a photo and a location. AI checks the photo and flags mismatches for review.</td><td>Waste pickers, aggregators, recyclers</td><td>${badge('dev')}</td></tr>
          <tr><th scope="row"><a href="#epr-ledger">EPR Ledger</a></th><td>Plastic placed on the market against plastic recovered, by material, region and partner, with each kilogram traced to a confirmed pickup. Exports as PDF and CSV.</td><td>Sustainability and compliance managers, PROs</td><td>${badge('dev')}</td></tr>
          <tr><th scope="row">Collector payouts</th><td>Payout partnerships so collectors can be paid for confirmed pickups. The first version doesn't hold or move money.</td><td>Collectors, aggregators</td><td>${badge('roadmap')}</td></tr>
          <tr><th scope="row"><a href="/demo/">Interactive demo</a></th><td>All three modules in your browser on fictional sample data.</td><td>Anyone evaluating ${c.name}</td><td>${badge('now')}</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section">
  <div class="container features">
    ${feature({ id: 'pack-studio', status: 'dev', step: 'Pack Studio · design', title: 'Concepts within your brand rules',
      does: '<p>Upload brand rules (colours, logo, tone) and product specs such as volume, fill and shelf life. Pack Studio drafts 3 to 6 concepts that stay on brand, each with a material, colour, label and closure you can change.</p>',
      users: 'Brand and packaging teams, design agencies', benefit: 'Recyclable options are on the table at the first review, not after the artwork is signed off.', visual: packMock('DEMO-SKU-01') })}
    ${feature({ id: 'score', status: 'dev', extra: badge('estimate', 'Estimate'), step: 'Pack Studio · score', title: 'Recyclability estimate, and how to raise it',
      does: '<p>Every concept gets a recyclability estimate and a grade on the A (≥95%), B (≥80%), C (≥70%) scale used by the EU PPWR. A note explains what would raise the grade, such as a single material instead of mixed layers, or a clear bottle instead of a coloured one.</p><p>The score is an estimate until an accredited test confirms it, and it is labelled that way everywhere.</p>',
      users: 'Brand and packaging teams', benefit: 'Design choices come with their recyclability consequences attached.', visual: suggestMock() })}
    ${feature({ id: 'weight', status: 'dev', step: 'Pack Studio · plastic', title: 'Plastic weight and recycled content',
      does: '<p>Each concept shows plastic weight per unit and recycled-content share, and for single-use PET whether it meets Nigeria\'s recycled-PET minimums: 25% from 2028 and 50% from 2030.</p>',
      users: 'Sustainability teams, procurement', benefit: 'See how much virgin plastic a redesign removes before you commit to it.', visual: weightMock() })}
    ${feature({ id: 'loop-line', status: 'dev', step: 'Loop Line · collect', title: 'Pickups logged over WhatsApp',
      does: '<p>Collectors message the Loopform number, pick a material from a reply menu, send a photo of the load on the scale, enter the weight and share a location or hub. No app to download and no data-heavy upload.</p>',
      users: 'Waste pickers, aggregators, recyclers', benefit: 'Every pickup has a photo, weight, material and place, recorded by the person who made it.', visual: chatPickupMock() })}
    ${feature({ id: 'photo-check', status: 'dev', step: 'Loop Line · check', title: 'AI photo check and review queue',
      does: '<p>The AI reads each photo, checks it fits the stated material and gives the record a confidence level. Low-confidence records, and weights out of pattern for that collector, go to a person for review.</p>',
      users: 'Aggregators, PRO auditors', benefit: 'Suspicious records are caught at the source, not in an annual audit.', visual: reviewMock() })}
    ${feature({ id: 'confirmation', status: 'dev', step: 'Loop Line · confirm', title: 'Hub confirmation and receipts',
      does: '<p>The aggregator confirms receipt with one tap in their own chat. Only then does the record count in the brand\'s ledger. The collector gets a receipt with the record ID, confirmed weight and a running monthly total.</p><p>Paying collectors stays with the aggregator or a licensed payments partner. ' + c.name + ' only records what was confirmed.</p>',
      users: 'Aggregators, collectors', benefit: 'Two parties agree on every kilogram before a brand ever counts it.', visual: hubMock() })}
    ${feature({ id: 'epr-ledger', status: 'dev', step: 'EPR Ledger · prove', title: 'Placed on market vs recovered',
      does: '<p>The ledger compares plastic placed on the market with plastic recovered, by material, region and partner. Each recovered kilogram traces back to a logged and confirmed pickup.</p>',
      users: 'Sustainability and compliance managers, PROs', benefit: 'Recovery totals you can open up and check, record by record.', visual: ledgerMock() })}
    ${feature({ id: 'exports', status: 'dev', step: 'EPR Ledger · report', title: 'Evidence exports',
      does: '<p>Reports export as PDF and CSV, including only confirmed records, each with its photo, weight, hub confirmation and the AI\'s part in it. Report formats are configurable as detailed EPR reporting rules evolve.</p><p>' + c.name + ' never submits anything to a regulator. Your team decides what to file.</p>',
      users: 'Compliance managers, PROs', benefit: 'EPR evidence assembled from the records themselves, not retyped from spreadsheets.', visual: exportMock() })}
  </div>
</section>

${ctaBand('See it working on sample data', 'Change a bottle\'s material and label and watch the estimate move, log a pickup in a simulated WhatsApp chat, and confirm records in the ledger.')}
`
});
