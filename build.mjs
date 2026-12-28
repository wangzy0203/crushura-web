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
const lastModified = '2026-12-21';
const measurement = 'G-M94BRSNWEL';
const html = (path) => path.endsWith('/') ? path + 'index.html' : path;
const emit = (file, content) => {
  const target = join(root, file);
  mkdirSync(dirname(target), {recursive:true});
  writeFileSync(target, content);
};
const asset = (file) => file + '?v=' + createHash('sha256').update(readFileSync(join(root,file))).digest('hex').slice(0,10);
const style = asset('/styles.css'), catalog = asset('/catalog-data.js');
const app = asset('/app.js'), analytics = asset('/analytics.js');
const header = template('header'), footer = template('footer');
const paths = Object.keys(pages).filter(path => !pages[path].robots);
const details = new Map([...systems,...machines,...parts].map(x => [x.path, x]));
assert.deepEqual([paths.length,systems.length,machines.length,parts.length,details.size],[112,6,31,68,105]);
for (const field of ['title','description','h1']) {
  assert.equal(new Set(paths.map(path => pages[path][field])).size,112,field);
}
const claritySources = 'https://www.clarity.ms https://*.clarity.ms';
const csp = [
  "default-src 'self'", "script-src 'self' https://www.googletagmanager.com " + claritySources,
  "img-src 'self' https://*.google-analytics.com https://*.googletagmanager.com " + claritySources + " https://c.bing.com",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com " + claritySources,
  "object-src 'none'", "form-action 'self'", "base-uri 'none'"
].join('; ');

function structured(path, item) {
  if (pages[path].robots) return [];
  const entries = [schema.Organization];
  if (path === '/') entries.push(schema.WebSite);
  if (path === '/contact.html') entries.push(schema.ContactPage);
  if (path !== '/') {
    const crumbs = ['/'];
    if (item?.pos) crumbs.push(systems[item.category].path);
    if (item?.code) crumbs.push(byPos(item.pos).path);
    crumbs.push(path);
    entries.push({
      '@context':'https://schema.org','@type':'BreadcrumbList',
      itemListElement:crumbs.map((key, i) => ({
        '@type':'ListItem', position:i+1, name:key === '/' ? 'Home' : pages[key].h1, item:site+key
      }))
    });
  }
  const contents = path === '/products.html' ? parts : path === '/applications.html' ? machines :
    item && !item.pos ? stations(item) : null;
  if (contents) entries.push({
    '@context':'https://schema.org','@type':'CollectionPage',name:pages[path].h1,url:site+path,
    mainEntity:{'@type':'ItemList',itemListElement:contents.map((entry,i) => ({
      '@type':'ListItem',position:i+1,name:entry.name,url:site+entry.path
    }))}
  });
  if (['/', '/contact.html'].includes(path)) entries.push(schema.FAQPage_home_and_contact);
  if (['/materials.html','/factory.html'].includes(path)) entries.push(schema.FAQPage_factory_and_materials);
  return entries;
}

function head(path, entries) {
  const {title, description, robots, ogImage} = pages[path];
  const url = site + path;
  const share = site + (ogImage || pages['/'].ogImage);
  const tags = {
    'og:type':'website','og:site_name':'Crushura','og:locale':'en_US','og:url':url,
    'og:title':title,'og:description':description,'og:image':share,'og:image:type':'image/jpeg',
    'og:image:width':1200,'og:image:height':630,
    'twitter:card':'summary_large_image','twitter:title':title,
    'twitter:description':description,'twitter:image':share
  };
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="referrer" content="strict-origin">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${robots ? `<meta name="robots" content="${robots}">` : `<link rel="canonical" href="${url}">`}
<link rel="alternate" type="text/plain" href="/llms.txt">
${Object.entries(tags).map(([key,value]) => `<meta ${key.startsWith('og:') ? 'property':'name'}="${key}" content="${esc(value)}">`).join('\n')}
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="${style}">
${entries.map(node => `<script type="application/ld+json">${JSON.stringify(node).replaceAll('<','\\u003c')}</script>`).join('\n')}
<script src="${catalog}" defer></script>
<script src="${app}" defer></script>
<script src="${analytics}" data-measurement-id="${measurement}" defer></script>
</head>`;
}

function core(path, name) {
  let heading = esc(pages[path].h1);
  if (name === 'index') heading = heading.replace('for Heavy','for <br>Heavy').replace('&amp; Mixing','<span class="nowrap">&amp; Mixing</span>');
  if (name === 'catalog') heading = heading.replace('36-Page','<span class="nowrap">36-Page</span>');
  return template(name).replace('{{heading}}',heading).replace('{{directory}}',() =>
    cards(parts, 'directory') + '\n<a href="/contact.html" class="empty" id="no-results" hidden>No matching part code or name. Clear filters or send a worn-part photo for manual matching.</a>');
}

function sizeImages(markup, name) {
  let count = 0, content = 0;
  return markup.replace(/<img [^>]*>/g, tag => {
    const src = tag.match(/src="([^"]+)"/)[1];
    assert(images[src],src);
    const [width,height] = images[src];
    const logo = src.endsWith('/Crushura.png');
    const eager = logo ? count++ === 0 : content++ === 0 && ['index','machine','part','catalog','factory','applications'].includes(name);
    const attributes = tag.slice(0,-1).replace(/ (width|height|loading|decoding)="[^"]*"/g,'').trimEnd();
    return `${attributes} width="${width}" height="${height}"${eager?'':' loading="lazy"'} decoding="async">`;
  });
}

for (const path of Object.keys(pages)) {
  const item = details.get(path);
  const name = !item ? html(path).slice(1,-5) : item.code ? 'part' : item.pos ? 'machine' : 'system';
  const active = item ? item.code ? '/products.html' : byPos('06').path : path;
  const nav = active === '/' ? header : header.replaceAll(`href="${active}" class=""`, `href="${active}" aria-current="page"`);
  const entries = structured(path, item);
  const faq = entries.find(entry => entry['@type'] === 'FAQPage');
  let main = !item ? core(path, name) : item.code ? partSheet(item) : equipment(item);
  if (faq) {
    const answers = faq.mainEntity.map(q =>
      `<details><summary>${esc(q.name)}</summary><p>${esc(q.acceptedAnswer.text)}</p></details>`);
    main = main.replace('</main>',`<div class="wrap faq">\n${answers.join('\n')}\n</div>\n</main>`);
  }
  const body = sizeImages([nav, main, footer].join('\n'),name)
    .replace(/<(form|input|select|textarea|button)(?=[\s>])/g, '<$1 data-clarity-mask="true"')
    .replace(/[ \t]+$/gm, '');
  assert(!/\/(?:machine|part)\.html|\{\{/.test(body),path);
  emit(html(path), `${head(path,entries)}\n<body id="top" data-page="${name}">\n${body}\n</body></html>\n`);
}
const urls = paths.map(p => `  <url><loc>${site}${p}</loc><lastmod>${lastModified}</lastmod></url>`);
emit('/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>\n`);
emit('/.htaccess', redirects(site, csp));
assert.equal(readdirSync(root,{recursive:true}).filter(f=>f.endsWith('.html')).length,114);
console.log('HTML 114 · sitemap',paths.length);
