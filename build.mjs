// Run with node build.mjs. The release date changes only when page content changes.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { systems, machines, parts, stations, byPos, pages, images, schema,
  template, cards, equipment, partSheet, esc } from './src/catalog.mjs';
import { redirects } from './src/redirects.mjs';

const root = fileURLToPath(new URL('./public/', import.meta.url));
const site = 'https://crushura.com';
const lastModified = '2026-12-23';
const measurement = 'G-M94BRSNWEL';
const clarity = 'zxcpbuqcka';
const html = (path) => path.endsWith('/') ? path + 'index.html' : path;
const emit = (file, content) => {
  const target = join(root, file);
  mkdirSync(dirname(target), {recursive:true});
  writeFileSync(target, content);
};
const asset = (file) => file + '?v=' + createHash('sha256').update(readFileSync(join(root,file))).digest('hex').slice(0,10);
const style = asset('/styles.css'), catalog = asset('/catalog-data.js');
const app = asset('/app.js'), analytics = asset('/analytics.js');

const headers = { en: template('header'), ru: template('header-ru'), es: template('header-es') };
const footers = { en: template('footer'), ru: template('footer-ru'), es: template('footer-es') };

const alternates = {
  '/': { en: '/', ru: '/ru/', es: '/es/' },
  '/ru/': { en: '/', ru: '/ru/', es: '/es/' },
  '/es/': { en: '/', ru: '/ru/', es: '/es/' },
  '/products.html': { en: '/products.html', ru: '/ru/products/', es: '/es/products/' },
  '/ru/products/': { en: '/products.html', ru: '/ru/products/', es: '/es/products/' },
  '/es/products/': { en: '/products.html', ru: '/ru/products/', es: '/es/products/' },
  '/contact.html': { en: '/contact.html', ru: '/ru/contact/', es: '/es/contact/' },
  '/ru/contact/': { en: '/contact.html', ru: '/ru/contact/', es: '/es/contact/' },
  '/es/contact/': { en: '/contact.html', ru: '/ru/contact/', es: '/es/contact/' }
};

const guidePaths = [
  '/guides/cd-concrete-recycling-crushing-rebar-separation/',
  '/guides/mn13-mn18-mn22-high-manganese-jaw-cone-liner-selection/',
  '/guides/modular-skid-crushing-station-relocation-wear-kits/',
  '/guides/wear-parts-cost-per-ton-annual-spare-kit-planning/'
];

const guideFaqMap = {
  '/guides/cd-concrete-recycling-crushing-rebar-separation/': schema.FAQPage_guide_cd,
  '/guides/mn13-mn18-mn22-high-manganese-jaw-cone-liner-selection/': schema.FAQPage_guide_mn,
  '/guides/modular-skid-crushing-station-relocation-wear-kits/': schema.FAQPage_guide_modular,
  '/guides/wear-parts-cost-per-ton-annual-spare-kit-planning/': schema.FAQPage_guide_cost
};

const paths = Object.keys(pages).filter(path => !pages[path].robots);
const details = new Map([...systems,...machines,...parts].map(x => [x.path, x]));
assert.deepEqual([paths.length,systems.length,machines.length,parts.length,details.size],[127,6,31,68,105]);
for (const field of ['title','description','h1']) {
  assert.equal(new Set(paths.map(path => pages[path][field])).size,127,field);
}

const csp = [
  "default-src 'self'",
  "script-src 'self' https://www.googletagmanager.com https://www.clarity.ms https://*.clarity.ms",
  "img-src 'self' https://*.google-analytics.com https://*.googletagmanager.com https://www.clarity.ms https://*.clarity.ms https://c.bing.com",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://www.clarity.ms https://*.clarity.ms",
  "object-src 'none'", "form-action 'self'", "base-uri 'none'"
].join('; ');

const localeOf = lang => lang === 'ru' ? 'ru_RU' : lang === 'es' ? 'es_ES' : 'en_US';

