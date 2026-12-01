// Trípticos por cargo en Word y PDF: carta horizontal, dos caras, plegado en tres.
// Dos versiones: «bn» para impresora láser monocromo (negro y grises, sin fondos grandes)
// y «color» con los colores de KeyPoint Systems y Keybot en la portada.
// Uso: node tools/docs/docx/tripticos.mjs [bn|color] [usuario|recepcion|encargado|analista|administracion]
// Imprimir a doble cara, volteando por el borde corto, al 100 % (sin «ajustar a la página»).
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { D, ROOT, runs, img, toPdf, cleanZip } from './lib.mjs';
import { bgSvg } from './portada.mjs';
const require = createRequire(import.meta.url);
const sharp = require('sharp');
const { Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType, AlignmentType,
  VerticalAlign, HeightRule, TableLayoutType, PageOrientation, PageBreak, TabStopType, HorizontalPositionRelativeFrom, VerticalPositionRelativeFrom } = D;

const VER = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'))).version;
const APP_URL = 'https://goderickgrez-um.github.io/keypoint-hub-providencia/';
const OUT = path.join(ROOT, 'docs', 'tripticos'); fs.mkdirSync(OUT, { recursive: true });
const TMP = '/tmp/tripticos'; fs.mkdirSync(TMP, { recursive: true });
const FONT = 'Calibri';
// Geometría (DXA): hoja carta horizontal, márgenes de 0,3", pliegues a 11/3" del borde.
const PW = 15840, PH = 12240, M = 432, FOLD = 5280, COLS = [FOLD - M, FOLD, FOLD - M], ROWH = PH - 2 * M - 40, PAD = 380;
const inner = k => COLS[k] - 2 * PAD;

const THEMES = {
  bn: { mode: 'bn', ink: '000000', head: '000000', accent: '000000', muted: '333333', soft: 'EDEDED', line: '000000', icon: '#000000', badge: '000000', boxEdge: '000000' },
  color: { mode: 'color', ink: '1F2937', head: '0B2350', accent: '1D5CB4', muted: '4B5563', soft: 'E8F3FD', line: '0A9CC4', icon: '#1D5CB4', badge: '1D5CB4', boxEdge: '1D5CB4' },
};

// ---------- Íconos de línea (mismo dibujo que la app)
const IC = {
  qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h3v3h-3zM20 14v.01M17 20h3v-3M14 20v.01"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c2.4.6 4 2.2 4 5.2"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17v.01"/>',
  door: '<path d="M5 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M3 21h18M13 12v.01"/>',
  game: '<rect x="2" y="7" width="20" height="10" rx="5"/><path d="M7 10v4M5 12h4M15.5 11v.01M18 13v.01"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8z"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  file: '<path d="M6 3h8l5 5v13H6zM14 3v5h5"/>',
  alert: '<path d="M12 3l10 18H2zM12 10v5M12 18v.01"/>',
  offline: '<path d="M3 3l18 18M5 12.5a10 10 0 0 1 4-2.6M19 12.5a10 10 0 0 0-5.5-3M8.5 16a5 5 0 0 1 7 0M12 19.5v.01"/>',
  down: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5v.01"/>',
};
const iconCache = {};
async function icon(T, name, size = 0.17) {
  const k = T.mode + name;
  if (!iconCache[k]) iconCache[k] = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="${T.icon}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[name]}</svg>`)).png().toBuffer();
  const px = Math.round(size * 96);
  return new ImageRun({ type: 'png', data: iconCache[k], transformation: { width: px, height: px } });
}
// QR de la app (generador incluido en vendor/)
let QR = null;
async function qrPng() {
  if (QR) return QR;
  const c = {}; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(ROOT, 'vendor', 'qrcode.js'), 'utf8'), c);
  const q = c.qrcode(0, 'M'); q.addData(APP_URL); q.make(); const n = q.getModuleCount(), s = 12, b = 2;
  let r = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) r += `<rect x="${(x + b) * s}" y="${(y + b) * s}" width="${s}" height="${s}"/>`;
  return (QR = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${(n + 2 * b) * s}" height="${(n + 2 * b) * s}"><rect width="100%" height="100%" fill="#fff"/><g fill="#000">${r}</g></svg>`)).png().toBuffer());
}

// ---------- Piezas de texto
const SZ = 23; // 11,5 pt
const NB = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const NOB = { top: NB, bottom: NB, left: NB, right: NB, insideHorizontal: NB, insideVertical: NB };
const r = (T, text, o = {}) => runs(text, { size: SZ, color: T.ink, ...o });
const para = (T, text, o = {}) => new Paragraph({ spacing: { after: o.after ?? 140, before: o.before ?? 0, line: o.line ?? 272 }, alignment: o.align, children: rich(T, text, o.run) });
const badge = (T, n, size = 21) => new TextRun({ text: `\u00A0\u00A0${n}\u00A0\u00A0`, font: FONT, size, bold: true, color: 'FFFFFF', shading: { type: ShadingType.CLEAR, fill: T.badge, color: 'auto' } });
const btn = (T, t) => new TextRun({ text: `\u00A0${t}\u00A0`, font: FONT, size: 21, bold: true, color: T.head, border: { style: BorderStyle.SINGLE, size: 6, color: T.mode === 'bn' ? '000000' : T.accent, space: 0 } });
// Texto con botones marcados como [[Botón]]
function rich(T, text, o = {}) {
  if (!text.includes('[[')) return r(T, text, o);
  const parts = String(text).split(/(\[\[[^\]]+\]\])/);
  return parts.flatMap(p => p.startsWith('[[') ? [btn(T, p.slice(2, -2))] : r(T, p, o));
}
const h2 = (T, n, title) => new Paragraph({ keepNext: true, spacing: { before: 0, after: 260 }, border: { bottom: { style: BorderStyle.SINGLE, size: T.mode === 'bn' ? 12 : 16, color: T.line, space: 4 } },
  children: [...(n ? [badge(T, n, 26), new TextRun({ text: '  ', font: FONT, size: 30 })] : []), ...r(T, title, { size: 34, bold: true, color: T.head })] });
