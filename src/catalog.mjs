import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

export const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
export const template = name => read(`templates/${name}.html`).trim();
export const pages = JSON.parse(read('pages.json'));
export const schema = JSON.parse(read('schema.json'));
export const images = JSON.parse(read('images.json'));
const data = JSON.parse(read('../public/catalog-data.js').split('const CATALOG = ')[1].trim().slice(0, -1));
export const { machines, parts, categories, lines, groups, pdfs } = data;
export const systems = data.systems.map((slug, category) => ({
  slug, category, path: `/systems/${slug}/`, name: categories[category]
}));
export const byPos = pos => machines.find(m => m.pos === pos);
export const atStation = m => parts.filter(p => p.pos === m.pos);
export const stations = s => machines.filter(m => m.category === s.category);

for (const item of [...machines, ...parts]) {
  const { code, pos, slug, width, height } = item;
  item.path = code ? `/parts/${slug}/` : `/machines/${slug}/`;
  item.src = `/assets/catalog/${code ? 'p' + code : 'm' + pos}.webp`;
  images[item.src] = [width, height];
  if (code) {
    item.category = byPos(pos).category;
    assert.equal(groups[Number(item.group) - 1].category, item.category);
  }
  assert(pages[item.path].imageAlt);
}
const esc = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
export { esc };
const pad = value => String(value).padStart(2, '0');
const link = (item, text = item.name) => `<a href="${item.path}">${esc(text)}</a>`;
const icon = path => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
const out = icon('M5 19L19 5M6 5h13v13');
const image = item => `<img src="${item.src}" alt="${esc(pages[item.path].imageAlt)}">`;
const lineNames = p => groups[Number(p.group) - 1].lines.filter(n => n !== 3).map(n => esc(lines[n])).join(' · ');
const notes = {
  '14A': 'Machine model compatibility confirmed per drawing or worn sample.',
  '28': 'Impeller stage and pump model confirmed per drawing or nameplate.',
  '35': 'Seal assembly structure confirmed per mixer model or worn sample.'
};
const note = p => notes[p.code] ? `<p class="notice">${notes[p.code]}</p>` : '';
const add = (p, label, cls = 'add') =>
  `<button type="button" class="${cls}" data-add="${p.code}" data-label="${label}" aria-pressed="false">${label}</button>`;

export function cards(list, mode = 'station') {
  const directory = mode === 'directory';
  return list.map(p => {
    const m = byPos(p.pos);
    return `<article class="product" data-code="${p.code}">
 <a href="${p.path}" class="shot" aria-label="${esc(p.name)}">${image(p)}</a>
 <div class="info">
  <a href="${p.path}" class="part-title"><span class="code">${p.code}</span> <b>${esc(p.name)}</b></a>
  ${mode === 'station' ? '' : `<a href="${m.path}" class="meta">${esc(m.name)} · p. ${p.pos}</a>`}
  <span class="tag">${esc(directory ? categories[m.category] : p.material || '')}</span>
  ${directory ? '' : note(p)}
 </div>
 <div class="product-actions"><a href="${p.path}" class="view">${directory ? 'View Spec' : 'View Part Sheet →'}</a>
  ${add(p, directory ? '+ Fit-Check' : '+ Add to Fit-Check')}</div>
</article>`;
  }).join('\n');
}

function picker(id, label, items, active) {
  const name = i => esc((i.code || (i.pos ? 'p. ' + i.pos : pad(i.category + 1))) + ' · ' + i.name);
  const options = items.map(i => `<option value="${i.path}"${i === active ? ' selected' : ''}>${name(i)}</option>`);
  return `<label class="pick"><span>${name(active)}</span>${icon('M6 9l6 6 6-6')}
 <select id="switch-${id}" aria-label="${label}">${options.join('')}</select></label>`;
}

