import { esc, icon, badge, ctaBand, yes, no, part, packMock, chatPickupMock, ledgerMock, reviewMock, founderCards } from '../lib.mjs';
import { STATS, SOURCE_NOTE, WHATSAPP } from './shared.mjs';

const REDESIGN = { material: 'pet', colour: 'clear', label: 'washoff', cap: 'pp', recycled: 30 };

export default (c) => ({
  path: '/',
  title: `${c.name}: design recyclable packs, then prove the plastic came back`,
  description: 'Loopform is building recyclable pack design and WhatsApp-based plastic recovery records for consumer brands facing EPR rules in Nigeria. In development; pilots wanted in Lagos.',
  body: `
<section class="hero grid-bg">
  <div class="container">
    <div class="hero-copy">
      <span class="pill"><span class="dot" aria-hidden="true"></span>In development · pilot brand and hub wanted in Lagos</span>
      <h1>Design packs that can be recycled. <span class="blue">Prove the plastic came back.</span></h1>
      <p class="lede">${c.name} is building one record that links a pack design to the plastic recovered from it. Brands redesign packaging with recyclability estimates, collectors log every pickup over WhatsApp, and every kilogram a brand reports was confirmed by a person.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contact/">Request early access ${icon('arrow')}</a>
        <a class="btn btn-line" href="/demo/">${icon('play')} Explore the live demo</a>
      </div>
      <p class="hero-note">Pack Studio, Loop Line and the EPR Ledger are in development. Recyclability scores are estimates, not certifications. The demo runs in your browser on fictional sample data.</p>
    </div>
    <div class="loop-stage">
      <div class="loop-track">
        <svg class="loop-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect x="1" y="1" width="98" height="98" rx="6" fill="none" stroke="#2b50e8" stroke-width="1.5" stroke-dasharray="6 6" vector-effect="non-scaling-stroke" opacity=".45"/></svg>
        <div class="reveal"><div class="loop-step"><b>01</b> Design · Pack Studio</div>${packMock('DEMO-SKU-01', REDESIGN, 'Pack Studio · DEMO-SKU-01 · redesign')}</div>
        <div class="reveal"><div class="loop-step"><b>02</b> Collect · Loop Line</div>${chatPickupMock()}</div>
        <div class="reveal"><div class="loop-step"><b>03</b> Prove · EPR Ledger</div>${ledgerMock()}</div>
      </div>
      <p class="mock-caption">Product concept on fictional sample data. Recovery data from step 3 informs the next pack design in step 1.</p>
    </div>
  </div>
</section>

<section class="strip" aria-label="Who Loopform is built for">
  <div class="container strip-inner">
    <span class="strip-label">Built for</span>
    <ul class="strip-list">
      <li>${icon('drop')}Beverage &amp; bottled-water brands</li>
      <li>${icon('sachet')}Food, snack &amp; personal-care brands</li>
      <li>${icon('building')}Producer responsibility organisations</li>
      <li>${icon('palette')}Packaging design agencies</li>
      <li>${icon('users')}Waste collectors &amp; aggregator hubs</li>
    </ul>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="hl-grid reveal">
      <div class="hl"><span class="k">PACK STUDIO</span><b>Recyclability before print</b><p>Concepts within your brand rules, each with a recyclability estimate and what would raise its grade.</p></div>
      <div class="hl"><span class="k">LOOP LINE</span><b>No app for collectors</b><p>Pickups logged in a WhatsApp chat with a photo, weight, material and location.</p></div>
      <div class="hl"><span class="k">CONFIRMATION</span><b>Every kilogram checked</b><p>A pickup counts only after the receiving hub confirms it. The AI never approves one.</p></div>
      <div class="hl"><span class="k">EPR LEDGER</span><b>Evidence you can export</b><p>Placed on market against recovered, traced to each record, as PDF and CSV.</p></div>
    </div>
  </div>
</section>

<section class="section" id="problem">
  <div class="container">
    <div class="head">
      <span class="label"><span class="n">01</span>The problem</span>
      <h2>Brands now answer for their plastic. Almost nobody records where it goes.</h2>
      <p class="lede">Nigeria's 2026 plastic waste rules make producers responsible for their packaging after use. But most plastic is recovered by informal collectors who are paid in cash and keep paper records, or none.</p>
    </div>
    <div class="facts-grid reveal">
      ${STATS.map((s) => `<div class="fact"><b>${s.figure}</b><p>${s.text}</p><span class="src">Source: <a href="${s.url}" rel="noopener" target="_blank">${s.source}</a></span></div>`).join('')}
    </div>
    <p class="src-note">${SOURCE_NOTE}</p>

    <div class="split mt-4" style="align-items:start">
      <div>
        <h3>Why today's process breaks down</h3>
        <p>Pack designs are approved on looks and cost. Recyclability gets checked late, if at all, after the artwork is final and the moulds are ordered.</p>
        <p>Recovery depends on waste pickers and aggregators. When a brand has to report how much plastic it recovered, it collects spreadsheets from several partners, with no photos and no confirmation behind the numbers.</p>
        <p class="mb-0">Adding auditors to chase paper doesn't scale across thousands of small pickups. The record has to be made at the moment of collection, by the people doing it.</p>
      </div>
      <div class="ba reveal" style="grid-template-columns:1fr">
        <div class="b"><h3>Today</h3><ul>
          <li>${icon('x')}<span>Recyclability checked after the design is final.</span></li>
          <li>${icon('x')}<span>Pickups recorded in logbooks, or not at all.</span></li>
          <li>${icon('x')}<span>Recovery totals arrive as spreadsheets nobody can check.</span></li>
          <li>${icon('x')}<span>Pack design and recovery data live in different worlds.</span></li></ul></div>
        <div class="a"><h3>With ${c.name}</h3><ul>
          <li>${icon('check')}<span>Every concept carries a recyclability estimate and how to raise it.</span></li>
          <li>${icon('check')}<span>Every pickup has a photo, weight, material and location.</span></li>
          <li>${icon('check')}<span>Every counted kilogram was confirmed by the receiving hub.</span></li>
          <li>${icon('check')}<span>One record links each pack to the plastic recovered from it.</span></li></ul></div>
      </div>
    </div>
  </div>
</section>

<section class="section section-white" id="product">
  <div class="container">
    <div class="head">
      <span class="label"><span class="n">02</span>The product</span>
      <h2>Three parts, one loop.</h2>
      <p class="lede">Each part works on its own, and they are designed to share one record. Each is labelled with where it stands today.</p>
    </div>
    <div class="modules">
      <article class="module reveal" id="pack-studio">
        <div><div class="f-meta">${badge('dev')}${badge('estimate', 'Scores are estimates')}</div><h3>Pack Studio</h3>
          <p>Give it your brand rules (colours, logo, tone) and product specs. It drafts 3 to 6 packaging concepts and scores each for recyclability, plastic weight per unit and recycled-content share, with a note on what would raise its grade.</p>
          <ul><li>Single material instead of mixed layers</li><li>Clear instead of coloured</li><li>Wash-off labels, separable caps</li></ul>
          <p class="mt-1"><a class="arrow-link" href="/demo/#/studio">Try Pack Studio in the demo</a></p></div>
        ${packMock('DEMO-SKU-03')}
      </article>
      <article class="module reveal" id="loop-line">
        <div><div class="f-meta">${badge('dev')}</div><h3>Loop Line</h3>
          <p>Collectors and aggregators log each pickup in a WhatsApp chat: material from a reply menu, a photo of the load on the scale, the weight and a location. The AI checks the photo against the stated material and flags mismatches for a person to review.</p>
          <p class="small muted">${WHATSAPP.text} (<a href="${WHATSAPP.url}" rel="noopener" target="_blank">BrandSpur</a>).</p>
          <p><a class="arrow-link" href="/demo/#/loop">Log a sample pickup</a></p></div>
        ${reviewMock()}
      </article>
      <article class="module reveal" id="epr-ledger">
        <div><div class="f-meta">${badge('dev')}</div><h3>EPR Ledger</h3>
          <p>Plastic placed on the market against plastic recovered, by material, region and partner. Each recovered kilogram traces back to a logged and confirmed pickup, and reports export as PDF and CSV.</p>
          <p><a class="arrow-link" href="/demo/#/ledger">Open the sample ledger</a></p></div>
        ${ledgerMock()}
      </article>
    </div>
    <p class="mt-3"><a class="arrow-link" href="/product/">See every feature in detail</a></p>
  </div>
</section>

<section class="section on-dark" id="how">
  <div class="container">
    <div class="head">
      <span class="label"><span class="n">03</span>How a pickup is logged</span>
      <h2>Six messages, then it counts.</h2>
      <p class="lede">The collection side runs in WhatsApp through Meta's WhatsApp Business Platform. There is no app to download.</p>
    </div>
    <ol class="steps reveal">
      <li><h3>Choose material</h3><p>PET bottles, HDPE, sachets or mixed, from a reply menu.</p></li>
      <li><h3>Photo and weight</h3><p>A photo of the load on the scale, then the weight in kg.</p></li>
      <li><h3>Location</h3><p>A location pin, or the hub where it was dropped off.</p></li>
      <li><h3>AI photo check</h3><p>Low-confidence records go to a person for review.</p></li>
      <li><h3>Hub confirms</h3><p>One tap in the aggregator's chat. Only then does it count.</p></li>
      <li><h3>Receipt</h3><p>Record ID, confirmed weight and a running monthly total.</p></li>
    </ol>
    <div class="btn-row mt-3"><a class="btn btn-white" href="/how-it-works/">See the full workflow ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/demo/#/loop">Try it on sample data</a></div>
  </div>
</section>

<section class="section" id="who">
  <div class="container">
    <div class="head"><span class="label"><span class="n">04</span>Who it's for</span><h2>For the companies that put plastic on the market, and the people who bring it back.</h2></div>
    <div class="grid g-4">
      <a class="card card-link reveal" href="/solutions/#beverage"><div class="ico">${icon('drop')}</div><h3>Beverage &amp; water</h3><p>The most PET on the market, and the first to face recycled-PET targets.</p><span class="arrow-link">Beverage brands</span></a>
      <a class="card card-link reveal" href="/solutions/#fmcg"><div class="ico">${icon('sachet')}</div><h3>Food &amp; personal care</h3><p>Sachets and flexible packs that are hard to recycle, so redesign matters most.</p><span class="arrow-link">FMCG brands</span></a>
      <a class="card card-link reveal" href="/solutions/#pros"><div class="ico">${icon('building')}</div><h3>PROs</h3><p>Report recovery for member brands, with records that can be checked.</p><span class="arrow-link">PROs</span></a>
      <a class="card card-link reveal" href="/solutions/#agencies"><div class="ico">${icon('palette')}</div><h3>Design agencies</h3><p>Show clients recyclable options early, with an estimate beside each concept.</p><span class="arrow-link">Agencies</span></a>
    </div>
  </div>
</section>

<section class="section section-white" id="compare">
  <div class="container">
    <div class="head"><span class="label"><span class="n">05</span>Compared with today</span><h2>Design check and collection, finally in one record.</h2></div>
    <div class="table-wrap reveal">
      <table>
        <caption class="sr-only">How Loopform compares with current ways of working</caption>
        <thead><tr><th scope="col">Capability</th><th scope="col">Online recyclability checkers</th><th scope="col">Traceability apps</th><th scope="col">Spreadsheets &amp; paper</th><th scope="col" class="col-us">${c.name}</th></tr></thead>
        <tbody>
          <tr><th scope="row">Grade a finished design</th><td>${yes()}</td><td>${no()}</td><td>${no()}</td><td class="col-us">${yes('Estimate')}</td></tr>
          <tr><th scope="row">Draft new recyclable concepts</th><td>${no()}</td><td>${no()}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Record each pickup with a photo</th><td>${no()}</td><td>${yes()}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Collectors need no smartphone app</th><td>-</td><td>${no('App required')}</td><td>${yes()}</td><td class="col-us">${yes('WhatsApp')}</td></tr>
          <tr><th scope="row">Hub confirms every record</th><td>-</td><td>${part('Varies')}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Links pack design to recovery</th><td>${no()}</td><td>${no()}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">EPR evidence export</th><td>${no()}</td><td>${part('Varies')}</td><td>${part('Manual')}</td><td class="col-us">${yes('PDF + CSV')}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">${c.name} capabilities are in development. The comparison is with ways of working, not named products.</p>
  </div>
</section>

<section class="section" id="ai">
  <div class="container ai-grid">
    <div>
      <span class="label"><span class="n">06</span>How the AI is used</span>
      <h2>It drafts and checks. People confirm.</h2>
      <p class="lede">AI has four narrow jobs in ${c.name}. Everything that counts toward a brand's ledger is confirmed by a person.</p>
      <div class="dd mt-2">
        <div class="card"><h3>${icon('check')} What it does</h3><ul><li>Drafts pack concepts within a brand's rules.</li><li>Explains the recyclability score in plain words.</li><li>Reads pickup photos and checks them against the stated material.</li><li>Turns WhatsApp messages into structured records.</li></ul></div>
        <div class="card"><h3>${icon('x')} What it never does</h3><ul><li>Invents a weight or a material. A missing weight shows as <em>unavailable</em> and isn't counted.</li><li>Approves a pickup on its own.</li><li>Submits anything to a regulator.</li><li>Presents a score as certified. Scores are estimates until an accredited test confirms them.</li></ul></div>
      </div>
      <p class="mt-2"><a class="arrow-link" href="/demo/#/loop">Log a pickup without a weight in the demo</a></p>
    </div>
    <div class="reveal">
      <div class="mock" role="img" aria-label="Sample exchange: a collector skips the weight, so the record is marked unavailable and not counted.">
        <div class="chat-head"><span class="av">${icon('chat')}</span><span>Loopform<small>Sample exchange</small></span><span class="tag">Sample data</span></div>
        <div class="chat">
          <div class="bubble">Weight in kg?</div>
          <div class="bubble me">scale broke today<span class="meta">14:10</span></div>
          <div class="bubble flag">No weight recorded for <b>DEMO-P117</b>. I won't estimate one from the photo.\nThe record is saved as <b>weight unavailable</b> and won't count toward the ledger. Reply with the weight later to complete it.</div>
          <div class="bubble me">ok<span class="meta">14:11</span></div>
        </div>
      </div>
      <p class="mock-caption">Illustrative exchange on fictional sample data, not live AI output.</p>
    </div>
  </div>
</section>

<section class="section section-white" id="safeguards">
  <div class="container">
    <div class="head"><span class="label"><span class="n">07</span>Safeguards</span><h2>Built so an auditor can follow every kilogram.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('user')}</div><h3>A person confirms every record</h3><p>Pickups count only after the receiving hub confirms them.</p></div>
      <div class="card reveal"><div class="ico">${icon('alert')}</div><h3>Missing stays missing</h3><p>No weight means "unavailable", never an AI guess.</p></div>
      <div class="card reveal"><div class="ico">${icon('eye')}</div><h3>The AI's part is shown</h3><p>Each record shows what the AI checked and how confident it was.</p></div>
      <div class="card reveal"><div class="ico">${icon('scale')}</div><h3>Checks for unusual records</h3><p>A photo of the scale, plus flags for weights out of pattern.</p></div>
      <div class="card reveal"><div class="ico">${icon('history')}</div><h3>Nothing is overwritten</h3><p>Confirmations, rejections and edits are kept as a history.</p></div>
      <div class="card reveal"><div class="ico">${icon('recycle')}</div><h3>Estimates, labelled as estimates</h3><p>No score is presented as a certification.</p></div>
    </div>
    <p class="mt-3"><a class="arrow-link" href="/security/">How we handle data and access</a></p>
  </div>
</section>

<section class="section" id="architecture">
  <div class="container split">
    <div>
      <span class="label"><span class="n">08</span>Technology</span>
      <h2>Designed to run on AWS.</h2>
      <p class="lede">Our proposed architecture uses eight AWS services across five stages: WhatsApp webhooks arrive through Amazon API Gateway, AWS Lambda runs the chat flow, Amazon S3 and DynamoDB store photos and records, and Amazon Bedrock drafts concepts and reads photos.</p>
      <p class="muted">These services are proposed and not yet deployed.</p>
      <a class="arrow-link" href="/technology/">See the full architecture</a>
    </div>
    <div class="grid g-2 reveal">
      ${[['globe', 'Amazon API Gateway', 'WhatsApp webhooks, dashboard API'], ['cpu', 'AWS Lambda', 'Chat flow, validation, confirmed records'], ['database', 'Amazon S3 + DynamoDB', 'Photos, pack files, pickups, ledger'], ['eye', 'Amazon Bedrock', 'Concepts, photo checks, score explanations'], ['lock', 'Amazon Cognito', 'Sign-in and roles'], ['mail', 'Amazon SES + CloudFront', 'Report emails, HTTPS delivery']].map(([i, t, d]) => `<div class="card" style="padding:18px"><div class="ico" style="margin-bottom:12px">${icon(i)}</div><h4 style="margin-bottom:4px">${t}</h4><p class="small muted">${d}</p>${badge('proposed')}</div>`).join('')}
    </div>
  </div>
</section>

<section class="section section-white" id="pricing">
  <div class="container">
    <div class="head center"><span class="label"><span class="n">09</span>Pricing</span><h2>Brands pay. Collectors and hubs use it free.</h2><p class="lede">Proposed prices in USD, excluding taxes. Not yet confirmed.</p></div>
    <div class="plans">
      <div class="plan reveal"><h3>Starter</h3><p class="muted mb-0">One brand getting started.</p><div class="price"><b>$149</b><span>/ month</span></div>${badge('proposed')}<ul><li>${icon('check')}1 brand</li><li>${icon('check')}Up to 10 pack concepts a month</li><li>${icon('check')}EPR Ledger for up to 50 collectors</li></ul><a class="btn btn-line" href="/contact/?plan=starter">Ask about Starter</a></div>
      <div class="plan featured reveal"><span class="ribbon">Multi-brand</span><h3>Growth</h3><p class="muted mb-0">Several brands, more collectors.</p><div class="price"><b>$499</b><span>/ month</span></div>${badge('proposed')}<ul><li>${icon('check')}Up to 5 brands</li><li>${icon('check')}Unlimited concepts</li><li>${icon('check')}Up to 500 collectors</li><li>${icon('check')}PDF and CSV exports</li></ul><a class="btn btn-primary" href="/contact/?plan=growth">Ask about Growth</a></div>
      <div class="plan reveal"><h3>Enterprise</h3><p class="muted mb-0">PROs and multi-brand groups.</p><div class="price"><b>Custom</b></div>${badge('proposed')}<ul><li>${icon('check')}Custom reports</li><li>${icon('check')}Data export to your own systems</li></ul><a class="btn btn-line" href="/contact/?plan=enterprise">Talk to us</a></div>
    </div>
    <p class="center mt-2"><a class="arrow-link" href="/pricing/">Compare plans</a></p>
  </div>
</section>

<section class="section" id="company">
  <div class="container split">
    <div>
      <span class="label"><span class="n">10</span>Company</span>
      <h2>Starting in Nigeria, where the rules just changed.</h2>
      <p class="lede">${c.name} was founded in ${c.foundedYear} to give brands proof of what happens to their packaging. We are building our first version and looking for a pilot with one brand or PRO and one aggregator hub in Lagos.</p>
      <div class="btn-row"><a class="btn btn-line" href="/about/">About ${c.name}</a><a class="arrow-link" href="/about/#team">Meet the team</a></div>
    </div>
    <dl class="dl-facts reveal">
      <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
      <div><dt>First market</dt><dd>${c.firstMarket}</dd></div>
      <div><dt>Stage</dt><dd>Building initial product</dd></div>
      ${c.founders.length ? `<div><dt>${c.founders[0].title}</dt><dd>${c.founders[0].name}</dd></div>` : ''}
      <div><dt>Contact</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd></div>
      ${c.companyLinkedin ? `<div><dt>Company page</dt><dd><a href="${esc(c.companyLinkedin)}" rel="noopener" target="_blank">${esc(c.name)} on LinkedIn</a></dd></div>` : ''}
    </dl>
  </div>
</section>

${c.founders.length ? `<section class="section section-white" id="team">
  <div class="container split">
    <div>
      <span class="label"><span class="n">11</span>Team</span>
      <h2>Who is building ${c.name}.</h2>
      <p class="lede">${c.name} is led by ${c.founders.map((f) => `${f.name}, ${f.title}`).join(', and ')}.</p>
      <div class="btn-row"><a class="btn btn-line" href="/about/#team">Meet the team</a><a class="arrow-link" href="mailto:${c.email}">Email the team</a></div>
    </div>
    <div class="reveal">${founderCards(c)}</div>
  </div>
</section>
` : ''}
${ctaBand()}
`
});
