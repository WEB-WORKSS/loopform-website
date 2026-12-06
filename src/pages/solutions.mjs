import { icon, ctaBand, packMock, ledgerMock, reviewMock, chatPickupMock, exportMock } from '../lib.mjs';

const seg = ({ id, ic, title, who, problem, use, benefit, visual }) => `
<section class="seg" id="${id}" aria-labelledby="${id}-h">
  <div>
    <div class="ico">${icon(ic)}</div>
    <h2 id="${id}-h" style="font-size:clamp(1.6rem,2.8vw,2.3rem)">${title}</h2>
    <dl class="mt-2">
      <div><dt>Who they are</dt><dd>${who}</dd></div>
      <div><dt>The problem</dt><dd>${problem}</dd></div>
      <div><dt>How they would use Loopform</dt><dd>${use}</dd></div>
      <div><dt>The benefit</dt><dd>${benefit}</dd></div>
    </dl>
  </div>
  <div class="reveal">${visual}</div>
</section>`;

export default (c) => ({
  path: '/solutions/',
  title: 'Solutions for brands, PROs, agencies and collectors',
  crumb: 'Solutions',
  description: `How ${c.name} serves beverage and water brands, food and personal-care brands, producer responsibility organisations, packaging design agencies, and the collectors and hubs who use it free.`,
  body: `
<section class="page-hero grid-bg">
  <div class="container">
    <span class="label">Solutions</span>
    <h1>Everyone in the loop, one shared record.</h1>
    <p class="lede">Brands and PROs pay for ${c.name}. Collectors and aggregator hubs use it free, because their records are what make a brand's ledger worth having.</p>
    <div class="btn-row">
      <a class="btn btn-line btn-sm" href="#beverage">Beverage &amp; water</a>
      <a class="btn btn-line btn-sm" href="#fmcg">Food &amp; personal care</a>
      <a class="btn btn-line btn-sm" href="#pros">PROs</a>
      <a class="btn btn-line btn-sm" href="#agencies">Design agencies</a>
      <a class="btn btn-line btn-sm" href="#collectors">Collectors &amp; hubs</a>
    </div>
  </div>
</section>

<div class="container">
  ${seg({ id: 'beverage', ic: 'drop', title: 'Beverage and bottled-water companies',
    who: 'Producers of soft drinks, juices and bottled water.',
    problem: 'They put the most PET on the market and face Nigeria\'s recycled-PET minimums first: 25% from 2028 and 50% from 2030. They will also need to show how much of their PET is recovered.',
    use: 'Redesign bottles in Pack Studio (clear PET, wash-off labels, separable caps) and track recycled content against the targets. Partner with an aggregator hub so PET pickups are logged over WhatsApp and confirmed into the ledger.',
    benefit: 'A pack that is easier to recycle and a recovery figure backed by records.',
    visual: packMock('DEMO-SKU-01', { material: 'pet', colour: 'clear', label: 'washoff', cap: 'pp', recycled: 30 }) })}
  ${seg({ id: 'fmcg', ic: 'sachet', title: 'Food, snack and personal-care brands',
    who: 'Brands selling in sachets, flexible snack packs and personal-care bottles.',
    problem: 'Sachets and multi-layer flexible packs are among the hardest packaging to recycle, so redesigning them matters most, and exporters to the EU face recyclability grades from 2030.',
    use: 'Use Pack Studio to test mono-material films, lighter print and separable closures, and to see the estimated grade change before trials. Track sachet recovery through the hubs collecting it.',
    benefit: 'Redesign decisions grounded in recyclability, not guesswork.',
    visual: packMock('DEMO-SKU-02') })}
  ${seg({ id: 'pros', ic: 'building', title: 'Producer responsibility organisations',
    who: 'Organisations that meet EPR obligations on behalf of member brands.',
    problem: 'They report recovery for many brands at once and need records that can be checked, but recovery partners send totals with no proof behind them.',
    use: 'Onboard collection partners to Loop Line, review flagged records, and report recovery per member brand from the EPR Ledger with PDF and CSV evidence.',
    benefit: 'Member reports built from confirmed, photo-backed records.',
    visual: exportMock() })}
  ${seg({ id: 'agencies', ic: 'palette', title: 'Packaging design agencies',
    who: 'Agencies that design packaging for consumer brands.',
    problem: 'Clients increasingly ask whether a design is recyclable, but that check usually happens after the creative work is done.',
    use: 'Use Pack Studio to generate on-brand options with a recyclability estimate beside each one, and show clients the trade-offs in the first presentation.',
    benefit: 'Recyclable options presented early, with the reasoning attached.',
    visual: packMock('DEMO-SKU-03') })}
  ${seg({ id: 'collectors', ic: 'users', title: 'Waste collectors and aggregator hubs',
    who: 'Waste pickers, aggregators and recyclers who collect and sort plastic.',
    problem: 'Their work keeps plastic out of drains and landfills, but it is paid in cash and recorded on paper, so brands can\'t count it.',
    use: 'Log pickups over WhatsApp with no app to install. Hubs confirm drop-offs in one tap, and collectors get a receipt and a running monthly total. Free to use.',
    benefit: 'A record of their work that brands and PROs can rely on. Payout partnerships are on our roadmap.',
    visual: chatPickupMock() })}
</div>

<section class="section-tight">
  <div class="container"><p class="notice neutral">${icon('info')}<span>${c.name} is in development. These descriptions show how each group is expected to use the product during pilots. Collectors and hubs can <a class="text-link" href="/contact/?plan=hub">register interest now</a>.</span></p></div>
</section>

${ctaBand()}
`
});
