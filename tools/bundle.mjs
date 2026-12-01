import { fileURLToPath } from 'node:url';
// Construye el sitio estático en web/ (GitHub Pages o el servidor) y la demo de un solo archivo en dist/.
// Uso: npm run build
import { build, transform } from 'esbuild';
import { readFile, writeFile, mkdir, cp, rm } from 'node:fs/promises';

const root = fileURLToPath(new URL('..', import.meta.url)), P = f => root + f;
const VERSION = new Date().toISOString().slice(0, 16).replace(/\D/g, ''); // sello de compilación (caché del navegador)
const APP_VERSION = JSON.parse(await readFile(P('package.json'), 'utf8')).version; // versión de la aplicación: una sola fuente, package.json
await rm(P('web'), { recursive: true, force: true });
await mkdir(P('web/assets'), { recursive: true }); await mkdir(P('dist'), { recursive: true });

const app = (await build({ entryPoints: [P('src/ui/app.js')], bundle: true, format: 'iife', minify: true, target: 'es2020', write: false, legalComments: 'none', define: { __APP_VERSION__: JSON.stringify(APP_VERSION) } })).outputFiles[0].text;
// vendor.js: generador de QR (lo usa todo el mundo). jsqr.js: lector de QR con cámara, se carga solo al abrir la cámara.
const vendor = (await transform(await readFile(P('vendor/qrcode.js'), 'utf8'), { minify: true, target: 'es2020' })).code;
const jsqr = (await transform(await readFile(P('vendor/jsQR.js'), 'utf8'), { minify: true, target: 'es2020' })).code;
const css = (await transform(await readFile(P('src/ui/styles.css'), 'utf8'), { loader: 'css', minify: true })).code;
await writeFile(P('web/app.js'), app); await writeFile(P('web/vendor.js'), vendor); await writeFile(P('web/jsqr.js'), jsqr); await writeFile(P('web/styles.css'), css);
await cp(P('assets'), P('web/assets'), { recursive: true });

// Política de seguridad de contenido para GitHub Pages: permite conectarse solo al servidor indicado en config.web.js.
const cfgTxt = await readFile(P('config.web.js'), 'utf8'), apiOrigin = (() => { const m = /^\s*window\.HUB_CONFIG\s*=\s*(?:\{[^}]*api\s*:\s*)?["']([^"']+)["']/m.exec(cfgTxt); try { return m ? new URL(m[1]).origin : ''; } catch { return ''; } })();
const CSP = `default-src 'self'; script-src 'self' https://accounts.google.com; style-src 'self' 'unsafe-inline' https://accounts.google.com; img-src 'self' data: blob: ${apiOrigin} https://*.googleusercontent.com; connect-src 'self' ${apiOrigin} https://accounts.google.com; frame-src https://accounts.google.com; worker-src 'self'; media-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'`.replace('  ', ' ');
// ---- Posicionamiento (SEO): datos en seo.config.json
const SEO = JSON.parse(await readFile(P('seo.config.json'), 'utf8')), SITE = SEO.url.replace(/\/?$/, '/');
const h = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const LD = JSON.stringify({ '@context': 'https://schema.org', '@graph': [
  { '@type': 'WebApplication', '@id': SITE + '#app', name: 'Keypoint Hub Providencia', url: SITE, description: SEO.description, inLanguage: ['es-CL', 'en', 'pt'], applicationCategory: 'BusinessApplication', operatingSystem: 'Web, Android, iOS',
    image: SITE + 'assets/og.jpg', softwareVersion: APP_VERSION, isAccessibleForFree: true, author: { '@id': SITE + '#keypoint' }, about: { '@id': SITE + '#hub' } },
  { '@type': 'Organization', '@id': SITE + '#keypoint', name: 'KeyPoint Systems', slogan: 'Entregando soluciones, no funciones.', email: 'keypoint.systems.um@gmail.com', logo: SITE + 'assets/og.jpg' },
  { '@type': 'Place', '@id': SITE + '#hub', name: 'Hub Providencia', description: 'Espacio de cowork, salas de reuniones, sala gaming y laboratorios de fabricación (impresión 3D, corte láser y textil) en Providencia.',
    address: { '@type': 'PostalAddress', addressLocality: 'Providencia', addressRegion: 'Región Metropolitana', addressCountry: 'CL' } }] }).replace(/</g, '\\u003c');
