import { icon, ctaBand, packMock, chatPickupMock, reviewMock, ledgerMock, exportMock, logoMark } from '../lib.mjs';
import { WHATSAPP } from './shared.mjs';

const step = (n, title, intro, bullets, visual) => `
<div class="flow-step reveal">
  <div class="flow-num">${n}</div>
  <div><h3>${title}</h3><p>${intro}</p><ul>${bullets.map((b) => `<li>${b}</li>`).join('')}</ul></div>
  <div class="flow-visual">${visual}</div>
</div>`;

const receiptMock = () => `<div class="mock" role="img" aria-label="Concept: receipt message to a collector after the hub confirms a pickup.">
  <div class="chat-head"><span class="av">${logoMark(18)}</span><span>Loopform<small>Receipt · concept</small></span><span class="tag">Sample data</span></div>
  <div class="chat"><div class="bubble ok">Receipt <b>DEMO-P118</b>\nPET bottles · 52.4 kg confirmed by Northfield Yard\nYour total this month: 102.2 kg</div></div>
</div>`;

export default (c) => ({
  path: '/how-it-works/',
  title: 'How it works: design, collect, confirm, prove',
  crumb: 'How it works',
  description: `How ${c.name} works: redesign a pack with recyclability estimates, log pickups over WhatsApp with a photo and weight, have the hub confirm, and export EPR evidence from confirmed records.`,
  body: `
<section class="page-hero grid-bg">
  <div class="container">
    <span class="label">How it works</span>
    <h1>One loop, from pack design to proof of recovery.</h1>
    <p class="lede">Brands work in a web dashboard. Collectors and hubs work in WhatsApp. Both write to the same record, and only confirmed records reach the ledger.</p>
    <div class="btn-row"><a class="btn btn-primary" href="/demo/">Walk through it in the demo ${icon('arrow')}</a></div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <figure class="arch reveal">
      <svg viewBox="0 0 1000 200" role="img" aria-labelledby="loop-t">
        <title id="loop-t">The Loopform loop: design in Pack Studio, collect in Loop Line, confirm at the hub, prove in the EPR Ledger, and feed recovery data back into design.</title>
        <defs><marker id="a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2b50e8"/></marker></defs>
        ${[['Design', 'Pack Studio', 'concepts + estimate'], ['Collect', 'Loop Line', 'WhatsApp pickup'], ['Confirm', 'Aggregator hub', 'one-tap receipt'], ['Prove', 'EPR Ledger', 'PDF + CSV evidence']].map(([a, b, d], i) => {
          const x = 20 + i * 245;
          return `<rect x="${x}" y="30" width="200" height="92" rx="12" fill="${i === 3 ? '#0f1630' : '#fff'}" stroke="${i === 3 ? '#0f1630' : '#c3cbd8'}" stroke-width="1.5"/><text x="${x + 18}" y="58" font-size="12" fill="${i === 3 ? '#9fb2ff' : '#1e3bb8'}" font-family="IBM Plex Mono, monospace">0${i + 1} ${a.toUpperCase()}</text><text x="${x + 18}" y="86" font-size="18" font-weight="650" fill="${i === 3 ? '#fff' : '#0f1630'}" font-family="Sora, sans-serif">${b}</text><text x="${x + 18}" y="108" font-size="13" fill="${i === 3 ? '#a9b2c8' : '#5b6480'}">${d}</text>${i < 3 ? `<line x1="${x + 204}" y1="76" x2="${x + 241}" y2="76" stroke="#2b50e8" stroke-width="2" marker-end="url(#a1)"/>` : ''}`;
        }).join('')}
        <path d="M855 126 V160 Q855 172 843 172 H132 Q120 172 120 160 V130" fill="none" stroke="#2b50e8" stroke-width="2" stroke-dasharray="6 5" marker-end="url(#a1)"/>
        <text x="500" y="192" text-anchor="middle" font-size="12.5" fill="#5b6480">Recovery data by material informs the next pack design</text>
      </svg>
    </figure>
  </div>
</section>

<section class="section">
  <div class="container flow">
    ${step(1, 'Redesign the pack', 'A brand or agency gives Pack Studio its brand rules and product specs.', [
      'Pack Studio drafts 3 to 6 concepts within the brand\'s colours, logo and tone.',
      'Each concept shows a recyclability estimate, plastic weight per unit and recycled-content share.',
      'A note explains what would raise the grade. Scores stay estimates until an accredited test confirms them.'
    ], packMock('DEMO-SKU-01', { material: 'pet', colour: 'clear', label: 'washoff', cap: 'pp', recycled: 30 }))}
    ${step(2, 'Log the pickup in WhatsApp', `A collector messages the ${c.name} number. ${WHATSAPP.text}, so there is nothing to install.`, [
      'Choose a material from a reply menu: PET bottles, HDPE, sachets or mixed.',
      'Send a photo of the load on the scale, then the weight in kg.',
      'Share a location pin, or pick the aggregator hub where it was dropped off.'
    ], chatPickupMock())}
    ${step(3, 'Check the photo', 'The AI reads the photo, checks it fits the stated material and gives the record a confidence level.', [
      'Low-confidence records go to a person for review.',
      'Weights that are unusual for that collector are flagged too.',
      'If no weight was given, the record shows "unavailable" and isn\'t counted. The AI never estimates one.'
    ], reviewMock())}
    ${step(4, 'The hub confirms', 'The receiving aggregator confirms receipt with one tap in their own chat.', [
      'Only confirmed records count in the brand\'s ledger.',
      'The collector gets a receipt with the record ID, confirmed weight and a running monthly total.',
      `${c.name} doesn't hold or move money. Paying collectors stays with the aggregator or a licensed payments partner.`
    ], receiptMock())}
    ${step(5, 'Prove it in the ledger', 'Confirmed records roll up into the EPR Ledger.', [
      'Placed on market against recovered, by material, region and partner.',
      'Every kilogram opens to the pickup behind it: photo, weight, hub confirmation and the AI\'s part.',
      'Evidence exports as PDF and CSV. Your team decides what to file.'
    ], ledgerMock())}
  </div>
</section>

<section class="section section-white">
  <div class="container split" style="align-items:start">
    <div>
      <span class="label">Designed for cost and reach</span>
      <h2>About six messages per pickup.</h2>
      <p class="lede">The WhatsApp flow runs on Meta's WhatsApp Business Platform (Cloud API). Meta charges per delivered message, so each pickup is designed to take about six business messages.</p>
      <p class="muted">Low-bandwidth by design: one photo per pickup and short reply menus.</p>
    </div>
    <div>${exportMock()}</div>
  </div>
</section>

${ctaBand()}
`
});