function langSwitch(path, lang) {
  const targets = alternates[path] || { en: lang === 'en' ? path : '/', ru: '/ru/', es: '/es/' };
  const label = lang === 'ru' ? 'Язык' : lang === 'es' ? 'Idioma' : 'Language';
  const items = [['en','EN'],['ru','RU'],['es','ES']].map(([code, text]) =>
    `<a href="${targets[code]}" hreflang="${code}"${code === lang ? ' aria-current="true"' : ''}>${text}</a>`
  );
  return `<div class="lang-nav" aria-label="${label}">${items.join('<span>/</span>')}</div>`;
}

function structured(path, item) {
  const meta = pages[path];
  if (meta.robots) return [];
  const lang = meta.lang || 'en';
  const entries = [schema.Organization];
  if (path === '/') entries.push(schema.WebSite);
  if (path === '/ru/' || path === '/es/') {
    entries.push({
      '@context':'https://schema.org','@type':'WebSite',
      '@id':`${site}${path}#website`,name:'CRUSHURA',url:site+path,inLanguage:lang,
      publisher:{'@id':'https://crushura.com/#organization'}
    });
  }
  if (path === '/about/') entries.push(schema.AboutPage);
  if (path === '/service/') entries.push(schema.Service_support);
  if (path === '/dealers/') entries.push(schema.Service_dealers);
  if (path === '/contact.html') entries.push(schema.ContactPage);
  if (path === '/ru/contact/' || path === '/es/contact/') {
    entries.push({
      '@context':'https://schema.org','@type':'ContactPage',
      name:meta.h1,url:site+path,inLanguage:lang,
      mainEntity:{'@id':'https://crushura.com/#organization'}
    });
  }
  if (guidePaths.includes(path)) {
    entries.push({
      '@context':'https://schema.org','@type':'TechArticle',
      headline:meta.h1,description:meta.description,url:site+path,
      image:site+(meta.ogImage || pages['/'].ogImage),
      inLanguage:'en',datePublished:lastModified,dateModified:lastModified,
      author:{'@id':'https://crushura.com/#organization'},
      publisher:{'@id':'https://crushura.com/#organization'},
      mainEntityOfPage:{'@type':'WebPage','@id':site+path}
    });
  }
  if (!['/','/ru/','/es/'].includes(path)) {
    const crumbs = lang === 'ru' ? ['/ru/'] : lang === 'es' ? ['/es/'] : ['/'];
    if (item?.pos) crumbs.push(systems[item.category].path);
    if (item?.code) crumbs.push(byPos(item.pos).path);
    if (guidePaths.includes(path)) crumbs.push('/guides/');
    crumbs.push(path);
    entries.push({
      '@context':'https://schema.org','@type':'BreadcrumbList',
      itemListElement:crumbs.map((key, i) => ({
        '@type':'ListItem', position:i+1,
        name:key === '/' ? 'Home' : key === '/ru/' ? 'Главная' : key === '/es/' ? 'Inicio' : pages[key].h1,
        item:site+key
      }))
    });
  }
  if (path === '/guides/') {
    entries.push({
      '@context':'https://schema.org','@type':'CollectionPage',name:meta.h1,url:site+path,
      mainEntity:{'@type':'ItemList',itemListElement:guidePaths.map((gp,i) => ({
        '@type':'ListItem',position:i+1,name:pages[gp].h1,url:site+gp
      }))}
    });
  }
  if (path === '/cases/') {
    const scenarios = [
      'C&D Concrete Recycling & Demolition Lines',
      'Mobile & Skid-Mounted Highway Crushing Stations',
      'Hard-Rock Quarry & Manufactured Sand Plants',
      'Concrete Batching & Precast Mixing Plants'
    ];
    entries.push({
      '@context':'https://schema.org','@type':'CollectionPage',name:meta.h1,url:site+path,
      mainEntity:{'@type':'ItemList',itemListElement:scenarios.map((name,i) => ({
        '@type':'ListItem',position:i+1,name,url:site+path
      }))}
    });
  }
  if (path === '/ru/products/' || path === '/es/products/') {
    entries.push({
      '@context':'https://schema.org','@type':'CollectionPage',name:meta.h1,url:site+path,inLanguage:lang,
      mainEntity:{'@type':'ItemList',itemListElement:systems.map((s,i) => ({
        '@type':'ListItem',position:i+1,name:s.name,url:site+s.path
      }))}
    });
  }
  const contents = path === '/products.html' ? parts : path === '/applications.html' ? machines :
    item && !item.pos ? stations(item) : null;
  if (contents) entries.push({
    '@context':'https://schema.org','@type':'CollectionPage',name:meta.h1,url:site+path,
    mainEntity:{'@type':'ItemList',itemListElement:contents.map((entry,i) => ({
      '@type':'ListItem',position:i+1,name:entry.name,url:site+entry.path
    }))}
  });
  if (['/', '/contact.html'].includes(path)) entries.push(schema.FAQPage_home_and_contact);
  if (['/materials.html','/factory.html'].includes(path)) entries.push(schema.FAQPage_factory_and_materials);
  if (path === '/service/') entries.push(schema.FAQPage_service);
  if (path === '/dealers/') entries.push(schema.FAQPage_dealers);
  if (guideFaqMap[path]) entries.push(guideFaqMap[path]);
  for (const node of entries) assert.notEqual(node['@type'], 'Product', `Disallowed Product JSON-LD on ${path}`);
  return entries;
}

