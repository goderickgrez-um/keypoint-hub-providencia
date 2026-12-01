// Reinicio y apagado de PostgreSQL con el servidor encendido: el servidor sigue vivo, responde 503 claro,
// la memoria no se adelanta a la base y vuelve a guardar cuando la base regresa.
// SOLO con una base de prueba (npm run db:init -- --demo) y el servidor en HUB_API. Reinicia y apaga PostgreSQL.
// Comandos por defecto para Linux (pg_ctlcluster); en otro sistema se cambian con PG_RESTART, PG_STOP, PG_START y PG_QUERY.
import { execFileSync } from 'node:child_process';
const B = process.env.HUB_API || 'http://localhost:8080', sh = c => execFileSync('bash', ['-c', c]).toString().trim();
const PG = { restart: process.env.PG_RESTART || 'pg_ctlcluster 16 main restart', stop: process.env.PG_STOP || 'pg_ctlcluster 16 main stop', start: process.env.PG_START || 'pg_ctlcluster 16 main start',
  query: process.env.PG_QUERY || `su postgres -c "psql -d ${process.env.PG_DB || 'hubqa'} -tAc \\"$SQL\\""` };
const rpc = async (name, args, tok) => { const r = await fetch(B + '/api/rpc', { method: 'POST', headers: { 'Content-Type': 'application/json', ...(tok ? { Authorization: 'Bearer ' + tok } : {}) }, body: JSON.stringify({ name, args }) }); return { status: r.status, j: await r.json().catch(() => ({})) }; };
const me = async tok => (await (await fetch(B + '/api/snapshot', { headers: { Authorization: 'Bearer ' + tok } })).json()).tables.users.find(u => u.id === 'HUB-00007');
const inDb = () => sh(PG.query.replace('$SQL', "select email_notices from users where id='HUB-00007'"));
const alive = () => sh('pgrep -f "node server/server.js" | wc -l') !== '0';
let ok = 0, bad = 0; const check = (c, m) => { console.log((c ? 'ok   ' : 'FALLA') + ' ' + m); c ? ok++ : bad++; };
const tok = (await rpc('auth.login', { ident: 'camila.rojas@ejemplo.cl', password: 'demo1234' })).j.token;
let r = await rpc('me.update', { email_notices: false }, tok);
check(r.status === 200 && inDb() === 'f', 'guardado normal llega a la base');

sh(PG.restart); await new Promise(z => setTimeout(z, 1500));
check(alive(), 'el servidor sigue encendido después de reiniciar PostgreSQL');
r = await rpc('me.update', { email_notices: true }, tok);
if (r.status !== 200) { console.log('     primer intento tras reinicio:', r.status, r.j.error); r = await rpc('me.update', { email_notices: true }, tok); }
check(r.status === 200 && inDb() === 't', 'vuelve a guardar después del reinicio');

sh(PG.stop); await new Promise(z => setTimeout(z, 800));
const t0 = performance.now(); r = await rpc('me.update', { email_notices: false }, tok); const dt = (performance.now() - t0) / 1000;
check(r.status === 503 && /base de datos no responde/.test(r.j.error || ''), `con la base apagada responde 503 con mensaje claro (${r.status}, ${dt.toFixed(1)} s)`);
check(dt < 12, 'no se queda esperando más de unos segundos');
check((await me(tok)).email_notices === true, 'la memoria volvió atrás: no muestra un cambio que no se guardó');
check(alive(), 'el servidor sigue encendido con la base apagada');
r = await rpc('auth.login', { ident: 'camila.rojas@ejemplo.cl', password: 'demo1234' });
check(r.status === 503, `un ingreso con la base apagada responde 503 (${r.status}) y no cuenta como intento fallido`);

sh(PG.start); await new Promise(z => setTimeout(z, 1500));
r = await rpc('me.update', { email_notices: false }, tok);
check(r.status === 200 && inDb() === 'f' && (await me(tok)).email_notices === false, 'al volver la base, guarda y memoria y base coinciden');
r = await rpc('auth.login', { ident: 'camila.rojas@ejemplo.cl', password: 'demo1234' });
check(r.status === 200 && r.j.token, 'el ingreso vuelve a funcionar');
console.log(`\n${ok} correctas, ${bad} fallas`); if (bad) process.exit(1);
