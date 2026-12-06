import { icon, badge, ctaBand } from '../lib.mjs';

export default (c) => ({
  path: '/security/',
  title: 'Security and safeguards',
  crumb: 'Security',
  description: `How ${c.name} plans to handle pickup photos, collector data, access roles, audit trails and AI safeguards, and an honest list of what is and isn't built yet.`,
  body: `
<section class="page-hero grid-bg">
  <div class="container">
    <span class="label">Security &amp; safeguards</span>
    <h1>Records a brand can stand behind.</h1>
    <p class="lede">EPR evidence is only useful if it can't be quietly changed. Here is how ${c.name} is being designed to protect records and the people who make them, and exactly what exists today.</p>
  </div>
</section>

<section class="section-tight">
  <div class="container"><p class="notice">${icon('info')}<span><b>Where things stand.</b> ${c.name} is in development. The product processes no customer or collector data yet. This website only collects what you send through the contact form, and the demo keeps its sample data in your own browser. The safeguards below are design commitments for the pilot build.</span></p></div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Data handling</span><h2>What would be collected, and how it's treated.</h2></div>
    <div class="grid g-2">
      <div class="card"><h3>Collected during pilots</h3><ul class="list-check mt-1">
        <li>${icon('check')}<span>Pickup records: material, weight, photo of the load on the scale, location or hub</span></li>
        <li>${icon('check')}<span>Collector and hub WhatsApp numbers and IDs</span></li>
        <li>${icon('check')}<span>Brand rules, product specs and pack design files</span></li>
        <li>${icon('check')}<span>Placed-on-market figures a brand uploads</span></li>
        <li>${icon('check')}<span>Confirmations, rejections and exports</span></li></ul></div>
      <div class="card"><h3>Commitments</h3><ul class="list-check mt-1">
        <li>${icon('lock')}<span>Encrypted in transit (HTTPS/TLS) and at rest in Amazon S3</span></li>
        <li>${icon('lock')}<span>Each brand's data separated from every other brand's</span></li>
        <li>${icon('lock')}<span>Collectors identified by ID in brand reports, not by name or phone number</span></li>
        <li>${icon('lock')}<span>No money held or moved by ${c.name} in the first version</span></li>
        <li>${icon('lock')}<span>Data never sold; export or deletion on request, subject to record-keeping duties</span></li></ul></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Access roles</span><h2>People see what their role needs.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Planned access roles</caption>
        <thead><tr><th scope="col">Role</th><th scope="col">Can</th><th scope="col">Cannot</th></tr></thead>
        <tbody>
          <tr><th scope="row">Brand</th><td>Use Pack Studio; see its own ledger and exports</td><td>See other brands' data; edit a confirmed weight</td></tr>
          <tr><th scope="row">PRO</th><td>See member brands' ledgers; review flagged records; export reports</td><td>Confirm pickups on a hub's behalf; edit a confirmed weight</td></tr>
          <tr><th scope="row">Aggregator hub</th><td>Confirm or reject drop-offs at that hub</td><td>See brand dashboards or other hubs' records</td></tr>
          <tr><th scope="row">Collector</th><td>Log pickups over WhatsApp; receive receipts and monthly totals</td><td>Confirm their own pickups</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">Planned for the pilot. Dashboard sign-in and roles would use Amazon Cognito; WhatsApp logging accepts registered numbers only.</p>
  </div>
</section>

<section class="section">
  <div class="container split" style="align-items:start">
    <div>
      <span class="label">Audit trail</span>
      <h2>Two parties per kilogram, and a history of every change.</h2>
      <p class="lede">A pickup is made by one person and confirmed by another. Every confirmation, rejection, correction and export is kept as an event with who and when. Corrections add a new entry; the original stays visible.</p>
    </div>
    <div>
      <span class="label">How the AI is constrained</span>
      <h2>It can't make a record count.</h2>
      <ul class="list-check mt-2">
        <li>${icon('check')}<span>Never invents a weight or a material. A missing weight stays "unavailable" and isn't counted.</span></li>
        <li>${icon('check')}<span>Never approves a pickup. Only the receiving hub can confirm.</span></li>
        <li>${icon('check')}<span>Never submits anything to a regulator.</span></li>
        <li>${icon('check')}<span>Can't change a confirmed weight. It works only from stored records and user inputs.</span></li>
        <li>${icon('check')}<span>Recyclability scores are labelled as estimates until an accredited test confirms them.</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Honest status</span><h2>What is and isn't built yet.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Status of components</caption>
        <thead><tr><th scope="col">Item</th><th scope="col">Status</th></tr></thead>
        <tbody>
          <tr><td>This website and its contact form</td><td>${badge('now', 'Live')}</td></tr>
          <tr><td>In-browser demo on sample data (no data leaves your browser)</td><td>${badge('now')}</td></tr>
          <tr><td>Pack Studio, Loop Line, EPR Ledger</td><td>${badge('dev')}</td></tr>
          <tr><td>Encryption, roles, audit trail, review queue</td><td>${badge('dev', 'Designed, in development')}</td></tr>
          <tr><td>Recyclability score checked against an accredited method</td><td>${badge('roadmap')}</td></tr>
          <tr><td>Collector payout partnerships</td><td>${badge('roadmap')}</td></tr>
          <tr><td>Independent security audit or certification</td><td>${badge('proposed', 'None yet')}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">${c.name} holds no certifications and makes no compliance claims. Security questions: <a href="mailto:${c.email}">${c.email}</a>.</p>
  </div>
</section>

${ctaBand()}
`
});
