// Genera los documentos en Word y PDF: node tools/docs/docx/build.mjs [bitacora|informe|manual]
// Requiere los paquetes docx y sharp (npm i --no-save docx sharp) y LibreOffice.
import fs from 'node:fs';
import path from 'node:path';
import { make, ROOT } from './lib.mjs';
import { band, cover } from './portada.mjs';
const VER = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'))).version;
const OUT = path.join(ROOT, 'docs'), TMP = '/tmp/docx-bands'; fs.mkdirSync(TMP, { recursive: true });
const TEAM = 'Equipo keypoint: Constanza Martinez, Maite Martinez, Cesar Aravena, Diego Donoso y Roderick Grez';
const DOCS = {
  bitacora: { file: 'bitacora-desarrollo', md: 'bitacora-desarrollo.md', keybot: 'frontal', kicker: 'PROYECTO CAPSTONE · BITÁCORA', title: 'Bitácora de desarrollo', subtitle: 'Keypoint Hub Providencia y Keybot, de octubre a noviembre de 2026', label: 'Bitácora de desarrollo · Keypoint Hub Providencia' },
  informe: { file: 'informe-final', md: 'informe-final.md', keybot: 'usuario', kicker: 'PROYECTO CAPSTONE · INFORME FINAL', title: 'Keypoint Hub Providencia', subtitle: 'Sistema de registro, reservas y gestión del Hub Providencia', label: 'Informe final · Keypoint Hub Providencia' },
  manual: { file: 'manual', md: 'manual.md', keybot: 'recepcion-izq', kicker: 'MANUAL DE USO · TODOS LOS CARGOS', title: 'Manual de uso', subtitle: 'Keypoint Hub Providencia: registro, reservas, laboratorios y gestión del Hub, con preguntas frecuentes', label: 'Manual de uso · Keypoint Hub Providencia' },
};
const which = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(DOCS);
for (const k of which) {
  const d = DOCS[k], t0 = Date.now();
  const bandFile = await band(path.join(TMP, `${k}.png`), { keybot: d.keybot, keybotH: 0.86 });
  const md = fs.readFileSync(path.join(OUT, d.md), 'utf8');
  const pdf = await make({ md, title: `${d.title} · ${d.kicker}`, footerLabel: d.label, cover: () => cover({ bandFile, kicker: d.kicker, title: d.title, subtitle: d.subtitle,
    lines: [TEAM, 'Docente: Ricardo Andrés Sepúlveda · Asignatura: Proyecto Capstone · Universidad Mayor', `Versión del sistema ${VER} · 30 de noviembre de 2026`] }) }, path.join(OUT, d.file));
  console.log(k, '→', path.relative(ROOT, pdf), ((Date.now() - t0) / 1000).toFixed(0) + ' s');
}