export function equipment(item) {
  const isSystem = !item.pos;
  const system = systems[item.category], list = stations(system), m = isSystem ? list[0] : item;
  const products = isSystem ? parts.filter(p => p.category === item.category) : atStation(m);
  const byMachine = 'By Machine (31 Positions)', byCategory = 'By Category (6 Categories)';
  const meta = pages[item.path];
  const selector = `<div class="switch row"><div class="tabs">
 <a href="${m.path}" class="tab" aria-current="${isSystem ? 'false' : 'page'}">${byMachine}</a>
 <a href="${system.path}" class="tab" aria-current="${isSystem ? 'page' : 'false'}">${byCategory}</a></div>
 ${picker('machine', isSystem ? byCategory : byMachine, isSystem ? systems : machines, item)}
</div>`;
  const count = `Representative Parts: ${products.length}`;
  const hero = isSystem ? `<div class="category-head">
 <div class="eye">PRODUCT RANGE · ${pad(item.category + 1)}</div>
 <h1>${esc(meta.h1)}</h1><p>${esc(meta.summary)}</p>
 <div class="station-list">${list.map(s => `<a href="${s.path}">${image(s)}
  <span><span class="mono">p. ${s.pos}</span> ${esc(s.name)}</span></a>`).join('\n')}</div>
</div>` : `<div class="machine-hero">
 <div><div class="eye">EQUIPMENT POSITION · CATALOG p. ${m.pos}</div>
 <h1>${esc(meta.h1)}</h1><p>${esc(meta.description)}</p></div>
 <div class="machine-art blueprint">${image(m)}</div>
 <div class="meta-row"><span>Category: ${link(system)}</span><span>Line: ${lineNames(products[0])}</span><span>${count}</span></div>
</div>`;
  return `<main><div class="wrap">
${selector}
${hero}
<section class="station-parts">
 <h2>${isSystem ? count : 'Replaceable Wear Parts for This Station'}</h2>
 <div class="product-grid ${isSystem ? 'category-grid' : 'station-grid count-' + products.length}">
 ${cards(products, isSystem ? 'system' : 'station')}
 </div>
</section>
<div class="row back-links">
 <a class="link" href="/products.html">${icon('M21 12H3m7-7-7 7 7 7')}Back to All 68 Parts</a>
 <a class="link" href="/downloads/${pdfs[0]}" target="_blank" rel="noopener">Open Full 36-Page Catalog (PDF)${out}</a>
</div></div></main>`;
}

export function partSheet(p) {
  const m = byPos(p.pos), system = systems[m.category], meta = pages[p.path];
  const related = atStation(m).filter(other => other !== p);
  const crumbs = ['<a href="/">Home</a>', '<a href="/products.html">Products</a>', link(system),
    link(m), esc(p.code + ' ' + p.name)].join(' <span>/</span> ');
  const rows = [
    ['Part Category', link(system)],
    ['Equipment Position', link(m, `${m.name} (Catalog p. ${m.pos})`)],
    ['Production Line', lineNames(p)],
    ['Typical Material Family', `<a href="/materials.html">${esc(meta.materialNote)}</a>`],
    ['Fitment Verification', esc(p.check)],
    ['Export Packing', 'ISPM-15 plywood crate with rust-preventive protection (or reinforced steel frame for heavy parts)']
  ];
  return `<main><div class="wrap">
<div class="crumb-row"><div class="crumb">${crumbs}</div>${picker('part', 'CATALOG CODE ' + p.code, parts, p)}</div>
<div class="sheet">
 <div class="sheet-title"><div class="eye">CATALOG CODE ${p.code}</div>
  <h1>${esc(meta.h1)}</h1><p>${esc(meta.description)}</p></div>
 <div class="sheet-image"><div class="part-visual"><span class="mono">Catalog A · p. ${m.pos}</span>${image(p)}</div>
  <a href="${m.path}" class="fits">${image(m)}<div><b>Fits: ${esc(m.name)}</b><span>View all parts for this machine →</span></div></a></div>
 <div class="sheet-spec"><dl class="spec-table">
  ${rows.map(([key,value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`).join('\n  ')}
 </dl>${note(p)}
 <div class="actions"><a href="/contact.html" class="btn primary" data-order="${p.code}">Request Fit-Check Quote${out}</a>
 ${add(p, '+ Add to Inquiry List', 'btn plain')}</div></div>
</div></div>
${template('fit-check')}
${related.length ? `<section class="band wrap related"><h2>Other Wear Parts on This Machine</h2><div class="product-grid">${cards(related)}</div></section>` : ''}
</main>`;
}
