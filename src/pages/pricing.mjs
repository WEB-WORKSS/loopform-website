import { icon, ctaBand, yes, no } from '../lib.mjs';

export default (c) => ({
  path: '/pricing/',
  title: 'Pricing: proposed plans for brands and PROs',
  crumb: 'Pricing',
  description: `${c.name}'s proposed pricing: Starter at $149 a month, Growth at $499 a month for up to 5 brands, and custom Enterprise plans for PROs. Collectors and hubs use it free. Not yet confirmed.`,
  body: `
<section class="page-hero grid-bg">
  <div class="container">
    <span class="label">Pricing</span>
    <h1>Brands pay. Collectors and hubs never do.</h1>
    <p class="lede">Collectors and aggregators use ${c.name} free, because their records are what make a brand's ledger worth having.</p>
  </div>
</section>

<section class="section-tight">
  <div class="container"><p class="notice">${icon('info')}<span><b>Proposed pricing, not yet confirmed.</b> Prices are in US dollars and exclude taxes. ${c.name} is in development and not yet sold; pilot terms are agreed in writing with each pilot partner.</span></p></div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="plans">
      <div class="plan"><h3>Starter</h3><p class="muted mb-0">One brand getting started.</p><div class="price"><b>$149</b><span>/ month</span></div><ul>
        <li>${icon('check')}1 brand</li><li>${icon('check')}Up to 10 pack concepts a month</li><li>${icon('check')}EPR Ledger for up to 50 collectors</li></ul>
        <a class="btn btn-line" href="/contact/?plan=starter">Ask about Starter</a></div>
      <div class="plan featured"><span class="ribbon">Multi-brand</span><h3>Growth</h3><p class="muted mb-0">Several brands, more collectors.</p><div class="price"><b>$499</b><span>/ month</span></div><ul>
        <li>${icon('check')}Up to 5 brands</li><li>${icon('check')}Unlimited pack concepts</li><li>${icon('check')}Up to 500 collectors</li><li>${icon('check')}PDF and CSV exports</li></ul>
        <a class="btn btn-primary" href="/contact/?plan=growth">Ask about Growth</a></div>
      <div class="plan"><h3>Enterprise</h3><p class="muted mb-0">PROs and multi-brand groups.</p><div class="price"><b>Custom</b></div><ul>
        <li>${icon('check')}Custom reports</li><li>${icon('check')}Data export to your own systems</li></ul>
        <a class="btn btn-line" href="/contact/?plan=enterprise">Talk to us</a></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Compare plans</span><h2>What each plan includes.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Plan comparison</caption>
        <thead><tr><th scope="col">Feature</th><th scope="col">Starter</th><th scope="col">Growth</th><th scope="col">Enterprise</th></tr></thead>
        <tbody>
          <tr><th scope="row">Price (proposed)</th><td>$149 / month</td><td>$499 / month</td><td>Custom</td></tr>
          <tr><th scope="row">Brands</th><td>1</td><td>Up to 5</td><td>Multi-brand groups, PROs</td></tr>
          <tr><th scope="row">Pack concepts</th><td>Up to 10 a month</td><td>Unlimited</td><td>Agreed per customer</td></tr>
          <tr><th scope="row">Collectors in the ledger</th><td>Up to 50</td><td>Up to 500</td><td>Agreed per customer</td></tr>
          <tr><th scope="row">Recyclability estimates and grade notes</th><td>${yes()}</td><td>${yes()}</td><td>${yes()}</td></tr>
          <tr><th scope="row">WhatsApp pickup logging and hub confirmation</th><td>${yes()}</td><td>${yes()}</td><td>${yes()}</td></tr>
          <tr><th scope="row">EPR Ledger</th><td>${yes()}</td><td>${yes()}</td><td>${yes()}</td></tr>
          <tr><th scope="row">PDF and CSV exports</th><td>Not specified</td><td>${yes()}</td><td>${yes()}</td></tr>
          <tr><th scope="row">Custom reports</th><td>${no()}</td><td>${no()}</td><td>${yes()}</td></tr>
          <tr><th scope="row">Data export to your own systems</th><td>${no()}</td><td>${no()}</td><td>${yes()}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">Exports on Starter are not yet decided. All features are in development.</p>
  </div>
</section>

<section class="section section-white">
  <div class="container split" style="align-items:start">
    <div>
      <span class="label">Collectors &amp; hubs</span>
      <h2>Free, always.</h2>
      <p class="lede">Waste pickers, aggregators and recyclers log and confirm pickups over WhatsApp at no cost.</p>
      <a class="btn btn-line" href="/contact/?plan=hub">Register interest as a hub</a>
    </div>
    <div>
      <div class="card"><h3 style="font-size:1.1rem">Can we use it now?</h3><p class="muted">Not yet. ${c.name} is in development. We are looking for a pilot with a Lagos brand or PRO and one aggregator hub; <a class="text-link" href="/contact/?plan=pilot">ask about a pilot</a>.</p></div>
      <div class="card mt-1"><h3 style="font-size:1.1rem">Does Loopform pay collectors?</h3><p class="muted">Not in the first version. Paying collectors stays with the aggregator or a licensed payments partner. Payout partnerships are on our roadmap.</p></div>
      <div class="card mt-1"><h3 style="font-size:1.1rem">Are these prices final?</h3><p class="muted mb-0">No. They are proposed and may change, including to account for WhatsApp messaging costs, which grow with volume.</p></div>
    </div>
  </div>
</section>

${ctaBand()}
`
});
