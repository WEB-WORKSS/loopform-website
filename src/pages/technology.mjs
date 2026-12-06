import { icon, badge, ctaBand } from '../lib.mjs';

const STAGES = [
  ['Data collection', 'WhatsApp Cloud API → Amazon API Gateway', 'Receives collector messages and brand uploads over HTTPS', false],
  ['Secure storage', 'Amazon S3 and Amazon DynamoDB', 'S3 holds pickup photos and pack files; DynamoDB holds pickups and the ledger', false],
  ['Processing', 'AWS Lambda', 'Runs the chat steps, checks weights, writes confirmed records', false],
  ['AI intelligence', 'Amazon Bedrock', 'Drafts pack concepts, reads pickup photos, explains scores', true],
  ['Application', 'Amazon CloudFront, Amazon Cognito, Amazon SES', 'Serves the dashboard, handles sign-in, emails EPR reports', false]
];

function archSvg() {
  const rowH = 96;
  let s = `<svg viewBox="0 0 900 ${STAGES.length * rowH + 30}" role="img" aria-labelledby="ar-t ar-d"><title id="ar-t">Loopform proposed AWS architecture, five stages and eight services</title><desc id="ar-d">${STAGES.map(([a, b, d]) => `${a}: ${b}. ${d}.`).join(' ')} Proposed, not yet deployed.</desc>
  <defs><marker id="ah2" viewBox="0 0 10 10" refX="5" refY="9" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 0L5 10z" fill="#9aa3b8"/></marker></defs>`;
  STAGES.forEach(([stage, svc, desc, hl], i) => {
    const y = 10 + i * rowH;
    s += `<text x="10" y="${y + 42}" font-size="15" font-weight="650" fill="#0f1630" font-family="Sora, sans-serif">${stage}</text><text x="10" y="${y + 62}" font-size="11.5" fill="#5b6480" font-family="IBM Plex Mono, monospace">STAGE ${i + 1}</text>`;
    s += `<rect x="220" y="${y + 8}" width="670" height="66" rx="10" fill="${hl ? '#e1e7ff' : '#fff'}" stroke="${hl ? '#2b50e8' : '#c3cbd8'}" stroke-width="${hl ? 2 : 1.5}"/>`;
    s += `<text x="242" y="${y + 36}" font-size="15" font-weight="600" fill="#0f1630">${svc}</text><text x="242" y="${y + 58}" font-size="13" fill="#5b6480">${desc}</text>`;
    if (i < STAGES.length - 1) s += `<line x1="555" y1="${y + 76}" x2="555" y2="${y + rowH + 2}" stroke="#9aa3b8" stroke-width="1.5" marker-end="url(#ah2)"/>`;
  });
  s += `<text x="220" y="${STAGES.length * rowH + 24}" font-size="12.5" fill="#5b6480">WhatsApp Cloud API is Meta's service, not part of AWS. Proposed architecture, not yet deployed.</text></svg>`;
  return s;
}

const SERVICES = [
  ['Amazon API Gateway', 'Receives WhatsApp Cloud API webhooks and dashboard requests.'],
  ['AWS Lambda', 'Runs the chat flow, validates each pickup and writes confirmed records.'],
  ['Amazon S3', 'Stores pickup photos, pack design files and exported reports, encrypted at rest.'],
  ['Amazon DynamoDB', 'Holds collectors, pickups, confirmations and the EPR Ledger.'],
  ['Amazon Bedrock', 'Generates pack concepts, reads pickup photos and explains recyclability scores.'],
  ['Amazon Cognito', 'Handles sign-in and roles for brand, PRO and aggregator users.'],
  ['Amazon SES', 'Emails monthly EPR reports and pilot notifications.'],
  ['Amazon CloudFront', 'Serves the website and dashboard over HTTPS.']
];