function head(path, entries) {
  const {title, description, robots, ogImage, lang = 'en'} = pages[path];
  const url = site + path;
  const share = site + (ogImage || pages['/'].ogImage);
  const alt = alternates[path];
  const hreflangs = alt ? [
    `<link rel="alternate" hreflang="en" href="${site}${alt.en}">`,
    `<link rel="alternate" hreflang="ru" href="${site}${alt.ru}">`,
    `<link rel="alternate" hreflang="es" href="${site}${alt.es}">`,
    `<link rel="alternate" hreflang="x-default" href="${site}${alt.en}">`
  ].join('\n') : '';
  const tags = {
    'og:type':guidePaths.includes(path) ? 'article' : 'website',
    'og:site_name':'Crushura','og:locale':localeOf(lang),'og:url':url,
    'og:title':title,'og:description':description,'og:image':share,'og:image:type':'image/jpeg',
    'og:image:width':1200,'og:image:height':630,
    'twitter:card':'summary_large_image','twitter:title':title,
    'twitter:description':description,'twitter:image':share
  };
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="referrer" content="strict-origin">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${robots ? `<meta name="robots" content="${robots}">` : `<link rel="canonical" href="${url}">`}
${hreflangs}
<link rel="alternate" type="text/plain" href="/llms.txt">
${Object.entries(tags).map(([key,value]) => `<meta ${key.startsWith('og:') ? 'property':'name'}="${key}" content="${esc(value)}">`).join('\n')}
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="${style}">
${entries.map(node => `<script type="application/ld+json">${JSON.stringify(node).replaceAll('<','\\u003c')}</script>`).join('\n')}
<script src="${catalog}" defer></script>
<script src="${app}" defer></script>
<script src="${analytics}" data-measurement-id="${measurement}" data-clarity-id="${clarity}" defer></script>
</head>`.replace(/\n\n+/g, '\n');
}

function core(path, tplName) {
  let heading = esc(pages[path].h1);
  if (tplName === 'index') heading = heading.replace('for Heavy','for <br>Heavy').replace('&amp; Mixing','<span class="nowrap">&amp; Mixing</span>');
  if (tplName === 'catalog') heading = heading.replace('36-Page','<span class="nowrap">36-Page</span>');
  return template(tplName).replace('{{heading}}',heading).replace('{{directory}}',() =>
    cards(parts, 'directory') + '\n<a href="/contact.html" class="empty" id="no-results" hidden>No matching part code or name. Clear filters or send a worn-part photo for manual matching.</a>');
}

function sizeImages(markup, dataPage) {
  let count = 0, content = 0;
  return markup.replace(/<img [^>]*>/g, tag => {
    const src = tag.match(/src="([^"]+)"/)[1];
    assert(images[src],src);
    const [width,height] = images[src];
    const logo = src.endsWith('/Crushura.png');
    const eager = logo ? count++ === 0 : content++ === 0 && ['index','machine','part','catalog','factory','applications','about','ru-index','es-index'].includes(dataPage);
    const attributes = tag.slice(0,-1).replace(/ (width|height|loading|decoding)="[^"]*"/g,'').trimEnd();
    return `${attributes} width="${width}" height="${height}"${eager?'':' loading="lazy"'} decoding="async">`;
  });
}

function maskForms(markup) {
  return markup.replace(/<(form|input|select|textarea|button)\b([^>]*)>/gi, (full, tag, attrs) => {
    if (/\bdata-clarity-mask\s*=/i.test(attrs)) return full;
    return `<${tag}${attrs} data-clarity-mask="true">`;
  });
}

for (const path of Object.keys(pages)) {
  const meta = pages[path];
  const lang = meta.lang || 'en';
  const item = details.get(path);
  const tplName = meta.template || (!item ? html(path).slice(1,-5) : item.code ? 'part' : item.pos ? 'machine' : 'system');
  const dataPage = meta.dataPage || (!item ? tplName : item.code ? 'part' : item.pos ? 'machine' : 'system');
  const active = item ? (item.code ? '/products.html' : byPos('06').path) : guidePaths.includes(path) ? '/guides/' : path;
  let nav = headers[lang].replaceAll('{{langSwitch}}', langSwitch(path, lang));
  if (active !== '/') nav = nav.replaceAll(`href="${active}" class=""`, `href="${active}" aria-current="page"`);
  const entries = structured(path, item);
  const faq = entries.find(entry => entry['@type'] === 'FAQPage');
  let main = !item ? core(path, tplName) : item.code ? partSheet(item) : equipment(item);
  if (faq) {
    const answers = faq.mainEntity.map(q =>
      `<details><summary>${esc(q.name)}</summary><p>${esc(q.acceptedAnswer.text)}</p></details>`);
    main = main.replace('</main>',`<div class="wrap faq">\n${answers.join('\n')}\n</div>\n</main>`);
  }
  const body = maskForms(sizeImages([nav, main, footers[lang]].join('\n'), dataPage)).replace(/[ \t]+$/gm, '');
  assert(!/\/(?:machine|part)\.html|\{\{/.test(body),path);
  const unmasked = [...body.matchAll(/<(form|input|select|textarea|button)\b([^>]*)>/gi)].filter(m => !/\bdata-clarity-mask="true"/i.test(m[2]));
  assert.equal(unmasked.length, 0, `Unmasked form control on ${path}`);
  emit(html(path), `${head(path,entries)}\n<body id="top" data-page="${dataPage}">\n${body}\n</body></html>\n`);
}

const urls = paths.map(p => {
  const alt = alternates[p];
  if (!alt) return `  <url><loc>${site}${p}</loc><lastmod>${lastModified}</lastmod></url>`;
  return [
    `  <url>`,
    `    <loc>${site}${p}</loc>`,
    `    <lastmod>${lastModified}</lastmod>`,
    `    <xhtml:link rel="alternate" hreflang="en" href="${site}${alt.en}"/>`,
    `    <xhtml:link rel="alternate" hreflang="ru" href="${site}${alt.ru}"/>`,
    `    <xhtml:link rel="alternate" hreflang="es" href="${site}${alt.es}"/>`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${site}${alt.en}"/>`,
    `  </url>`
  ].join('\n');
});

emit('/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>\n`);
emit('/.htaccess', redirects(site, csp));
const indexNowKey = 'a45202732719ee3aa56b34a6dced138b';
assert.deepEqual(readFileSync(join(root, indexNowKey + '.txt')), Buffer.from(indexNowKey));
const totalHtml = readdirSync(root,{recursive:true}).filter(f=>f.endsWith('.html')).length;
assert.equal(totalHtml,129,`Expected 129 HTML files, got ${totalHtml}`);
console.log('HTML', totalHtml, '· sitemap', paths.length);