const h3 = (T, t) => new Paragraph({ keepNext: true, spacing: { before: 100, after: 50 }, children: r(T, t, { bold: true, size: 20, color: T.head }) });
const step = (T, n, title, text) => new Paragraph({ spacing: { after: 230, line: 272 }, indent: { left: 400, hanging: 400 }, tabStops: [{ type: TabStopType.LEFT, position: 400 }],
  children: [badge(T, n), new TextRun({ text: '\t', font: FONT }), ...r(T, title, { bold: true, color: T.head }), new TextRun({ break: 1 }), ...rich(T, text)] });
const feat = async (T, ic, text) => new Paragraph({ spacing: { after: 190, line: 272 }, indent: { left: 400, hanging: 400 }, tabStops: [{ type: TabStopType.LEFT, position: 400 }],
  children: [await icon(T, ic, 0.19), new TextRun({ text: '\t', font: FONT }), ...rich(T, text)] });
const bullets = (T, items) => items.map(t => new Paragraph({ spacing: { after: 90, line: 268 }, indent: { left: 220, hanging: 160 }, children: [new TextRun({ text: '•', font: FONT, size: SZ, color: T.accent, bold: true }), new TextRun({ text: '\t', font: FONT }), ...rich(T, t)], tabStops: [{ type: TabStopType.LEFT, position: 220 }] }));
async function box(T, k, content, { key = false, title = null, ic = null } = {}) {
  const w = inner(k), edge = T.boxEdge;
  const kids = [];
  if (title) kids.push(new Paragraph({ spacing: { after: 40 }, children: [...(ic ? [await icon(T, ic, 0.15), new TextRun({ text: ' ', font: FONT })] : []), ...r(T, title, { bold: true, color: T.head })] }));
  for (const c of content) kids.push(typeof c === 'string' ? new Paragraph({ spacing: { after: 50, line: 262 }, children: rich(T, c) }) : c);
  return [new Table({ width: { size: w, type: WidthType.DXA }, columnWidths: [w], layout: TableLayoutType.FIXED,
    borders: { top: { style: BorderStyle.SINGLE, size: key ? 4 : 6, color: edge }, bottom: { style: BorderStyle.SINGLE, size: key ? 4 : 6, color: edge }, right: { style: BorderStyle.SINGLE, size: key ? 4 : 6, color: edge }, left: { style: BorderStyle.SINGLE, size: key ? 30 : 6, color: edge }, insideHorizontal: NB, insideVertical: NB },
    rows: [new TableRow({ cantSplit: true, children: [new TableCell({ width: { size: w, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 140, right: 120 }, shading: key || T.mode === 'color' ? { fill: T.soft, type: ShadingType.CLEAR, color: 'auto' } : undefined, children: kids })] })] }),
    new Paragraph({ spacing: { after: 160, line: 120 }, children: [] })];
}
const tip = async (T, text, ic = 'help') => new Paragraph({ spacing: { before: 300, after: 0, line: 270 }, border: { top: { style: BorderStyle.SINGLE, size: 6, color: T.mode === 'bn' ? '000000' : T.line, space: 6 } },
  indent: { left: 400, hanging: 400 }, tabStops: [{ type: TabStopType.LEFT, position: 400 }],
  children: [await icon(T, ic, 0.19), new TextRun({ text: '\t', font: FONT }), ...r(T, 'Dato útil. ', { bold: true, color: T.head }), ...rich(T, text)] });
async function shot(T, k, file, crop, cap, widthIn) {
  const i = await img(file, { maxPx: 1100, gray: T.mode === 'bn', crop }), w = Math.round((widthIn || inner(k) / 1440) * 96), h = Math.round(w * i.h / i.w);
  return [new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 60, after: 30 }, children: [new ImageRun({ type: i.type, data: i.data, transformation: { width: w, height: h }, altText: { name: cap, description: cap, title: cap } })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 100 }, children: r(T, cap, { size: 15, italics: true, color: T.muted }) })];
}

