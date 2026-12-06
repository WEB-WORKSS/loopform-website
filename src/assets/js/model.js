// Loopform demo model. SAMPLE DATA ONLY.
// Products, brands, collectors, hubs, weights and "placed on market" figures are
// fictional. The recyclability rules are simplified illustrative rules written
// for this demo. They are not RecyClass, not an accredited method, and not a
// certification. Shared by the in-browser demo (/demo) and the build (visuals).

/* ---------------- Pack Studio ---------------- */

// Each option: s = recyclability points deducted (material sets the base),
// g = grams of plastic added, nonPlastic = grams of non-plastic material.
export const FORMATS = {
  bottle: {
    label: 'Rigid bottle',
    controls: {
      material: { label: 'Body material', options: {
        pet:  { label: 'PET', base: 100, factor: 1.0 },
        hdpe: { label: 'HDPE', base: 100, factor: 1.25 },
        pp:   { label: 'PP', base: 95, factor: 1.2 }
      } },
      colour: { label: 'Colour', options: {
        clear:  { label: 'Clear', s: 0 },
        blue:   { label: 'Light blue tint', s: 3 },
        green:  { label: 'Green tint', s: 15, why: 'Coloured plastic has fewer resale uses than clear' },
        white:  { label: 'Opaque white', s: 25, why: 'Opaque fillers lower the value of recycled flake' },
        black:  { label: 'Black (carbon pigment)', s: 45, why: 'Carbon-black plastic is hard for optical sorters to detect' }
      } },
      label: { label: 'Label', options: {
        washoff: { label: 'PP label, wash-off adhesive', s: 0, g: 0.8 },
        print:   { label: 'Direct print on bottle', s: 5, g: 0 },
        paper:   { label: 'Paper label, permanent glue', s: 10, g: 0, nonPlastic: 1.0, why: 'Paper and glue contaminate the recycled plastic' },
        sleeve:  { label: 'Full-body PET-G shrink sleeve', s: 22, g: 3.0, why: 'Full-body sleeves can stop sorters reading the bottle material' },
        none:    { label: 'No label', s: 0, g: 0 }
      } },
      cap: { label: 'Closure', options: {
        pp:    { label: 'PP or HDPE cap', s: 0, g: 2.2 },
        alu:   { label: 'Aluminium cap', s: 8, g: 0, nonPlastic: 1.6, why: 'Metal caps must be separated from the plastic' },
        pump:  { label: 'Pump with metal spring', s: 15, g: 4.5, nonPlastic: 0.6, why: 'Metal springs in pumps contaminate the plastic stream' },
        none:  { label: 'No closure', s: 0, g: 0 }
      } }
    }
  },
  sachet: {
    label: 'Flexible sachet',
    controls: {
      material: { label: 'Film structure', options: {
        laminate: { label: 'PET / aluminium / PE laminate', base: 15, factor: 1.0 },
        metpet:   { label: 'Metallised PET / PE', base: 25, factor: 0.95 },
        monope:   { label: 'Mono-material PE', base: 85, factor: 1.1 },
        monopp:   { label: 'Mono-material PP', base: 80, factor: 1.05 }
      } },
      colour: { label: 'Print coverage', options: {
        low:    { label: 'Low coverage', s: 0 },
        medium: { label: 'Medium coverage', s: 3 },
        full:   { label: 'Full coverage, metallic inks', s: 10, why: 'Heavy and metallic inks discolour the recycled film' }
      } },
      label: { label: 'Barrier layer', options: {
        none: { label: 'No extra barrier', s: 0, g: 0 },
        evoh: { label: 'Thin EVOH barrier', s: 3, g: 0.05 },
        pvdc: { label: 'PVDC coating', s: 20, g: 0.08, why: 'PVDC coatings are a known contaminant in film recycling' }
      } },
      cap: { label: 'Opening', options: {
        notch: { label: 'Tear notch', s: 0, g: 0 },
        spout: { label: 'PP spout', s: 4, g: 1.2 }
      } }
    }
  }
};

export const SKUS = [
  { id: 'DEMO-SKU-01', name: 'Brightwater 75cl bottle', brand: 'Brightwater Beverages', format: 'bottle', bodyGrams: 28, singleUsePET: true,
    start: { material: 'pet', colour: 'green', label: 'sleeve', cap: 'alu', recycled: 10 } },
  { id: 'DEMO-SKU-02', name: 'Morningfield 40g detergent sachet', brand: 'Morningfield Home', format: 'sachet', bodyGrams: 2.4, singleUsePET: false,
    start: { material: 'laminate', colour: 'full', label: 'none', cap: 'notch', recycled: 0 } },
  { id: 'DEMO-SKU-03', name: 'Crestline 500ml shampoo bottle', brand: 'Crestline Care', format: 'bottle', bodyGrams: 34, singleUsePET: false,
    start: { material: 'hdpe', colour: 'black', label: 'paper', cap: 'pump', recycled: 0 } }
];

