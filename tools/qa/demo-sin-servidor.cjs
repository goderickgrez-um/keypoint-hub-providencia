// Botón «Probar la demostración» cuando el servidor no responde (2.9.6).
// Uso: servir web/ con config.js apuntando a un servidor apagado, por ejemplo
//   window.HUB_CONFIG = { api: "http://127.0.0.1:9" };
// y ejecutar: HUB_URL=http://localhost:8790/ node tools/qa/demo-sin-servidor.cjs
const { chromium } = require('playwright');
const URL = process.env.HUB_URL || 'http://localhost:8790/';
let ok = 0, bad = 0; const check = (c, m) => { console.log((c ? 'OK   ' : 'FALLA') + ' ' + m); c ? ok++ : bad++; };
(async () => {
  const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 390, height: 800 }, bypassCSP: true }), p = await ctx.newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL); await p.waitForSelector('[role=alert]', { timeout: 20000 });
  check(await p.locator('h2', { hasText: 'El sistema no está disponible' }).isVisible(), 'aviso de sistema no disponible');
  check(await p.locator('[data-a="demo-try"]').isVisible(), 'botón «Probar la demostración» visible');
  check(await p.locator('h1', { hasText: 'Reservas del Hub Providencia' }).count() === 1, 'se mantiene el contenido para buscadores');
  // Fila real de recepción guardada sin conexión: no debe tocarse en la demostración
  await p.evaluate(() => localStorage.setItem('hub-queue', JSON.stringify([{ code: 'HUB-00042', at: '2026-12-02T10:00:00Z' }])));
  await p.click('[data-a="demo-try"]'); await p.waitForSelector('[data-a="demo-login"]', { timeout: 20000 });
  check(await p.locator('.demobar').isVisible(), 'barra DEMO visible en el ingreso');
  check(await p.locator('[data-a="demo-login"]').count() > 0, 'cuentas de demostración disponibles');
  await p.click('[data-a="demo-login"][data-v="camila.rojas@ejemplo.cl"]'); await p.waitForSelector('.tabs', { timeout: 15000 });
  check(await p.locator('.demobar').isVisible(), 'barra DEMO visible dentro de la app');
  await p.evaluate(() => location.hash = 'u-reservar'); await p.waitForTimeout(400);
  check(await p.locator('.demobar').isVisible(), 'barra DEMO visible al cambiar de pantalla');
  check(await p.locator('header button.demo[data-a="demo-exit-ask"]').isVisible(), 'el distintivo DEMO del encabezado es un botón');
  await p.evaluate(() => window.scrollTo(0, 600)); await p.click('header button.demo'); await p.waitForSelector('[role=dialog]');
  check(await p.locator('[role=dialog] [data-a="demo-exit"]').isVisible(), 'el distintivo DEMO abre la opción «Volver al sistema»');
  await p.addScriptTag({ path: require.resolve('axe-core') });
  const v = await p.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] })).violations.map(x => x.id));
  check(!v.length, `accesibilidad de la barra y la ventana DEMO (${v.join(', ') || 'sin infracciones'})`);
  await p.click('[role=dialog] [data-a="modal-close"]'); await p.waitForTimeout(300);
  check(!(await p.locator('[role=dialog]').count()) && await p.locator('.demobar').count() === 1, '«Seguir en la demostración» cierra la ventana');
  // Recepción en la demostración: su fila es otra
  await p.evaluate(() => { localStorage.setItem('hub-queue-demo', '[]'); window.dispatchEvent(new Event('online')); }); await p.waitForTimeout(600);
  check(JSON.parse(await p.evaluate(() => localStorage.getItem('hub-queue'))).length === 1, 'la fila real de recepción no se envía a la demostración');
  // Otra pestaña sigue en el sistema real
  const p2 = await ctx.newPage(); await p2.goto(URL); await p2.waitForSelector('[role=alert]', { timeout: 20000 });
  check(!(await p2.locator('.demobar').count()), 'una pestaña nueva abre el sistema real, no la demostración');
  await p2.close();
  // Volver al sistema
  await p.click('[data-a="demo-exit"]'); await p.waitForSelector('[role=alert]', { timeout: 20000 });
  check(!(await p.locator('.demobar').count()) && await p.locator('[data-a="demo-try"]').isVisible(), '«Volver al sistema» regresa al aviso del sistema real');
  // App de recepción: sin botón de demostración
  await p.goto(URL + 'recepcion.html'); await p.waitForSelector('[role=alert]', { timeout: 20000 });
  check(!(await p.locator('[data-a="demo-try"]').count()), 'la app de recepción no ofrece la demostración');
  // Idiomas
  for (const [lang, txt] of [['en', 'Try the demo'], ['pt', 'Experimentar a demonstração']]) {
    await p.evaluate(l => localStorage.setItem('hub-lang', l), lang); await p.goto(URL); await p.waitForSelector('[role=alert]', { timeout: 20000 });
    check(await p.locator('[data-a="demo-try"]', { hasText: txt }).isVisible(), `botón traducido (${lang})`);
  }
  check(!errs.length, `sin errores de JavaScript (${errs.join(' | ') || 'ninguno'})`);
  console.log(`\n${ok} correctas, ${bad} fallas`); await b.close(); process.exit(bad ? 1 : 0);
})();
