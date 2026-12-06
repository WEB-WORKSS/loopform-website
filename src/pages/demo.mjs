import { icon } from '../lib.mjs';

export default (c) => ({
  path: '/demo/',
  title: 'Live demo on sample data',
  crumb: 'Live demo',
  description: `Try ${c.name} in your browser on fictional sample data: redesign a pack and watch its recyclability estimate change, log a pickup in a simulated WhatsApp chat, and confirm records in an EPR Ledger.`,
  styles: '<link rel="stylesheet" href="/assets/css/demo.css">',
  scripts: '<script type="module" src="/assets/js/demo.js"></script>',
  body: `
<section class="page-hero grid-bg demo-hero">
  <div class="container">
    <span class="label">Live demo</span>
    <h1>All three modules, on sample data.</h1>
    <p class="lede">Change a pack's material, colour, label and closure and watch the recyclability estimate recalculate. Log a pickup in a simulated WhatsApp chat. Confirm or reject records in the ledger and export a CSV.</p>
  </div>
</section>

<section class="demo-section">
  <div class="container">
    <div class="demo-note" role="note">${icon('info')}<p><b>Demo · Sample data.</b> Every product, brand, collector, hub and weight is fictional. Recyclability estimates use simplified rules written for this demo; they are not certifications and not an accredited method. Photo checks and replies are simulated in your browser, not live AI. ${c.name} itself is in development. Changes are saved only in this browser until you reset.</p></div>
    <div class="demo-app" id="demo-app" aria-live="polite">
      <noscript><div class="card"><h2>The demo needs JavaScript</h2><p>Turn on JavaScript to run it, or read <a href="/how-it-works/">how ${c.name} works</a>.</p></div></noscript>
    </div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="cta">
      <div><h2>Want this for your packs?</h2><p>We are looking for a pilot brand or PRO and one aggregator hub in Lagos.</p></div>
      <div class="btn-row"><a class="btn btn-white" href="/contact/?plan=pilot">Request early access ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/how-it-works/">How it works</a></div>
    </div>
  </div>
</section>
`
});