export const MAX_RECYCLED = { bottle: 100, sachet: 30 };

export function gradeFor(score) {
  if (score >= 95) return { grade: 'A', key: 'a' };
  if (score >= 80) return { grade: 'B', key: 'b' };
  if (score >= 70) return { grade: 'C', key: 'c' };
  return { grade: 'Below C', key: 'x' };
}

/** Score one pack configuration. Returns an estimate, never a certification. */
export function scorePack(sku, cfg) {
  const f = FORMATS[sku.format];
  const mat = f.controls.material.options[cfg.material];
  let score = mat.base;
  const notes = [];
  let plastic = sku.bodyGrams * mat.factor;
  let nonPlastic = 0;
  for (const key of ['colour', 'label', 'cap']) {
    const o = f.controls[key].options[cfg[key]];
    score -= o.s || 0;
    plastic += o.g || 0;
    nonPlastic += o.nonPlastic || 0;
    if (o.why) notes.push(o.why);
  }
  if (mat.base < 50) notes.unshift('Mixed-material laminates cannot be separated in mechanical recycling');
  score = Math.max(0, Math.min(100, Math.round(score)));
  const rc = Math.min(cfg.recycled, MAX_RECYCLED[sku.format]) / 100;
  const g = gradeFor(score);
  return {
    score, ...g,
    plasticGrams: Math.round(plastic * 10) / 10,
    virginGrams: Math.round(plastic * (1 - rc) * 10) / 10,
    nonPlasticGrams: Math.round(nonPlastic * 10) / 10,
    recycled: Math.round(rc * 100),
    notes,
    eu2030: score >= 70,
    eu2038: score >= 80,
    ng2028: sku.singleUsePET && cfg.material === 'pet' ? rc >= 0.25 : null,
    ng2030: sku.singleUsePET && cfg.material === 'pet' ? rc >= 0.5 : null
  };
}

/** Single changes that would raise the estimate, best first. */
export function suggestions(sku, cfg, limit = 3) {
  const f = FORMATS[sku.format];
  const now = scorePack(sku, cfg).score;
  const out = [];
  for (const [key, ctl] of Object.entries(f.controls)) {
    for (const [val, o] of Object.entries(ctl.options)) {
      if (val === cfg[key]) continue;
      const next = { ...cfg, [key]: val };
      const r = scorePack(sku, next);
      if (r.score > now) out.push({ key, val, label: `${ctl.label}: ${o.label}`, from: now, to: r.score, grade: r.grade });
    }
  }
  return out.sort((a, b) => b.to - a.to).slice(0, limit);
}

/* ---------------- Loop Line + EPR Ledger ---------------- */

export const MATERIALS = {
  pet:    { label: 'PET bottles' },
  hdpe:   { label: 'HDPE' },
  sachet: { label: 'Sachets' },
  mixed:  { label: 'Mixed' }
};

export const HUBS = {
  NFY: { name: 'Northfield Yard', area: 'Lagos mainland' },
  HRH: { name: 'Harbour Road Hub', area: 'Lagos Island' },
  PLD: { name: 'Palmline Depot', area: 'Lagos west' }
};

export const MONTHS = { '2026-10': 'October 2026', '2026-11': 'November 2026' };

// Sample "placed on the market" figures for one fictional brand, kg per month.
export const PLACED = {
  brand: 'Brightwater Beverages',
  kg: { pet: 2400, hdpe: 600, sachet: 900, mixed: 0 }
};

