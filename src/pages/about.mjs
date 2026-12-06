import { icon, esc, ctaBand } from '../lib.mjs';
import { STATS } from './shared.mjs';

function team(c) {
  if (!c.founders.length) return `<p class="lede">To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`;
  return `<div class="team">${c.founders.map((f) => `
    <article class="person">
      ${f.photo ? `<img src="${esc(f.photo)}" alt="${esc(f.name)}" width="84" height="84" loading="lazy">` : `<span class="initials" aria-hidden="true">${esc(f.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase())}</span>`}
      <h3>${esc(f.name)}</h3>
      <span class="role">${esc(f.title)}</span>
      ${f.bio ? `<p>${esc(f.bio)}</p>` : ''}
      ${f.linkedin ? `<a class="arrow-link" href="${esc(f.linkedin)}" rel="noopener" target="_blank">LinkedIn profile</a>` : ''}
    </article>`).join('')}</div>
  <p class="mt-2 muted">To reach the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`;
}

export default (c) => ({
  path: '/about/',
  title: 'About the company, mission and team',
  crumb: 'About',
  description: `${c.name} was founded in ${c.foundedYear} to help consumer brands design recyclable packaging and prove how much of their plastic was recovered, starting in Nigeria.`,
  body: `
<section class="page-hero grid-bg">
  <div class="container">
    <span class="label">About</span>
    <h1>Packaging decisions should come with proof of where the plastic went.</h1>
    <p class="lede">${c.name} helps consumer brands redesign plastic packaging so it can be recycled, then proves how much of that plastic came back, with collectors reporting each pickup over WhatsApp.</p>
  </div>
</section>

<section class="section">
  <div class="container split" style="align-items:start">
    <div>
      <h2>Why we started</h2>
      <p>In 2026 Nigeria made producers responsible for their plastic packaging after use, and set recycled-content minimums for single-use PET (<a class="text-link" href="${STATS[0].url}" rel="noopener" target="_blank">Food Packaging Forum</a>). Brands now have to show what happens to their plastic.</p>
      <p>But design and recovery live in different worlds. Recyclability is checked late, if at all. Recovery depends on informal collectors and aggregators who keep paper records, or none, so the totals brands receive can't be checked.</p>
      <p class="mb-0">Tools exist for each half: some grade a finished design, others track collection through a smartphone app. ${c.name} links the two in one record, and collects through the app collectors already have.</p>
    </div>
    <div class="card reveal">
      <span class="label">Mission</span>
      <p class="lede" style="font-size:1.15rem">Make every pack a brand puts on the market traceable to the plastic recovered from it.</p>
      <hr class="rule" style="margin:20px 0">
      <dl class="dl-facts" style="border:0">
        <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
        <div><dt>First market</dt><dd>${esc(c.firstMarket)}</dd></div>
        <div><dt>Stage</dt><dd>Building initial product</dd></div>
        <div><dt>Company type</dt><dd>Privately held</dd></div>
        ${c.legalName ? `<div><dt>Legal entity</dt><dd>${esc(c.legalName)}${c.registrationCountry ? `, ${esc(c.registrationCountry)}` : ''}</dd></div>` : ''}
        ${c.address ? `<div><dt>Address</dt><dd>${esc(c.address)}</dd></div>` : ''}
        <div><dt>Email</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Roadmap</span><h2>Where we are, and what comes next.</h2><p class="lede">This order is our plan and may change based on what pilots teach us.</p></div>
    <ol class="roadmap reveal">
      <li><span class="when">Now</span><h3>Build</h3><p>Concept, regulatory research, architecture design and an in-browser demo on sample data.</p></li>
      <li><span class="when">Next</span><h3>Pilot</h3><p>A pilot with one brand and one aggregator hub in Lagos, and the live WhatsApp number.</p></li>
      <li><span class="when">Then</span><h3>Launch</h3><p>General availability of the EPR Ledger, and Pack Studio with a recyclability score checked against an accredited method.</p></li>
      <li><span class="when">Later</span><h3>Expand</h3><p>Payout partnerships for collectors, more Nigerian states, and other EPR markets such as Ghana and Kenya.</p></li>
    </ol>
  </div>
</section>

<section class="section" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>The people building ${esc(c.name)}.</h2></div>
    ${team(c)}
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">How we work</span><h2>What we hold ourselves to.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('eye')}</div><h3>Estimates are estimates</h3><p>No recyclability score is presented as certified until an accredited test confirms it.</p></div>
      <div class="card reveal"><div class="ico">${icon('users')}</div><h3>Collectors first</h3><p>Free for collectors and hubs, on WhatsApp, with a receipt for every confirmed pickup.</p></div>
      <div class="card reveal"><div class="ico">${icon('ledger')}</div><h3>Proof over claims</h3><p>Every number a brand reports should open to the records behind it.</p></div>
    </div>
  </div>
</section>

${ctaBand('Work with us', 'We are looking for a pilot brand or PRO, an aggregator hub, and partners who know Nigeria\'s recycling chain.')}
`
});