// ---------- Portada, contraportada
async function logoRun(file, hIn) { const i = await img(file, { maxPx: 900, keepPng: true, frame: false }); const h = Math.round(hIn * 96); return new ImageRun({ type: 'png', data: i.data, transformation: { width: Math.round(h * i.w / i.h), height: h } }); }
async function cover(T, R) {
  const c = T.mode === 'color', white = 'FFFFFF';
  const kids = [
    new Paragraph({ spacing: { before: 120, after: 0 }, children: [await logoRun(`img/marca/kp-${c ? 'blanco' : 'negro'}.png`, 0.62), new TextRun({ text: '      ', font: FONT }), await logoRun(`img/marca/hub-${c ? 'blanco' : 'negro'}.png`, 0.42)] }),
    new Paragraph({ spacing: { before: c ? 380 : 900, after: 60 }, children: r(T, 'GUÍA RÁPIDA', { size: 18, bold: true, color: c ? '8FE3FF' : '000000', characterSpacing: 60 }) }),
    new Paragraph({ spacing: { after: 100 }, children: r(T, R.role, { size: R.role.length > 18 ? 50 : 60, bold: true, color: c ? white : '000000' }) }),
    new Paragraph({ spacing: { after: 120 }, border: { bottom: { style: BorderStyle.SINGLE, size: 24, color: c ? '18D4FF' : '000000', space: 8 } }, children: r(T, R.sub, { size: 22, color: c ? 'DCE9FF' : '000000' }) }),
  ];
  if (c) {
    const kb = await img(`img/keybot/${R.keybot}.png`, { maxPx: 1400, keepPng: true, frame: false }), h = Math.round((R.keybotH || 3.55) * 96);
    kids.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 120, after: 80 }, children: [new ImageRun({ type: 'png', data: kb.data, transformation: { width: Math.round(h * kb.w / kb.h), height: h }, altText: { name: 'Keybot', description: `Keybot, la mascota de KeyPoint Systems, ${R.keybotAlt}`, title: 'Keybot' } })] }));
    kids.push(new Paragraph({ spacing: { after: 30 }, children: r(T, 'Entregando soluciones, no funciones.', { size: 19, bold: true, color: '8FE3FF' }) }));
  } else {
    kids.push(new Paragraph({ spacing: { before: 200, after: 120 }, children: r(T, R.coverLine, { size: 20 }) }));
    for (const [ic, t] of R.coverPoints) kids.push(await feat(T, ic, t));
    const lg = await img('../assets/logo-bn.png', { maxPx: 600, keepPng: true, frame: false }), lh = Math.round(1.45 * 96);
    kids.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 260, after: 0 }, children: [new ImageRun({ type: 'png', data: lg.data, transformation: { width: lh, height: lh }, altText: { name: 'Logo del Hub Providencia', description: 'Logo del Hub Providencia', title: 'Hub Providencia' } })] }));
    kids.push(new Paragraph({ spacing: { before: 300, after: 30 }, children: r(T, 'Entregando soluciones, no funciones.', { size: 19, bold: true }) }));
  }
  kids.push(new Paragraph({ spacing: { after: 0, line: 230 }, children: r(T, `Keypoint Hub Providencia · versión ${VER} · noviembre de 2026`, { size: 15, color: c ? 'B9CCEA' : '333333' }) }));
  kids.push(new Paragraph({ spacing: { after: 0, line: 230 }, children: r(T, 'KeyPoint Systems · Equipo keypoint · Proyecto Capstone', { size: 15, color: c ? 'B9CCEA' : '333333' }) }));
  return kids;
}
async function back(T, R) {
  const k = 1, kids = [h2(T, '', 'Ayuda')];
  for (const x of R.backExtra || []) kids.push(...(Array.isArray(x) ? x : [x]));
  kids.push(await feat(T, 'help', 'En cada pantalla, el botón **(?)** explica qué hacer y ofrece un recorrido guiado.'));
  kids.push(await feat(T, 'search', '**Preguntas frecuentes** con buscador en la app y en el manual de uso.'));
  kids.push(await feat(T, 'globe', 'App de usuarios en **español, inglés y portugués**.'));
  kids.push(...await box(T, k, ['Lunes a jueves, 8:30 a 18:00', 'Viernes, 8:30 a 17:00'], { title: 'Horario del Hub', ic: 'clock' }));
  kids.push(await feat(T, 'mail', 'Teléfono y correo del Hub: al pie de cada pantalla, en **Contacto**.'));
  kids.push(await feat(T, 'lock', 'Datos personales **cifrados**. La app no usa cookies, publicidad ni rastreo.'));
  const q = await qrPng(), qs = Math.round(1.12 * 96), w2 = inner(k) - 1900;
  kids.push(new Table({ width: { size: inner(k), type: WidthType.DXA }, columnWidths: [1900, w2], borders: NOB, layout: TableLayoutType.FIXED, rows: [new TableRow({ children: [
    new TableCell({ width: { size: 1900, type: WidthType.DXA }, verticalAlign: VerticalAlign.CENTER, children: [new Paragraph({ children: [new ImageRun({ type: 'png', data: q, transformation: { width: qs, height: qs }, altText: { name: 'QR de la app', description: APP_URL, title: 'QR de la app' } })] })] }),
    new TableCell({ width: { size: w2, type: WidthType.DXA }, verticalAlign: VerticalAlign.CENTER, children: [para(T, '**Abre la app**', { after: 30 }), para(T, 'Escanea el código con la cámara del teléfono.', { after: 40, run: { size: 17 } }), new Paragraph({ children: [new TextRun({ text: 'goderickgrez-um.github.io/ keypoint-hub-providencia', font: 'Consolas', size: 14, color: T.ink })] })] })] })] }));
  if (T.mode === 'color') {
    const kb = await img('img/keybot/frontal.png', { maxPx: 700, keepPng: true, frame: false }), h = Math.round(1.0 * 96), w1 = 1150, w3 = inner(k) - w1;
    kids.push(new Table({ width: { size: inner(k), type: WidthType.DXA }, columnWidths: [w1, w3], borders: NOB, layout: TableLayoutType.FIXED, rows: [new TableRow({ children: [
      new TableCell({ width: { size: w1, type: WidthType.DXA }, verticalAlign: VerticalAlign.CENTER, children: [new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 120 }, children: [new ImageRun({ type: 'png', data: kb.data, transformation: { width: Math.round(h * kb.w / kb.h), height: h }, altText: { name: 'Keybot', description: 'Keybot de frente', title: 'Keybot' } })] })] }),
      new TableCell({ width: { size: w3, type: WidthType.DXA }, verticalAlign: VerticalAlign.CENTER, children: [para(T, '**Keybot** es la mascota de KeyPoint Systems, el equipo que creó esta app. Búscalo en los videos y el stand del Hub.', { after: 0, run: { size: 19 } })] })] })] }));
  }
  kids.push(new Paragraph({ spacing: { before: 160, after: 0, line: 230 }, border: { top: { style: BorderStyle.SINGLE, size: 4, color: T.mode === 'bn' ? '000000' : T.line, space: 5 } },
    children: r(T, 'Hub Providencia · Municipalidad de Providencia. Sistema desarrollado por KeyPoint Systems (equipo keypoint). Soporte durante el piloto: respuesta dentro de 12 horas hábiles.', { size: 15, color: T.muted }) }));
  return kids;
}