const head = (title, { seo = false, noindex = false } = {}) => `<title>${h(title)}</title>
<meta name="description" content="${h(SEO.description)}">
${noindex ? '<meta name="robots" content="noindex, nofollow">' : `<meta name="robots" content="index, follow, max-image-preview:large"><link rel="canonical" href="${SITE}">`}
${seo ? `<meta property="og:type" content="website"><meta property="og:site_name" content="Hub Providencia"><meta property="og:locale" content="es_CL"><meta property="og:url" content="${SITE}">
<meta property="og:title" content="${h(title)}"><meta property="og:description" content="${h(SEO.description)}">
<meta property="og:image" content="${SITE}assets/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Keybot, la mascota de KeyPoint Systems, junto al logo del Hub Providencia y un código QR para reservar">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${h(title)}"><meta name="twitter:description" content="${h(SEO.description)}"><meta name="twitter:image" content="${SITE}assets/og.jpg">
${SEO.google_site_verification ? `<meta name="google-site-verification" content="${h(SEO.google_site_verification)}">` : ''}${SEO.bing_site_verification ? `<meta name="msvalidate.01" content="${h(SEO.bing_site_verification)}">` : ''}
<script type="application/ld+json">${LD}</script>` : ''}${apiOrigin ? `<link rel="preconnect" href="${apiOrigin}" crossorigin>` : ''}`;
/** Contenido inicial que ven los buscadores y quien abre la página antes de que cargue la app (la app lo reemplaza). */
const landing = `<main class="wrap"><div class="login stack">
<div class="stack c" style="align-items:center;gap:6px"><img class="logo" src="assets/logo.png" alt="Logo del Hub Providencia" width="96" height="96"><h1>Reservas del Hub Providencia</h1><p class="mu">Cowork, salas, sala gaming y laboratorios desde tu celular.</p></div>
<section class="card stack"><h2 style="margin:0;font-size:1.05rem">Qué puedes hacer en el Hub Providencia</h2><ul class="sm" style="margin:0;padding-left:1.2em;display:grid;gap:4px">
<li>Trabajar en el cowork libre del piso 1, sin reserva.</li><li>Reservar salas de reuniones y computadores de la sala gaming por hora.</li>
<li>Usar los laboratorios de impresión 3D, corte láser y textil, con certificación.</li><li>Participar en charlas, certificaciones y ferias de emprendimiento.</li></ul>
<p>Crea tu cuenta con tu RUT y tu correo, y entra al Hub mostrando tu código QR en recepción.</p>
<p><a class="btn block" href="#u-reg">Crear cuenta</a></p><p class="c"><a href="#u-login">Ya tengo cuenta: ingresar</a></p></section>
<noscript><p class="card">Para reservar necesitas activar JavaScript en tu navegador.</p></noscript>
<p class="sm mu c">Keypoint Hub Providencia ${APP_VERSION} · Diseñada por KeyPoint Systems con herramientas de IA</p></div></main>`;
const page = (title, manifest, start, opts = {}) => `<!doctype html>
<html lang="es-CL"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
${head(title, opts)}
<meta http-equiv="Content-Security-Policy" content="${CSP}"><meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="theme-color" content="#0E7C86"><link rel="manifest" href="${manifest}"><link rel="icon" href="assets/favicon.png"><link rel="apple-touch-icon" href="assets/icon-192.png">
<link rel="stylesheet" href="styles.css?v=${VERSION}"></head>
<body${start ? ` data-start="${start}"` : ''}><div id="app">${opts.seo ? landing : ''}</div>
<script src="config.js?v=${VERSION}"></script><script src="vendor.js?v=${VERSION}"></script><script src="app.js?v=${VERSION}"></script></body></html>`;
await writeFile(P('web/index.html'), page(SEO.title, 'manifest.webmanifest', null, { seo: true }));
await writeFile(P('web/recepcion.html'), page('Recepción · Hub Providencia', 'recepcion.webmanifest', 'a-scan', { noindex: true }));
// Mapa del sitio y robots. En GitHub Pages de proyecto, robots.txt no queda en la raíz del dominio: el mapa del sitio
// se envía en Google Search Console (ver LEEME.txt).
const today = new Date().toISOString().slice(0, 10);
await writeFile(P('web/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${SITE}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>\n</urlset>\n`);
await writeFile(P('web/robots.txt'), `User-agent: *\nAllow: /\nDisallow: /recepcion.html\nSitemap: ${SITE}sitemap.xml\n`);
await cp(P('config.web.js'), P('web/config.js')); // se edita en la raíz del repositorio (ver LEEME.txt)
const mf = (name, short, start) => JSON.stringify({ name, short_name: short, start_url: start, scope: './', display: 'standalone', background_color: '#F5F5F7', theme_color: '#0E7C86', lang: 'es-CL',
  icons: [{ src: 'assets/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'assets/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }] }, null, 2);
await writeFile(P('web/manifest.webmanifest'), mf('Keypoint Hub Providencia', 'Hub Providencia', './'));
await writeFile(P('web/recepcion.webmanifest'), mf('Recepción Hub Providencia', 'Recepción Hub', './recepcion.html#a-scan'));
await writeFile(P('web/sw.js'), `// Guarda la app para que abra sin conexión (recepción sigue registrando entradas y las sincroniza después).
const CACHE = 'hub-${VERSION}', FILES = ['./', 'index.html', 'recepcion.html', 'app.js?v=${VERSION}', 'vendor.js?v=${VERSION}', 'jsqr.js?v=${VERSION}', 'styles.css?v=${VERSION}', 'config.js?v=${VERSION}', 'assets/logo.png', 'assets/favicon.png', 'assets/icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/api/')) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: false }).then(r => r || caches.match('index.html')))); });
`);
await writeFile(P('web/.nojekyll'), '');

// Demo en un solo archivo: se abre con doble clic, sin servidor ni internet.
const logo = 'data:image/png;base64,' + (await readFile(P('assets/logo.png'))).toString('base64');
const esc = s => s.replace(/<\/script/gi, '<\\/script');
await writeFile(P('dist/keypoint-hub-demo.html'), `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Keypoint Hub Providencia</title><meta name="theme-color" content="#FFFFFF"><link rel="icon" href="${logo}"><style>${css}</style></head>
<body><div id="app"></div><script>window.HUB_CONFIG=null;window.HUB_LOGO=${JSON.stringify(logo)};</script><script>${esc(vendor)}</script><script>${esc(jsqr)}</script><script>${esc(app)}</script></body></html>`);
console.log('web/ y dist/keypoint-hub-demo.html listos', { app: app.length, vendor: vendor.length, css: css.length });