export default (c) => ({
  path: '/technology/',
  title: 'Technology: proposed AWS architecture',
  crumb: 'Technology',
  description: `${c.name}'s proposed architecture on AWS: eight services across five stages, from WhatsApp webhooks on Amazon API Gateway to Amazon Bedrock for pack concepts and photo checks. Proposed, not yet deployed.`,
  body: `
<section class="page-hero grid-bg">
  <div class="container">
    <span class="label">Technology</span>
    <h1>Eight AWS services, five stages, one record.</h1>
    <p class="lede">${c.name} is designed to run on AWS. A WhatsApp pickup flows through Amazon API Gateway and AWS Lambda into Amazon S3 and DynamoDB, Amazon Bedrock checks the photo, and confirmed records reach the brand's ledger.</p>
  </div>
</section>

<section class="section-tight">
  <div class="container grid g-3">
    <div class="card"><h3>Deployed and tested</h3><p class="muted">None yet. ${c.name} is in development and no part of this architecture is running for customers.</p></div>
    <div class="card"><h3>Configured, not yet tested</h3><p class="muted">None yet.</p></div>
    <div class="card"><h3>Proposed</h3><p class="muted">All eight services on this page. This is the design for the Lagos pilot and may change as we build.</p></div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="head"><span class="label">Architecture</span><h2>A WhatsApp pickup flows through AWS to the brand ledger.</h2></div>
    <figure class="arch reveal">${archSvg()}</figure>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Services</span><h2>What each service would do.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Proposed AWS services</caption>
        <thead><tr><th scope="col">Service</th><th scope="col">Role in ${c.name}</th><th scope="col">Status</th></tr></thead>
        <tbody>${SERVICES.map(([s, r]) => `<tr><td style="white-space:nowrap;font-weight:600">${s}</td><td>${r}</td><td>${badge('proposed')}</td></tr>`).join('')}
          <tr><td style="white-space:nowrap;font-weight:600">WhatsApp Business Platform</td><td>Not an AWS service. Meta's Cloud API carries the collector and hub messages into API Gateway.</td><td>${badge('proposed')}</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container split" style="align-items:start">
    <div>
      <span class="label">How the model is bounded</span>
      <h2>Bedrock works from records, never instead of them.</h2>
      <p class="lede">The model only works from stored records and the inputs a user supplies. It can't change a confirmed weight.</p>
      <ul class="list-check mt-2">
        <li>${icon('check')}<span><b>Pack concepts</b> are drafted from the brand rules and specs a user uploads.</span></li>
        <li>${icon('check')}<span><b>Recyclability scores</b> come from design rules; the model explains them in plain words.</span></li>
        <li>${icon('check')}<span><b>Photo checks</b> produce a confidence level. Low confidence routes the record to a person.</span></li>
        <li>${icon('check')}<span><b>Message parsing</b> turns chat replies into fields. A missing weight stays empty.</span></li>
      </ul>
    </div>
    <div class="card reveal">
      <h3>Choices behind the design</h3>
      <ul class="list-check mt-1">
        <li>${icon('check')}<span><b>Serverless.</b> Pickup volume is small and bursty during a pilot, so nothing runs idle.</span></li>
        <li>${icon('check')}<span><b>WhatsApp as the front end.</b> No app for collectors, no data-heavy upload.</span></li>
        <li>${icon('check')}<span><b>Configurable report formats.</b> Detailed EPR reporting rules may change; exports are templates, not hard-coded.</span></li>
        <li>${icon('check')}<span><b>Model access inside AWS.</b> Photos and pack files stay in our AWS account when Bedrock reads them.</span></li>
        <li>${icon('check')}<span><b>Encryption at rest</b> for photos, pack files and exported reports in S3.</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Data model</span><h2>What gets stored.</h2></div>
    <div class="grid g-3">
      ${[['Brand & SKU', 'Brand rules, product specs, pack concepts and their estimates.'], ['Collector', 'WhatsApp number, ID, the hubs they deliver to.'], ['Pickup', 'Material, weight (or empty), photo, location or hub, AI confidence.'], ['Confirmation', 'Which hub confirmed or rejected a pickup, and when.'], ['Ledger entry', 'Confirmed kilograms by material, region, partner and period.'], ['Audit event', 'Every confirmation, rejection, edit and export, with who and when.']].map(([t, d]) => `<div class="card"><h3 style="font-size:1.08rem">${t}</h3><p class="muted mb-0">${d}</p></div>`).join('')}
    </div>
    <p class="mt-2"><a class="arrow-link" href="/security/">How this data is protected</a></p>
  </div>
</section>

${ctaBand('Talk to us about a pilot', 'If you are a Lagos brand, PRO or aggregator hub, we would like to hear how plastic recovery is recorded today.')}
`
});