// ---------- Contenido por cargo
const ROLES = {
  usuario: { role: 'Usuarios', sub: 'Regístrate una vez, entra con tu QR y reserva desde el teléfono.', keybot: 'usuario', keybotAlt: 'saludando',
    coverLine: 'Todo el Hub en tu teléfono:', coverPoints: [['qr', 'Tu credencial QR'], ['cal', 'Reservas de salas, sala gaming y laboratorios'], ['award', 'Certificaciones y diplomas']],
    flap: async T => [h2(T, '', 'Lo que puedes hacer'),
      await feat(T, 'qr', 'Entrar y salir del Hub con tu **código QR**.'), await feat(T, 'users', 'Usar el **cowork** libremente, sin reserva.'),
      await feat(T, 'door', 'Reservar **salas de reuniones** y la **sala gaming**.'), await feat(T, 'flask', 'Reservar máquinas de los **laboratorios** con tus horas del mes.'),
      await feat(T, 'award', 'Inscribirte en **certificaciones** y descargar tu **diploma**.'), await feat(T, 'star', 'Inscribirte en **eventos**, charlas y ferias.'),
      ...await shot(T, 0, 'img/u-qra.png', [0, 0.02, 1, 0.62], 'Inicio: tu QR y «Entrar a tu reserva».', 2.0),
      para(T, '¿Tienes pasantía? Bajo tu QR verás [[Entrar en oficina de pasantía]].', { run: { size: 19 } }),
      ...await box(T, 0, ['La app te avisa cuando se confirma o cancela una reserva, se revisa tu archivo o cambian tus horas. Los correos se desactivan en Configuración.'], { title: 'Tus avisos', ic: 'mail' })],
    backExtra: async T => [para(T, '¿Sin celular? En recepción te registran y reservan por ti.', { after: 100 })],
    inside: async T => [
      [h2(T, 1, 'Crea tu cuenta'),
        step(T, 1, 'Crear cuenta', 'RUT con guion: **12.345.678-5** o 12345678-5 (si termina en K, escribe K). Edad permitida: de 4 a 95 años.'),
        step(T, 2, 'Acepta los términos', 'Marca la casilla de **Términos y condiciones y Política de privacidad**: viene sin marcar. Puedes leerlos sin perder lo escrito.'),
        step(T, 3, 'Confirma tu correo', 'Escribe el código de 6 dígitos que te llega (vence en 15 minutos).'),
        step(T, 4, 'Menores de 18', 'Escribe el ID o RUT de un adulto con perfil en el Hub: él autoriza desde su Inicio.'),
        step(T, 5, 'Mantén la sesión', 'En tu teléfono deja marcado [[Mantener la sesión iniciada]]. No lo marques en equipos compartidos.'),
        await tip(T, 'Tu QR lleva solo tu ID (HUB-00000): no muestra tu RUT ni tus datos.', 'qr')],
      [h2(T, 2, 'Reserva'),
        await feat(T, 'door', '**Salas:** elige día y bloques de 50 minutos. Agrega a tus asistentes con su ID o RUT.'),
        await feat(T, 'game', '**Sala gaming:** un computador libre o la sala completa para tu grupo.'),
        await feat(T, 'flask', '**Laboratorios:** necesitas la certificación. Sube tu archivo, indica cuánto demora y elige la hora.'),
        await feat(T, 'award', '**Certificaciones:** una sesión por certificación. Las sesiones llenas no se pueden elegir.'),
        ...await box(T, 1, bullets(T, ['Hasta **3 reservas** activas.', '**48 h al mes** por laboratorio; se reinician el día 1.', 'Cancela con **15 minutos** de aviso o pierdes las horas.', 'Si llegas más de 15 minutos tarde, la reserva se libera.']), { title: 'Reglas', ic: 'check' }),
        ...await shot(T, 1, 'img/u-gaming.png', [0, 0.5, 1, 0.34], 'Sala gaming: elige un computador libre.', 1.25),
        await feat(T, 'lock', '**Tus datos:** Perfil › Configuración › Privacidad y mis datos. La app no usa cookies ni rastreo.'),
        await tip(T, 'Revisa tus horas del mes en Perfil › Mis horas.', 'clock')],
      [h2(T, 3, 'El día de tu reserva'),
        step(T, 1, 'Entra al Hub', 'Muestra tu QR en recepción.'),
        step(T, 2, 'Entra a tu reserva', 'Toca [[Entrar a tu reserva]] y escanea el QR de la puerta del espacio (o escribe su código). Puedes hacerlo desde 10 minutos antes; si no confirmas en 15 minutos, la reserva se libera.'),
        step(T, 3, 'Termina', 'Toca [[Terminar]] y **acércate a recepción en los próximos 5 minutos** para que escaneen tu QR. Así se registra tu salida y quedas en el cowork.'),
        ...await shot(T, 2, 'img/u-encurso.png', [0, 0.03, 1, 0.47], 'Reserva en curso con «Terminar».', 1.3),
        ...await box(T, 2, ['Si no pasas por recepción a tiempo, el término no cuenta y tu reserva sigue en curso. Si te vas del Hub sin tocar «Terminar», tu reserva termina cuando registras tu salida.'], { key: true, title: 'Importante', ic: 'alert' }),
        await tip(T, '¿Una máquina falló? Repórtala desde tu reserva o desde tu Historial.', 'alert')]] },

  recepcion: { role: 'Recepción', sub: 'Entradas, salidas, reservas y registros asistidos en el mesón.', keybot: 'recepcion-izq', keybotAlt: 'apuntando hacia el texto',
    coverLine: 'En el mesón del Hub:', coverPoints: [['qr', 'Entradas y salidas con QR o RUT'], ['user', 'Registros y reservas asistidas'], ['offline', 'Funciona sin internet']],
    flap: async T => [h2(T, '', 'Antes de empezar'),
      await feat(T, 'gear', 'Abre la app de recepción (instalada desde Chrome o Edge con `recepcion.html`) y entra con tu cuenta del equipo.'),
      await feat(T, 'qr', 'Conecta el lector USB: funciona como teclado. También sirve la cámara del computador.'),
      await feat(T, 'search', 'El cursor queda en el campo de código: lee el QR o escribe el RUT o ID y presiona Enter.'),
      ...await shot(T, 0, 'img/a-scan.png', [0.12, 0.06, 0.88, 0.62], 'Recepción y QR: código, ficha y movimientos.'),
      ...await box(T, 0, ['Sigue escaneando. Los registros se guardan en el equipo y se envían solos al volver la conexión.'], { key: true, title: 'Sin internet', ic: 'offline' }),
      ...await box(T, 0, ['Con [[Registro automático]] activo, cada lectura se registra sola. Desactívalo para ver la ficha y confirmar con un botón.'], { title: 'Registro automático', ic: 'check' })],
    inside: async T => [
      [h2(T, 1, 'Entradas y salidas'),
        step(T, 1, 'Lee el código', 'Primera lectura del día: **entrada**. La siguiente: **salida**.'),
        step(T, 2, 'Lee el resultado', 'El título dice «Entrada registrada», «Salida registrada», «Término registrado» o «Acceso restringido».'),
        step(T, 3, 'Revisa los datos', 'Nombre, RUT, menores con su adulto responsable y avisos pendientes de la persona.'),
        ...await box(T, 0, bullets(T, ['**Acceso restringido:** indica la fecha de término; no se registra la entrada.', '**Perfil incompleto:** completa con [[Actualizar datos]].', '**Cuenta eliminada:** revisa el carnet y usa [[Restablecer cuenta]].', '**Código no encontrado:** registra a la persona.']), { title: 'Si aparece…', ic: 'alert' }),
        para(T, 'Quien no marque su salida queda cerrado al terminar el horario.', { run: { size: 17 } }),
        await tip(T, 'Lector USB, cámara o RUT escrito: los tres registran igual.', 'qr')],
      [h2(T, 2, 'Reservas en recepción'),
        step(T, 1, 'Buscar reserva actual', '[[Buscar reserva actual]] muestra sus reservas de hoy **sin marcar entrada ni salida**.'),
        step(T, 2, 'Iniciar', '[[Iniciar]] confirma su llegada al espacio (si no había entrado al Hub, se marca la entrada).'),
        step(T, 3, 'Terminar', '[[Terminar]] cierra la reserva con el tiempo real; la persona queda en el cowork.'),
        ...await shot(T, 1, 'img/a-scan-find.png', [0.12, 0.04, 0.88, 0.62], 'Buscar reserva actual, con Iniciar y Terminar.'),
        ...await box(T, 1, ['Escanea su QR **dentro de 5 minutos**: se registra el término y queda en el cowork. Si el plazo venció, su reserva sigue en curso y el escaneo cuenta como salida del Hub.'], { key: true, title: 'Si tocó «Terminar» en su teléfono', ic: 'clock' }),
        await tip(T, 'Una reserva se puede iniciar desde 10 minutos antes de su hora.', 'clock')],
      [h2(T, 3, 'Personas nuevas y otras tareas'),
        step(T, 1, 'Registrar usuario nuevo', 'Pide la cédula. RUT con guion; edad de 4 a 95 años. Correo y celular son opcionales. Marca la casilla de términos con la persona.'),
        step(T, 2, 'Menores de 18', 'Pide el ID o RUT del adulto responsable: él confirma desde su app.'),
        await feat(T, 'cal', '**Reserva asistida:** reserva a nombre de la persona, con sus mismas reglas.'),
        await feat(T, 'user', '**Actualizar sus datos:** corrige información o cambia un RUT provisorio.'),
        await feat(T, 'help', '**Ayuda para el personal** y preguntas frecuentes, en el menú.'),
        await tip(T, 'Si la persona no tiene correo ni celular, sus avisos se le comunican en el mesón.', 'users')]] },

  encargado: { role: 'Encargados de laboratorio', sub: 'Archivos, certificaciones, horas y agenda de tus laboratorios.', keybot: 'encargado', keybotAlt: 'pensando con un engranaje impreso en 3D', keybotH: 3.35,
    coverLine: 'En tus laboratorios:', coverPoints: [['file', 'Revisión de archivos'], ['award', 'Certificaciones y diplomas'], ['clock', 'Horas, agenda y fallas']],
    flap: async T => [h2(T, '', 'Tu laboratorio'),
      para(T, 'Ves solo los datos de los laboratorios que administración te asignó. Las reservas se confirman solas cuando la persona está certificada, tiene saldo y el horario está libre; tu tarea es revisar el archivo.', { after: 100 }),
      ...await box(T, 0, bullets(T, ['48 h al mes por persona.', '30 minutos entre trabajos.', '6 h extra al mes para el personal.']), { title: 'Valores por defecto', ic: 'gear' }),
      ...await shot(T, 0, 'img/a-rev.png', [0.12, 0.05, 0.88, 0.5], 'Revisión de archivos.'),
      await feat(T, 'qr', '**QR del laboratorio:** en Espacios › tu laboratorio, descarga el cartel, imprímelo y pégalo en la entrada. Si alguien lo copia, genera uno nuevo.'),
      ...await box(T, 0, bullets(T, ['**3D:** .stl .3mf .obj .ctb', '**Láser:** .svg .dxf .pdf .png .jpg', 'También .zip y .rar, hasta 4 GB.']), { title: 'Archivos aceptados', ic: 'file' })],
    inside: async T => [
      [h2(T, 1, 'Revisar archivos'),
        step(T, 1, 'Descarga', 'Toca el nombre del archivo para bajarlo y revisarlo.'),
        step(T, 2, 'Decide', '[[Aprobar]], [[Observar]] (la reserva sigue) o [[Rechazar]] (se devuelven las horas).'),
        step(T, 3, 'Escribe la observación', 'Llega al perfil y al correo de la persona.'),
        para(T, 'Cada archivo indica su estado en texto: en espera, aprobado, con observaciones o rechazado. Los rechazados se borran solos a los 7 días.', { run: { size: 17 } }),
        await tip(T, 'Rechazar un archivo libera la reserva y devuelve las horas a la persona.', 'file')],
      [h2(T, 2, 'Certificaciones'),
        step(T, 1, 'Elige la sesión', 'Martes láser, miércoles resina, jueves filamento y viernes textil, 12:00 (configurable).'),
        step(T, 2, 'Marca resultados', 'Aprobado, reprobado o ausente, y guarda.'),
        step(T, 3, 'Periodo y lugar', '**Desde** y **Hasta** limitan las sesiones. Con «Bloquear ese lugar» nadie reserva a esa hora.'),
        await feat(T, 'search', '**Personas certificadas:** buscador por nombre, ID o RUT. Arrastra la esquina del cuadro o toca «Mostrar todas».'),
        await feat(T, 'down', '**Diplomas:** sube uno propio o la persona descarga el que genera el sistema en PDF.'),
        ...await shot(T, 1, 'img/a-cert.png', [0.12, 0.05, 0.88, 0.62], 'Certificaciones: sesión, resultados y configuración.'),
        await tip(T, 'Sin fecha de término, las sesiones se generan para las próximas cuatro semanas.', 'cal')],
      [h2(T, 3, 'Horas, agenda y fallas'),
        await feat(T, 'clock', '**Usuarios › Penalizar horas** o **Premiar con horas** en tu laboratorio. Se pueden perdonar.'),
        await feat(T, 'cal', '**Agenda:** toca las horas, revisa «Horas bloqueadas:», guarda y confirma. Las reservas afectadas se cancelan con aviso.'),
        await feat(T, 'check', '**Reservas:** inicia o termina una reserva de tu laboratorio desde la ficha de la persona.'),
        await feat(T, 'alert', '**Fallas:** revisa los reportes por máquina y márcalos resueltos.'),
        await feat(T, 'gear', '**Máquina fuera de servicio:** desactívala en Espacios › equipos.'),
        await tip(T, 'Solo el encargado del laboratorio puede borrar los archivos subidos.', 'lock')]] },

  analista: { role: 'Analista de datos', sub: 'Indicadores del Hub, sin datos personales identificables.', keybot: 'analista', keybotAlt: 'mostrando una tablet con un gráfico', keybotH: 3.35,
    coverLine: 'Datos para decidir:', coverPoints: [['chart', 'Uso por espacio y laboratorio'], ['clock', 'Mapa de calor por día y hora'], ['down', 'Descarga en CSV']],
    flap: async T => [h2(T, '', 'Qué ves'),
      await feat(T, 'chart', 'Visitas, personas distintas, uso por espacio y horas por laboratorio.'),
      await feat(T, 'clock', 'Mapa de calor por día y hora.'),
      await feat(T, 'users', 'Perfil de las personas: comuna, actividad, ocupación, género, edad y movilidad reducida.'),
      await feat(T, 'star', 'Respuestas a las preguntas que el Hub agregó al registro.'),
      await feat(T, 'alert', 'Fallas de máquinas.'),
      ...await shot(T, 0, 'img/a-datos.png', [0.12, 0.05, 0.88, 0.55], 'Datos del Hub.'),
      ...await box(T, 0, ['Nunca ves nombres, RUT ni contacto. Las personas aparecen como «Usuario 000xx».'], { key: true, title: 'Datos anónimos', ic: 'shield' }),
      await feat(T, 'lock', 'Las respuestas de texto libre, teléfono o correo agregadas al registro **no llegan a la analista**.')],
    inside: async T => [
      [h2(T, 1, 'Elegir el periodo'),
        step(T, 1, 'Rango', 'Semana, mes, 3 meses u otro periodo con fechas.'),
        step(T, 2, 'Lee los indicadores', 'Visitas, usuarios, edad promedio, movilidad reducida e inasistencias.'),
        step(T, 3, 'Ver la tabla', 'Cada gráfico tiene [[Ver datos en tabla]].'),
        await tip(T, 'Ningún gráfico muestra datos de una persona identificable.', 'shield')],
      [h2(T, 2, 'Comparar y descargar'),
        step(T, 1, 'Oculta una variable', 'Sobre cada gráfico de barras, toca una variable (por ejemplo, Cowork) para ocultarla. La escala se ajusta a las demás.'),
        step(T, 2, 'Vuelve a verla', '[[Mostrar todas]] la devuelve al gráfico.'),
        step(T, 3, 'Descargar datos', 'Cuatro CSV: usuarios, visitas, reservas y fallas.'),
        para(T, 'Los CSV usan punto y coma y se abren directo en Excel o Power BI.', { run: { size: 17 } }),
        ...await shot(T, 1, 'img/a-datos.png', [0.555, 0.12, 0.44, 0.42], 'Horas de uso por laboratorio y sala.'),
        await tip(T, 'Ocultar una variable cambia solo la vista, no los datos.', 'chart')],
      [h2(T, 3, 'Datos históricos'),
        step(T, 1, 'Prepara el CSV', 'Columnas: `fecha;espacio;visitas`'),
        step(T, 2, 'Importar', 'Elige el origen (Power BI, Google Forms o libro) y sube el archivo.'),
        step(T, 3, 'Sin cuentas nuevas', 'Se carga solo como estadística: cada persona se registra por decisión propia.'),
        await feat(T, 'star', '**Preguntas agregadas:** las de opciones se cuentan por respuesta, los números en rangos y las fechas por mes. El texto libre no se grafica.'),
        await tip(T, 'Revisa el resultado en Datos eligiendo el periodo de las fechas importadas.', 'search')]] },

  administracion: { role: 'Administración', sub: 'Espacios, personas, reglas y apariencia del Hub.', keybot: 'admin-pulgar', keybotAlt: 'con el pulgar arriba', keybotH: 3.4,
    coverLine: 'La configuración del Hub:', coverPoints: [['map', 'Espacios, plano y agenda'], ['users', 'Personas y credenciales'], ['gear', 'Reglas, formulario y apariencia']],
    flap: async T => [h2(T, '', 'Tu panel'),
      para(T, 'Personas dentro, reservas del día, archivos por revisar, ocupación por piso, mapa de calor y plano en vivo.', { after: 80 }),
      ...await shot(T, 0, 'img/a-panel.png', [0.12, 0.05, 0.88, 0.58], 'Panel de administración.'),
      ...await box(T, 0, ['Restringe el acceso al Hub, borra datos personales, cambia reglas globales y asigna credenciales.'], { key: true, title: 'Solo administración', ic: 'shield' }),
      await feat(T, 'lock', '**Borrar datos de una persona** (ficha › Borrar datos o perfil): pide tu contraseña y una segunda confirmación; no se puede deshacer.'),
      ...await box(T, 0, bullets(T, ['Reemplaza el teléfono de ejemplo del contacto.', 'Pide a la Municipalidad revisar los textos legales.', 'Pega los QR de cada espacio.', 'Define las preguntas del formulario.']), { title: 'Antes de abrir el registro', ic: 'check' })],
    inside: async T => [
      [h2(T, 1, 'Espacios y plano'),
        step(T, 1, 'Crear espacio', 'Cada campo explica qué va. Un laboratorio que exige certificación la crea solo, con el día y la hora que indiques.'),
        step(T, 2, 'QR de cada espacio', 'Descarga el cartel e imprímelo. En Reglas indica la dirección pública de la app.'),
        step(T, 3, 'Eliminar', 'Si el espacio tiene historial se desactiva y sus reservas futuras se cancelan con aviso.'),
        await feat(T, 'map', '**Plano:** al vincular una zona con un espacio se completan nombre, tipo y aforo. Agrega o elimina pisos.'),
        ...await shot(T, 0, 'img/a-plano.png', [0.12, 0.05, 0.88, 0.75], 'Editor del plano del Hub.'),
        await tip(T, 'Generar un QR nuevo invalida el cartel anterior: vuelve a imprimirlo.', 'qr')],
      [h2(T, 2, 'Personas'),
        step(T, 1, 'Empleados', 'Agrega a alguien ya registrado y marca sus credenciales. Al dar «encargado», elige sus laboratorios.'),
        step(T, 2, 'Pasantía', 'En la ficha, [[Asignar pasantía]]. La oficina y su aforo se eligen en Reglas.'),
        step(T, 3, 'Restringir acceso', 'Por horas, días o permanente, con motivo.'),
        await feat(T, 'lock', '**Solicitudes de eliminación:** con la búsqueda vacía, Usuarios las muestra. [[Eliminar sus datos]] o [[Descartar solicitud]].'),
        await feat(T, 'star', '**Eventos y banners:** imagen con texto alternativo; ordénalos con flechas o por fecha.'),
        await tip(T, 'Borrar el perfil deja el historial anónimo para las estadísticas; borrar ambos elimina todo.', 'lock')],
      [h2(T, 3, 'Reglas y sistema'),
        ...bullets(T, ['**Horario**, aforo por piso, bloques, tolerancias y máximo de reservas.', '**Edades** permitidas (4 a 95 años).', '**Dos pasos** y plazo para pasar por recepción (5 minutos).', '**Contacto del Hub:** reemplaza el teléfono de ejemplo por el real.', '**Formulario de registro:** campos y preguntas nuevas.', '**Agenda:** feriados y cierres de todo el Hub.', '**Apariencia:** colores, logo, nombre y lema.', '**Medir la conexión** si la app se siente lenta.', '**Auditoría:** quién hizo qué.']),
        await tip(T, 'Mientras los QR de los espacios no estén pegados, desactiva la confirmación en dos pasos en Reglas.', 'alert')]] },
};

