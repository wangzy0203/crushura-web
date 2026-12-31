import { systems, machines, parts, byPos, read } from './catalog.mjs';

export function redirects(origin, csp) {
  const rules = [];
  const send = (pattern, path) => rules.push(`RewriteRule ^${pattern}$ ${origin}${path} [R=301,L,NC,QSD]`);
  function redirectQuery(file, key, value, path) {
    rules.push(`RewriteCond %{QUERY_STRING} (^|&)${key}=${value}(&|$) [NC]`);
    send(file + '\\.html', path);
  }
  // Both the original padded, one-based links and zero-based catalog indexes.
  for (const s of systems) {
    const n = s.category;
    redirectQuery('machine', 'cat', `(?:${n}|0${n + 1})`, s.path);
  }
  for (const m of machines) redirectQuery('machine', 'pos', m.pos.replace(/^0/, '0?'), m.path);
  for (const p of parts) redirectQuery('part', 'code', p.code, p.path);
  send('machine\\.html', byPos('06').path);
  send('part\\.html', parts.find(p => p.code === '03A').path);

  return String.raw`Options -Indexes -MultiViews
DirectoryIndex index.html
ErrorDocument 404 /404.html

<FilesMatch "\.(?:log|jsonl)$">
  <IfModule mod_authz_core.c>
    Require all denied
  </IfModule>
  <IfModule !mod_authz_core.c>
    Order allow,deny
    Deny from all
  </IfModule>
</FilesMatch>

<IfModule mod_headers.c>
  Header always set Content-Security-Policy "${csp}; upgrade-insecure-requests"
  Header always set X-Content-Type-Options "nosniff"
  Header always set X-Frame-Options "SAMEORIGIN"
  Header always set Referrer-Policy "strict-origin"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
  <FilesMatch "\.(?:css|js|webp|png|ico|svg)$">
    Header set Cache-Control "public, max-age=604800"
  </FilesMatch>
  <FilesMatch "\.jpe?g$">
    Header set Cache-Control "public, max-age=604800, no-transform"
  </FilesMatch>
  <FilesMatch "\.pdf$">
    Header set Cache-Control "public, max-age=86400"
  </FilesMatch>
  <FilesMatch "\.(?:html|xml|txt)$">
    Header set Cache-Control "no-cache"
  </FilesMatch>
</IfModule>

RewriteEngine On
RewriteRule (^|/)\.(?!well-known(?:/|$)) - [F,L,NC]
# Only explicit client requests, never internal DirectoryIndex lookups.
RewriteCond %{THE_REQUEST} \s/+index\.html[?\s] [NC]
RewriteRule ^index\.html$ ${origin}/ [R=301,L,QSD,NC]
RewriteCond %{THE_REQUEST} \s/+[^?\s]+/index\.html[?\s] [NC]
RewriteRule ^((?:systems|machines|parts|guides)/[a-z0-9-]+|about|cases|service|dealers|guides|ru|ru/products|ru/contact|es|es/products|es/contact)/index\.html$ ${origin}/$1/ [R=301,L,QSD,NC]
RewriteRule ^((?:systems|machines|parts|guides)/[a-z0-9-]+|about|cases|service|dealers|guides|ru|ru/products|ru/contact|es|es/products|es/contact)$ ${origin}/$1/ [R=301,L,NC]

${rules.join('\n')}

${read('legacy.conf').trim()}

RewriteCond %{HTTP_HOST} !^crushura\.com$ [NC]
RewriteRule ^ ${origin}%{REQUEST_URI} [R=301,L,NE]
RewriteCond %{HTTPS} !=on
RewriteCond %{HTTP:X-Forwarded-Proto} !^https$ [NC]
RewriteRule ^ ${origin}%{REQUEST_URI} [R=301,L,NE]
`;
}
