// Pack illustrations for Pack Studio. Browser- and build-safe (no DOM use).
const COLOURS = { clear: '#cfe8f3', blue: '#b6d9f2', green: '#9fd3a6', white: '#f1f1ee', black: '#2a2d34' };

export function packArt(sku, cfg) {
  if (sku.format === 'sachet') {
    const fill = cfg.material === 'laminate' || cfg.material === 'metpet' ? '#c9ccd6' : '#e9eefc';
    const ink = cfg.colour === 'full' ? '#2b50e8' : cfg.colour === 'medium' ? '#7d93f0' : '#c8d3ff';
    return `<svg viewBox="0 0 80 110" aria-hidden="true"><path d="M10 8h60v94H10z" fill="${fill}" stroke="#0f1630" stroke-width="1.5"/><path d="M10 8h60v10H10zM10 92h60v10H10z" fill="#0f1630" opacity=".12"/><rect x="18" y="32" width="44" height="${cfg.colour === 'low' ? 18 : 40}" rx="4" fill="${ink}"/>${cfg.cap === 'spout' ? '<rect x="34" y="0" width="12" height="10" rx="2" fill="#0f9e98"/>' : ''}</svg>`;
  }
  const body = COLOURS[cfg.colour] || COLOURS.clear;
  const labelFill = { washoff: '#ffffff', print: 'none', paper: '#efe4cc', sleeve: '#2b50e8', none: 'none' }[cfg.label];
  const capFill = { pp: '#0f9e98', alu: '#a9b0bd', pump: '#0f1630', none: 'none' }[cfg.cap];
  const lh = cfg.label === 'sleeve' ? 62 : 26;
  const ly = cfg.label === 'sleeve' ? 34 : 50;
  return `<svg viewBox="0 0 60 110" aria-hidden="true"><path d="M22 14h16v8l8 10v64a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6V32l8-10z" fill="${body}" stroke="#0f1630" stroke-width="1.5"/>${labelFill !== 'none' ? `<rect x="14.8" y="${ly}" width="30.4" height="${lh}" fill="${labelFill}" opacity="${cfg.label === 'sleeve' ? 0.85 : 1}" stroke="#0f1630" stroke-width=".8"/>` : ''}${cfg.label === 'print' ? '<rect x="19" y="56" width="22" height="10" rx="2" fill="#2b50e8" opacity=".7"/>' : ''}${capFill !== 'none' ? `<rect x="20" y="${cfg.cap === 'pump' ? 6 : 6}" width="20" height="9" rx="2" fill="${capFill}"/>${cfg.cap === 'pump' ? '<rect x="27" y="0" width="14" height="6" rx="1.5" fill="#0f1630"/>' : ''}` : ''}</svg>`;
}