// ---------- Hoja: tabla de tres paneles con alto fijo
function sheet(T, panels, { exact = true, coverIndex = -1 } = {}) {
  return new Table({ width: { size: COLS.reduce((a, b) => a + b, 0), type: WidthType.DXA }, columnWidths: COLS, layout: TableLayoutType.FIXED, borders: NOB,
    rows: [new TableRow({ height: { value: ROWH, rule: exact ? HeightRule.EXACT : HeightRule.ATLEAST }, cantSplit: true,
      children: panels.map((kids, k) => new TableCell({ width: { size: COLS[k], type: WidthType.DXA }, verticalAlign: VerticalAlign.TOP,
        margins: { top: PAD, bottom: 200, left: PAD, right: PAD },
        
        children: kids.length ? kids : [new Paragraph({ children: [] })] })) })] });
}
async function build(T, key, exact) {
  const R = ROLES[key];
  const flap = await R.flap(T), bk = await back(T, { ...R, backExtra: R.backExtra ? await R.backExtra(T) : [] }), cv = await cover(T, R), inside = await R.inside(T);
  const first = [];
  if (T.mode === 'color') {
    // Fondo azul de la portada: imagen detrás del texto, alineada con el tercer panel
    const f = path.join(TMP, 'cover-bg.png');
    if (!fs.existsSync(f)) await sharp(Buffer.from(bgSvg(1110, 2560, { cx: .5, cy: .62 }))).png().toFile(f);
    const x = (PW - COLS[2] - M) / 1440, wIn = (COLS[2] + M) / 1440;
    first.push(new Paragraph({ spacing: { after: 0, line: 20, lineRule: 'exact' }, children: [new ImageRun({ type: 'png', data: fs.readFileSync(f), transformation: { width: Math.round(wIn * 96), height: Math.round(8.5 * 96) },
      floating: { horizontalPosition: { relative: HorizontalPositionRelativeFrom.PAGE, offset: Math.round(x * 914400) }, verticalPosition: { relative: VerticalPositionRelativeFrom.PAGE, offset: 0 }, behindDocument: true, allowOverlap: true, lockAnchor: true } })] }));
  } else first.push(new Paragraph({ spacing: { after: 0, line: 20, lineRule: 'exact' }, children: [] }));
  const doc = new Document({ creator: 'KeyPoint Systems · equipo keypoint', title: `Tríptico ${R.role} · Keypoint Hub Providencia`,
    styles: { default: { document: { run: { font: FONT, size: SZ, color: T.ink } } } },
    sections: [{ properties: { page: { size: { width: PH, height: PW, orientation: PageOrientation.LANDSCAPE }, margin: { top: M, bottom: M, left: M, right: M, header: 0, footer: 0 } } },
      children: [...first, sheet(T, [flap, bk, cv], { exact, coverIndex: 2 }), new Paragraph({ spacing: { after: 0, line: 20, lineRule: 'exact' }, children: [new PageBreak()] }), sheet(T, inside, { exact })] }] });
  return Packer.toBuffer(doc);
}
const pages = pdf => +require('node:child_process').execFileSync('pdfinfo', [pdf]).toString().match(/Pages:\s+(\d+)/)[1];

const args = process.argv.slice(2), modes = args.filter(a => THEMES[a]), keys = args.filter(a => ROLES[a]);
for (const m of modes.length ? modes : ['bn', 'color']) for (const k of keys.length ? keys : Object.keys(ROLES)) {
  const T = THEMES[m], base = path.join(OUT, `triptico-${k}-${m === 'bn' ? 'bn' : 'color'}`);
  // Comprobación: con alto mínimo, si algo no cabe la hoja crece y aparecen más de 2 páginas
  fs.writeFileSync(path.join(TMP, 'check.docx'), await build(T, k, false));
  const n = pages(toPdf(path.join(TMP, 'check.docx'), TMP));
  fs.writeFileSync(base + '.docx', await build(T, k, true)); cleanZip(base + '.docx');
  toPdf(base + '.docx', OUT);
  console.log(`${path.basename(base)}: ${n === 2 ? 'cabe' : `NO CABE (${n} páginas)`}`);
}
