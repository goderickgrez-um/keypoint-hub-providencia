// SOLO con una base de prueba (npm run db:init -- --demo). Carga escalonada: N sesiones simultáneas que leen sus datos y guardan un cambio en cada vuelta,
// más escaneos de recepción en paralelo. Mide latencia, errores y conexiones abiertas en PostgreSQL.
import { execFileSync } from 'node:child_process';
const B = process.env.HUB_API || 'http://localhost:8080', DBN = process.env.PG_DB || 'hubqa';
const rpc = async (name, args, tok) => { const r = await fetch(B + '/api/rpc', { method: 'POST', headers: { 'Content-Type': 'application/json', ...(tok ? { Authorization: 'Bearer ' + tok } : {}) }, body: JSON.stringify({ name, args }) }); return { ok: r.ok, j: await r.json().catch(() => ({})) }; };
const pct = (a, p) => [...a].sort((x, y) => x - y)[Math.min(a.length - 1, Math.floor(a.length * p))].toFixed(0);
const conns = () => { try { return +execFileSync('su', ['postgres', '-c', `psql -tAc "select count(*) from pg_stat_activity where datname='${DBN}'"`]).toString().trim(); } catch { return NaN; } };
const adm = (await rpc('auth.login', { ident: 'roderick.grez@mayor.cl', password: 'demo1234' })).j.token;
const sa = await (await fetch(B + '/api/snapshot', { headers: { Authorization: 'Bearer ' + adm } })).json();
const people = sa.tables.users.filter(u => u.email && u.status === 'activo' && !u.roles?.length);
const toks = []; for (const u of people) { const r = await rpc('auth.login', { ident: u.email, password: 'demo1234' }); if (r.j.token) toks.push(r.j.token); }
const rec = (await rpc('auth.login', { ident: 'marta.pizarro@ejemplo.cl', password: 'demo1234' })).j.token;
console.log('sesiones disponibles', toks.length);
for (const N of [50, 100, 150, 300]) {
  const use = Array.from({ length: N }, (_, i) => toks[i % toks.length]);
  const rd = [], wr = [], sc = []; let err = 0, maxC = 0, stop = false;
  const mon = (async () => { while (!stop) { maxC = Math.max(maxC, conns()); await new Promise(r => setTimeout(r, 150)); } })();
  const t0 = performance.now();
  await Promise.all([
    ...use.map(async (tk, i) => { for (let k = 0; k < 6; k++) {
      let t = performance.now(); const r = await fetch(B + '/api/snapshot', { headers: { Authorization: 'Bearer ' + tk } }); if (!r.ok) err++; await r.arrayBuffer(); rd.push(performance.now() - t);
      t = performance.now(); const w = await rpc('me.update', { email_notices: (k + i) % 2 === 0 }, tk); if (!w.ok || w.j.error) err++; wr.push(performance.now() - t); } }),
    ...people.slice(0, 40).map(async u => { const t = performance.now(); const r = await rpc('access.scan', { code: u.id }, rec); if (!r.j.result) err++; sc.push(performance.now() - t); }),
  ]);
  const dt = (performance.now() - t0) / 1000; stop = true; await mon;
  console.log(`${N} sesiones · ${rd.length + wr.length + sc.length} pedidos en ${dt.toFixed(1)} s · lectura p50 ${pct(rd, .5)} / p95 ${pct(rd, .95)} ms · guardado p50 ${pct(wr, .5)} / p95 ${pct(wr, .95)} ms · escaneo p95 ${pct(sc, .95)} ms · errores ${err} · conexiones a la base (máx) ${maxC}`);
}
