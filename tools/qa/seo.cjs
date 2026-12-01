// SEO 2.9.4: metadatos, datos estructurados, contenido sin JavaScript, servidor apagado, tarjeta del Hub en 3 idiomas y lector de QR bajo demanda.
// HUB_PROD_URL: web/ con config.js apuntando a un servidor (puede estar apagado). HUB_URL: web/ en modo demo.
const { chromium } = require('playwright');
let okN = 0, failN = 0; const ok = (c, m) => { console.log((c ? 'OK  ' : 'FALLA ') + m); c ? okN++ : failN++; };
(async () => {
  const b = await chromium.launch(), errs = [];
  // a) Sin JavaScript (lo que lee un buscador que no ejecuta JS o una red social)
  let c = await b.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } }), p = await c.newPage();
  await p.goto('' + (process.env.HUB_PROD_URL || 'http://localhost:8771/') + ''); const h1 = await p.textContent('h1'), lis = await p.$$eval('main li', a => a.length);
  ok(/Reservas del Hub Providencia/.test(h1) && lis === 4, 'sin JavaScript se ve el título y qué ofrece el Hub');
  const meta = await p.evaluate(() => ({ t: document.title, d: document.querySelector('meta[name=description]').content, can: document.querySelector('link[rel=canonical]')?.href, og: document.querySelector('meta[property="og:image"]')?.content, lang: document.documentElement.lang, ld: JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent) }));
  ok(meta.t.length <= 60 && meta.d.length >= 120 && meta.d.length <= 160, `título (${meta.t.length} car.) y descripción (${meta.d.length} car.) en rango`);
  ok(meta.can === 'https://goderickgrez-um.github.io/keypoint-hub-providencia/' && /assets\/og\.jpg$/.test(meta.og) && meta.lang === 'es-CL', 'canónica, imagen para redes e idioma es-CL');
  ok(meta.ld['@graph'].map(x => x['@type']).join() === 'WebApplication,Organization,Place', 'datos estructurados: WebApplication, Organization (KeyPoint Systems) y Place (Hub Providencia)');
  await p.screenshot({ path: 'seo-sinjs.png', fullPage: true }); await c.close();
  // b) Con JS y el servidor apagado (lo que vería Google si el PC del Hub está apagado)
  c = await b.newContext({ viewport: { width: 390, height: 844 } }); p = await c.newPage(); p.on('pageerror', e => errs.push(e.message));
  await p.goto('' + (process.env.HUB_PROD_URL || 'http://localhost:8771/') + ''); await p.waitForSelector('[role="alert"]', { timeout: 30000 });
  ok(/Reservas del Hub Providencia/.test(await p.textContent('h1')) && /no está disponible/.test(await p.textContent('[role="alert"]')) && !(await p.$('a.btn.block')), 'servidor apagado: sigue el contenido del Hub, con el aviso arriba y sin botones que no funcionan');
  await p.screenshot({ path: 'seo-sinservidor.png', fullPage: true }); await c.close();
  // c) Ingreso con la tarjeta del Hub en tres idiomas
  for (const [L, rx] of [['es', /Qué puedes hacer/], ['en', /What you can do/], ['pt', /O que você pode fazer/]]) {
    c = await b.newContext({ viewport: { width: 390, height: 844 } }); await c.addInitScript(l => localStorage.setItem('hub-lang', l), L); p = await c.newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.goto('' + (process.env.HUB_URL || 'http://localhost:8772/') + ''); await p.waitForSelector('.login [data-a="login"]'); await p.waitForTimeout(400);
    ok(rx.test(await p.textContent('main')) && (await p.$$eval('main section li', a => a.length)) === 4, `ingreso: tarjeta del Hub en ${L}`);
    if (L === 'es') { await p.screenshot({ path: 'seo-ingreso.png', fullPage: true });
      ok(!(await p.evaluate(() => !!window.jsQR)), 'el lector de QR no se descarga al entrar');
      await p.click('[data-a="demo-login"][data-v="marta.pizarro@ejemplo.cl"]'); await p.waitForTimeout(900); await p.evaluate(() => location.hash = 'a-scan'); await p.waitForTimeout(500);
      await p.click('[data-a="scan-cam"]'); await p.waitForFunction(() => !!window.jsQR, null, { timeout: 8000 }).catch(() => {});
      ok(await p.evaluate(() => typeof window.jsQR === 'function'), 'al abrir la cámara se carga el lector de QR');
      ok(await p.evaluate(() => [...document.scripts].some(s => /jsqr\.js\?v=\d+/.test(s.src))), 'el lector se pide con el mismo sello de versión (caché correcta)'); }
    await c.close();
  }
  ok(!errs.length, 'sin errores de JavaScript' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ') : ''));
  console.log(`${okN} correctas, ${failN} fallas`); await b.close();
})();