// status: confirmed | pending | flagged | rejected. kg null = weight not given.
// ai: confidence that the photo matches the stated material.
export const PICKUPS = [
  { id: 'DEMO-P101', month: '2026-10', day: 3,  collector: 'DEMO-C01', hub: 'NFY', material: 'pet',    kg: 42.5, ai: 'high', status: 'confirmed' },
  { id: 'DEMO-P102', month: '2026-10', day: 5,  collector: 'DEMO-C02', hub: 'NFY', material: 'pet',    kg: 38.0, ai: 'high', status: 'confirmed' },
  { id: 'DEMO-P103', month: '2026-10', day: 8,  collector: 'DEMO-C03', hub: 'HRH', material: 'hdpe',   kg: 21.2, ai: 'high', status: 'confirmed' },
  { id: 'DEMO-P104', month: '2026-10', day: 11, collector: 'DEMO-C04', hub: 'PLD', material: 'sachet', kg: 16.8, ai: 'high', status: 'confirmed' },
  { id: 'DEMO-P105', month: '2026-10', day: 14, collector: 'DEMO-C01', hub: 'NFY', material: 'pet',    kg: 55.1, ai: 'high', status: 'confirmed' },
  { id: 'DEMO-P106', month: '2026-10', day: 17, collector: 'DEMO-C05', hub: 'HRH', material: 'mixed',  kg: 30.4, ai: 'high', status: 'confirmed' },
  { id: 'DEMO-P107', month: '2026-10', day: 20, collector: 'DEMO-C02', hub: 'PLD', material: 'pet',    kg: 61.0, ai: 'low',  status: 'rejected', note: 'Photo showed sachets, not PET bottles. Rejected by hub.' },
  { id: 'DEMO-P108', month: '2026-10', day: 24, collector: 'DEMO-C06', hub: 'NFY', material: 'hdpe',   kg: 18.9, ai: 'high', status: 'confirmed' },
  { id: 'DEMO-P109', month: '2026-10', day: 28, collector: 'DEMO-C03', hub: 'HRH', material: 'pet',    kg: 47.3, ai: 'high', status: 'confirmed' },
  { id: 'DEMO-P110', month: '2026-10', day: 30, collector: 'DEMO-C04', hub: 'PLD', material: 'sachet', kg: 12.6, ai: 'high', status: 'confirmed' },
  { id: 'DEMO-P111', month: '2026-11', day: 2,  collector: 'DEMO-C01', hub: 'NFY', material: 'pet',    kg: 49.8, ai: 'high', status: 'confirmed' },
  { id: 'DEMO-P112', month: '2026-11', day: 4,  collector: 'DEMO-C05', hub: 'HRH', material: 'hdpe',   kg: 24.5, ai: 'high', status: 'confirmed' },
  { id: 'DEMO-P113', month: '2026-11', day: 7,  collector: 'DEMO-C02', hub: 'NFY', material: 'pet',    kg: 36.2, ai: 'high', status: 'pending' },
  { id: 'DEMO-P114', month: '2026-11', day: 9,  collector: 'DEMO-C06', hub: 'PLD', material: 'sachet', kg: 14.1, ai: 'high', status: 'confirmed' },
  { id: 'DEMO-P115', month: '2026-11', day: 12, collector: 'DEMO-C03', hub: 'HRH', material: 'pet',    kg: 88.0, ai: 'low',  status: 'flagged', note: 'Weight is unusually high for this collector. Sent for review.' },
  { id: 'DEMO-P116', month: '2026-11', day: 15, collector: 'DEMO-C04', hub: 'PLD', material: 'mixed',  kg: 27.7, ai: 'high', status: 'pending' },
  { id: 'DEMO-P117', month: '2026-11', day: 18, collector: 'DEMO-C07', hub: 'NFY', material: 'pet',    kg: null, ai: 'high', status: 'pending', note: 'No weight given. Shown as unavailable and not counted.' },
  { id: 'DEMO-P118', month: '2026-11', day: 21, collector: 'DEMO-C01', hub: 'NFY', material: 'pet',    kg: 52.4, ai: 'high', status: 'confirmed' },
  { id: 'DEMO-P119', month: '2026-11', day: 24, collector: 'DEMO-C05', hub: 'HRH', material: 'sachet', kg: 19.3, ai: 'low',  status: 'flagged', note: 'Photo looks like mixed plastic, not sachets. Sent for review.' },
  { id: 'DEMO-P120', month: '2026-11', day: 27, collector: 'DEMO-C06', hub: 'PLD', material: 'hdpe',   kg: 20.6, ai: 'high', status: 'confirmed' }
];

export const STATUS_LABEL = { confirmed: 'Confirmed', pending: 'Awaiting hub', flagged: 'Needs review', rejected: 'Rejected' };

/** Only confirmed records with a weight count toward the ledger. */
export const counts = (p) => p.status === 'confirmed' && typeof p.kg === 'number';

export function ledgerTotals(list) {
  const by = { pet: 0, hdpe: 0, sachet: 0, mixed: 0 };
  for (const p of list) if (counts(p)) by[p.material] += p.kg;
  const total = Object.values(by).reduce((a, b) => a + b, 0);
  return { by, total: Math.round(total * 10) / 10 };
}

export const fmtKg = (n) => (n === null || n === undefined ? 'Unavailable' : `${(Math.round(n * 10) / 10).toLocaleString('en-NG', { maximumFractionDigits: 1 })} kg`);
