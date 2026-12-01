// Generador de documentos Word (y PDF con LibreOffice) a partir de un Markdown simple.
// Requiere: paquete npm «docx» (npm i --no-save docx sharp) y LibreOffice (soffice) para el PDF.
// Sintaxis extra del Markdown:
//   ![Pie](img/archivo.png){w=5.5}         imagen centrada, ancho en pulgadas
//   !!fila{w=2} a.png|Pie ;; b.png|Pie     fila de imágenes (ancho de cada una)
//   > texto     recuadro de información     >! texto   recuadro de advertencia
//   [[INDICE]]  índice con número de página  [[SALTO]]  salto de página
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const D = require('docx');
const sharp = require('sharp');
const { Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType, AlignmentType,
  Header, Footer, PageNumber, TabStopType, LevelFormat, Bookmark, InternalHyperlink, ExternalHyperlink, VerticalAlign, HeightRule,
  PositionalTab, PositionalTabAlignment, PositionalTabRelativeTo, PositionalTabLeader, TableLayoutType, PageBreak,
  HorizontalPositionRelativeFrom, VerticalPositionRelativeFrom, TextWrappingType } = D;

export const C = { navy: '0B2350', blue: '1D5CB4', cyan: '0A9CC4', ink: '1F2937', muted: '5B6472', line: 'D5DCE6', soft: 'EEF4FB', info: 'E8F3FD', warn: 'FFF5DB', warnLine: 'C98A00', white: 'FFFFFF' };
export const FONT = 'Calibri';
const DXA = 1440, PAGE_W = 12240, PAGE_H = 15840, MARGIN = 1440, CONTENT = PAGE_W - 2 * MARGIN;
export const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../..');
const CACHE = process.env.DOCX_CACHE || '/tmp/docx-cache';
fs.mkdirSync(CACHE, { recursive: true });

// ---------- Imágenes: se reducen y se comprimen antes de insertarlas
export async function img(file, { maxPx = 1600, keepPng = false, gray = false, frame = /img\/([au]-|login)/.test(file), crop = null } = {}) {
  const abs = path.isAbsolute(file) ? file : path.join(ROOT, 'docs', file);
  const key = Buffer.from(`${abs}|${maxPx}|${keepPng}|${gray}|${frame}|${JSON.stringify(crop)}|${fs.statSync(abs).mtimeMs}`).toString('base64url').slice(-60);
  const meta = await sharp(abs).metadata(), alpha = keepPng || meta.hasAlpha;
  const out = path.join(CACHE, key + (alpha ? '.png' : '.jpg'));
  if (!fs.existsSync(out)) {
    let s = sharp(abs);
    if (crop) { const m0 = await sharp(abs).metadata(); s = s.extract({ left: Math.round(crop[0] * m0.width), top: Math.round(crop[1] * m0.height), width: Math.round(crop[2] * m0.width), height: Math.round(crop[3] * m0.height) }); s = sharp(await s.toBuffer()); }
    s = s.resize({ width: maxPx, height: maxPx, fit: 'inside', withoutEnlargement: true });
    if (gray) s = s.grayscale().linear(1.12, -10);
    if (frame) { const b = Math.max(2, Math.round(maxPx / 450)); s = sharp(await s.toBuffer()).extend({ top: b, bottom: b, left: b, right: b, background: gray ? '#555555' : '#C9D3E0' }); }
    await (alpha ? s.png({ compressionLevel: 9 }) : s.flatten({ background: '#ffffff' }).jpeg({ quality: 84, mozjpeg: true })).toFile(out);
  }
  const m = await sharp(out).metadata();
  return { data: fs.readFileSync(out), type: alpha ? 'png' : 'jpg', w: m.width, h: m.height };
}
export async function imageRun(file, widthIn, opts = {}) {
  const i = await img(file, opts), w = Math.round(widthIn * 96), h = Math.round(w * i.h / i.w);
  const limit = opts.maxHeightIn ? Math.round(opts.maxHeightIn * 96) : 0;
  const [W, H] = limit && h > limit ? [Math.round(limit * i.w / i.h), limit] : [w, h];
  return new ImageRun({ type: i.type, data: i.data, transformation: { width: W, height: H }, altText: opts.alt ? { name: opts.alt, description: opts.alt, title: opts.alt } : undefined, floating: opts.floating });
}

// ---------- Texto en línea: **negrita**, *cursiva*, `código`, [texto](url)
export function runs(text, base = {}) {
  const out = [], rx = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let last = 0, m;
  const push = (t, extra = {}) => { if (t) out.push(new TextRun({ text: t, font: FONT, ...base, ...extra })); };
  while ((m = rx.exec(text))) {
    push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith('**')) push(tok.slice(2, -2), { bold: true });
    else if (tok.startsWith('`')) out.push(new TextRun({ text: tok.slice(1, -1), font: 'Consolas', size: Math.round((base.size || 22) * 0.9), color: base.color || C.navy }));
    else if (tok.startsWith('[')) { const [, t, u] = tok.match(/\[([^\]]+)\]\(([^)]+)\)/); out.push(new ExternalHyperlink({ link: u, children: [new TextRun({ text: t, font: FONT, ...base, color: C.blue, underline: {} })] })); }
    else push(tok.slice(1, -1), { italics: true });
    last = m.index + tok.length;
  }
  push(text.slice(last));
  return out;
}
export const P = (text, o = {}) => new Paragraph({ children: runs(text, o.run || {}), alignment: o.align, spacing: { after: o.after ?? 120, before: o.before ?? 0, line: o.line ?? 276 }, keepNext: o.keepNext, ...o.para });

// ---------- Markdown a bloques
export function parse(md) {
  const L = md.replace(/\r/g, '').split('\n'), B = [];
  let i = 0;
  const isBlockStart = l => /^(#{1,4} |[-*] |\d+\. |> |>! |\||!\[|!!|\[\[)/.test(l) || l.trim() === '';
  while (i < L.length) {
    const l = L[i];
    if (!l.trim()) { i++; continue; }
    let m;
    if (l.trim() === '---') { i++; continue; }
    if ((m = l.match(/^\[\[(INDICE|SALTO)\]\]/))) { B.push({ t: m[1] === 'INDICE' ? 'toc' : 'pb' }); i++; continue; }
    if ((m = l.match(/^(#{1,4}) (.*)$/))) { B.push({ t: 'h', level: m[1].length, text: m[2].trim() }); i++; continue; }
    if ((m = l.match(/^!\[([^\]]*)\]\(([^)]+)\)(?:\{w=([\d.]+)\})?/))) { B.push({ t: 'img', cap: m[1], src: m[2], w: +(m[3] || 6.5) }); i++; continue; }
    if ((m = l.match(/^!!fila(?:\{w=([\d.]+)\})?\s+(.*)$/))) { B.push({ t: 'row', w: +(m[1] || 2), items: m[2].split(';;').map(x => { const [s, c] = x.split('|'); return { src: s.trim(), cap: (c || '').trim() }; }) }); i++; continue; }
    if (/^>!? /.test(l)) { const kind = l.startsWith('>!') ? 'warn' : 'info', lines = []; while (i < L.length && /^>!? ?/.test(L[i]) && L[i].trim() && L[i].startsWith('>!') === (kind === 'warn')) { lines.push(L[i].replace(/^>!? ?/, '')); i++; } B.push({ t: 'box', kind, paras: lines.join('\n').split(/\n(?=- )|\n\n/).map(s => s.replace(/\n/g, ' ')) }); continue; }
    if (l.startsWith('|')) { const rows = []; while (i < L.length && L[i].startsWith('|')) { rows.push(L[i]); i++; } const cells = r => r.replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(c => c.trim().replace(/\\\|/g, '|')); const head = cells(rows[0]); const body = rows.slice(2).map(cells); B.push({ t: 'table', head, rows: body }); continue; }
    if (/^[-*] /.test(l)) { const items = []; while (i < L.length && /^([-*] |  +\S)/.test(L[i])) { if (/^[-*] /.test(L[i])) items.push(L[i].slice(2)); else items[items.length - 1] += ' ' + L[i].trim(); i++; } B.push({ t: 'ul', items }); continue; }
    if (/^\d+\. /.test(l)) { const items = []; while (i < L.length && /^(\d+\. |   +\S)/.test(L[i])) { if (/^\d+\. /.test(L[i])) items.push(L[i].replace(/^\d+\. /, '')); else items[items.length - 1] += ' ' + L[i].trim(); i++; } B.push({ t: 'ol', items }); continue; }
    const buf = [];
    while (i < L.length && L[i].trim() && !(buf.length && isBlockStart(L[i]))) { buf.push(L[i].replace(/ {2}$/, '§BR§')); i++; }
    B.push({ t: 'p', text: buf.join(' ').replace(/§BR§ /g, '§BR§') });
  }
  return B;
}

// ---------- Tablas
const border = (c = C.line, s = 4) => ({ style: BorderStyle.SINGLE, size: s, color: c });
const NOB = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
export const noBorders = { top: NOB, bottom: NOB, left: NOB, right: NOB, insideHorizontal: NOB, insideVertical: NOB };
function colWidths(head, rows, total) {
  const n = head.length, len = head.map((h, k) => Math.max(h.length, ...rows.map(r => (r[k] || '').replace(/\*\*|`/g, '').length)));
  const w = len.map(x => Math.sqrt(Math.max(6, Math.min(x, 160))));
  const s = w.reduce((a, b) => a + b, 0); let ws = w.map(x => Math.max(1100, Math.round(total * x / s)));
  const d = total - ws.reduce((a, b) => a + b, 0); ws[ws.length - 1] += d; return ws;
}
export function cellParas(text, run = {}, keepNext = false) { return String(text).split(/<br>/).map((t, k, a) => new Paragraph({ keepNext, keepLines: true, children: runs(t.trim(), { size: 19, ...run }), spacing: { after: k < a.length - 1 ? 60 : 0, line: 252 } })); }
export function table(head, rows, { total = CONTENT, widths } = {}) {
  const ws = widths || colWidths(head, rows, total);
  const cell = (t, k, hdr, zebra) => new TableCell({ width: { size: ws[k], type: WidthType.DXA }, margins: { top: 70, bottom: 70, left: 110, right: 110 },
    shading: hdr ? { fill: C.navy, type: ShadingType.CLEAR, color: 'auto' } : (zebra === true || (zebra === 'last' && rows.length % 2 === 0)) ? { fill: C.soft, type: ShadingType.CLEAR, color: 'auto' } : undefined,
    children: cellParas(t, hdr ? { bold: true, color: C.white } : {}, hdr || (rows.length <= 10 && zebra !== 'last')) });
  return new Table({ width: { size: total, type: WidthType.DXA }, columnWidths: ws, layout: TableLayoutType.FIXED,
    borders: { top: border(C.navy, 6), bottom: border(C.navy, 6), left: NOB, right: NOB, insideHorizontal: border(), insideVertical: NOB },
    rows: [new TableRow({ tableHeader: true, cantSplit: true, children: head.map((h, k) => cell(h, k, true)) }), ...rows.map((r, j) => new TableRow({ cantSplit: true, children: head.map((_, k) => cell(r[k] ?? '', k, false, j === rows.length - 1 ? 'last' : j % 2 === 1)) }))] });
}
export function box(paras, kind = 'info', total = CONTENT) {
  const fill = kind === 'warn' ? C.warn : C.info, edge = kind === 'warn' ? C.warnLine : C.blue;
  return new Table({ width: { size: total, type: WidthType.DXA }, columnWidths: [total], layout: TableLayoutType.FIXED,
    borders: { top: NOB, bottom: NOB, right: NOB, left: { style: BorderStyle.SINGLE, size: 24, color: edge }, insideHorizontal: NOB, insideVertical: NOB },
    rows: [new TableRow({ cantSplit: true, children: [new TableCell({ width: { size: total, type: WidthType.DXA }, shading: { fill, type: ShadingType.CLEAR, color: 'auto' }, margins: { top: 110, bottom: 110, left: 200, right: 200 },
      children: paras.map((t, k) => t.startsWith('- ') ? new Paragraph({ children: runs(t.slice(2), { size: 21 }), numbering: { reference: 'bul', level: 0 }, spacing: { after: 40, line: 264 } }) : new Paragraph({ children: runs(t, { size: 21 }), spacing: { after: k < paras.length - 1 ? 80 : 0, line: 264 } })) })] })] });
}
const spacer = (after = 120) => new Paragraph({ children: [], spacing: { after, before: 0, line: 120 } });

// ---------- Bloques a elementos de Word
export async function render(blocks, ctx) {
  const out = []; let ol = 0;
  for (const b of blocks) {
    if (b.t === 'h') {
      const id = `h${ctx.heads.length}`; ctx.heads.push({ id, level: b.level, text: b.text.replace(/\*\*/g, '') });
      const sz = { 1: 40, 2: 32, 3: 25, 4: 22 }[b.level], col = b.level <= 2 ? C.navy : b.level === 3 ? C.blue : C.ink;
      if (b.level <= 2 && ctx.breakBeforeH2 && ctx.heads.length > 1) out.push(new Paragraph({ children: [new PageBreak()] }));
      out.push(new Paragraph({ keepNext: true, keepLines: true, spacing: { before: b.level <= 2 ? 400 : b.level === 3 ? 280 : 200, after: b.level <= 2 ? 200 : 100 },
        border: b.level === 2 ? { bottom: { style: BorderStyle.SINGLE, size: 12, color: C.cyan, space: 6 } } : undefined,
        heading: [D.HeadingLevel.HEADING_1, D.HeadingLevel.HEADING_1, D.HeadingLevel.HEADING_2, D.HeadingLevel.HEADING_3][b.level - 1],
        children: [new Bookmark({ id, children: runs(b.text, { bold: true, size: sz, color: col }) })] }));
    } else if (b.t === 'p') {
      const parts = b.text.split('§BR§');
      out.push(new Paragraph({ spacing: { after: 140, line: 276 }, children: parts.flatMap((t, k) => k ? [new TextRun({ break: 1 }), ...runs(t, { size: 22 })] : runs(t, { size: 22 })) }));
    } else if (b.t === 'ul') {
      for (const it of b.items) { const chk = it.match(/^\[(x| )\] /); out.push(new Paragraph({ numbering: { reference: chk ? 'chk' : 'bul', level: 0 }, spacing: { after: 70, line: 264 }, children: runs(chk ? it.slice(4) : it, { size: 22 }) })); }
      out.push(spacer(60));
    } else if (b.t === 'ol') {
      ol++; for (const it of b.items) out.push(new Paragraph({ numbering: { reference: 'num', level: 0, instance: ol + ctx.olBase }, spacing: { after: 70, line: 264 }, children: runs(it, { size: 22 }) }));
      out.push(spacer(60));
    } else if (b.t === 'table') { out.push(table(b.head, b.rows), spacer(160)); }
    else if (b.t === 'box') { out.push(box(b.paras, b.kind), spacer(160)); }
    else if (b.t === 'img') {
      out.push(new Paragraph({ alignment: AlignmentType.CENTER, keepNext: !!b.cap, spacing: { before: 80, after: b.cap ? 40 : 160 }, children: [await imageRun(b.src, b.w, { maxPx: b.w > 4 ? 1800 : 1200, maxHeightIn: 7.2, alt: b.cap })] }));
      if (b.cap) out.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 }, children: runs(b.cap, { size: 18, italics: true, color: C.muted }) }));
    } else if (b.t === 'row') {
      const n = b.items.length, cw = Math.floor(CONTENT / n);
      const cells = await Promise.all(b.items.map(async it => new TableCell({ width: { size: cw, type: WidthType.DXA }, margins: { left: 60, right: 60 }, verticalAlign: VerticalAlign.TOP,
        children: [new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 40 }, children: [await imageRun(it.src, Math.min(b.w, cw / DXA - 0.15), { maxPx: 900, alt: it.cap })] }),
          new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 0 }, children: runs(it.cap, { size: 17, italics: true, color: C.muted }) })] })));
      out.push(new Table({ width: { size: cw * n, type: WidthType.DXA }, columnWidths: Array(n).fill(cw), borders: noBorders, layout: TableLayoutType.FIXED, alignment: AlignmentType.CENTER, rows: [new TableRow({ cantSplit: true, children: cells })] }), spacer(200));
    } else if (b.t === 'pb') out.push(new Paragraph({ children: [new PageBreak()] }));
    else if (b.t === 'toc') out.push(...tocBlock(ctx));
  }
  return out;
}
function tocBlock(ctx) {
  const items = ctx.tocItems || [];
  const ps = [new Paragraph({ spacing: { after: 240 }, border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: C.cyan, space: 6 } }, children: runs(ctx.tocTitle || 'Índice', { bold: true, size: 32, color: C.navy }) })];
  for (const h of items) {
    const top = h.level <= 2;
    ps.push(new Paragraph({ spacing: { before: top ? 120 : 0, after: top ? 40 : 30 }, indent: { left: top ? 0 : 360 }, tabStops: [{ type: TabStopType.RIGHT, position: CONTENT, leader: 'dot' }], children: [new InternalHyperlink({ anchor: h.id, children: [
      new TextRun({ text: h.text, font: FONT, size: top ? 22 : 20, bold: top, color: top ? C.navy : C.ink }),
      new TextRun({ text: '\t' + String(h.page ?? '00'), font: FONT, size: top ? 22 : 20, bold: top, color: top ? C.navy : C.ink })] })] }));
  }
  ps.push(new Paragraph({ children: [new PageBreak()] }));
  return ps;
}

// ---------- Documento completo
const numbering = { config: [
  { reference: 'bul', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 400, hanging: 260 } }, run: { color: C.blue } } }] },
  { reference: 'chk', levels: [{ level: 0, format: LevelFormat.BULLET, text: '✓', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 400, hanging: 280 } }, run: { color: C.blue, bold: true } } }] },
  { reference: 'num', levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 420, hanging: 300 } }, run: { bold: true, color: C.navy } } }] }] };
export const styles = { default: { document: { run: { font: FONT, size: 22, color: C.ink } },
  heading1: { run: { font: FONT, size: 32, bold: true, color: C.navy }, paragraph: { spacing: { before: 120, after: 200 }, keepNext: true } },
  heading2: { run: { font: FONT, size: 25, bold: true, color: C.blue }, paragraph: { spacing: { before: 280, after: 100 }, keepNext: true } },
  heading3: { run: { font: FONT, size: 22, bold: true, color: C.ink }, paragraph: { spacing: { before: 200, after: 100 }, keepNext: true } } } };

function footer(label) {
  return new Footer({ children: [new Paragraph({ border: { top: { style: BorderStyle.SINGLE, size: 4, color: C.line, space: 4 } }, tabStops: [{ type: TabStopType.RIGHT, position: CONTENT }],
    children: [new TextRun({ text: label, font: FONT, size: 16, color: C.muted }), new TextRun({ text: '\tPágina ', font: FONT, size: 16, color: C.muted }), new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 16, color: C.muted }), new TextRun({ text: ' de ', font: FONT, size: 16, color: C.muted }), new TextRun({ children: [PageNumber.TOTAL_PAGES], font: FONT, size: 16, color: C.muted })] })] });
}

export async function buildDoc({ md, cover, footerLabel, title, breakBeforeH2 = false, tocLevels = 3 }, tocItems) {
  const ctx = { heads: [], tocItems, olBase: 0, breakBeforeH2 };
  const blocks = parse(md), body = await render(blocks, ctx);
  const doc = new Document({ creator: 'Equipo keypoint', title, description: title, styles, numbering,
    features: { updateFields: false },
    sections: [{ properties: { page: { size: { width: PAGE_W, height: PAGE_H }, margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN, footer: 560 } }, titlePage: true },
      headers: { first: new Header({ children: [] }) }, footers: { first: new Footer({ children: [] }), default: footer(footerLabel) },
      children: [...(await cover()), ...body] }] });
  return { buf: await Packer.toBuffer(doc), heads: ctx.heads.filter(h => h.level <= tocLevels && h.level >= 2) };
}

// Quita las entradas de carpeta del ZIP: Word las rechaza al abrir desde servicios de coedición.
export function cleanZip(file) { try { execFileSync('zip', ['-q', '-d', file, '*/'], { stdio: 'ignore' }); } catch {} }
export function toPdf(docx, outDir) {
  const prof = '/tmp/lo-profile';
  execFileSync('soffice', [`-env:UserInstallation=file://${prof}`, '--headless', '--convert-to', 'pdf', '--outdir', outDir, docx], { stdio: 'pipe', timeout: 240000 });
  return path.join(outDir, path.basename(docx).replace(/\.docx$/, '.pdf'));
}
function pagesText(pdf) {
  const n = +execFileSync('pdfinfo', [pdf]).toString().match(/Pages:\s+(\d+)/)[1], pages = [];
  for (let k = 1; k <= n; k++) pages.push(execFileSync('pdftotext', ['-f', String(k), '-l', String(k), '-layout', pdf, '-']).toString().replace(/\s+/g, ' '));
  return pages;
}
const norm = s => s.replace(/[*`]/g, '').replace(/\s+/g, ' ').trim();
// Dos pasadas: la primera ubica la página de cada título; la segunda escribe el índice con esos números.
export async function make(cfg, outBase) {
  const tmp = fs.mkdtempSync('/tmp/docx-');
  let { buf, heads } = await buildDoc(cfg, null);
  if (cfg.md.includes('[[INDICE]]')) {
    const first = heads.map(h => ({ ...h, page: '00' }));
    ({ buf } = await buildDoc(cfg, first));
    fs.writeFileSync(path.join(tmp, 'a.docx'), buf);
    const pages = pagesText(toPdf(path.join(tmp, 'a.docx'), tmp));
    const lastToc = heads.length ? pages.findIndex(p => p.includes(norm(heads[heads.length - 1].text))) : 0;
    let from = lastToc + 1; const missing = [];
    for (const h of first) { const t = norm(h.text); let k = pages.findIndex((p, j) => j >= from && p.includes(t)); if (k < 0) { missing.push(t); k = from; } h.page = k + 1; from = k; }
    if (missing.length) console.warn('  sin página:', missing.join(' | '));
    ({ buf } = await buildDoc(cfg, first));
  }
  fs.writeFileSync(outBase + '.docx', buf); cleanZip(outBase + '.docx');
  const pdf = toPdf(outBase + '.docx', path.dirname(outBase));
  return pdf;
}
export { D, CONTENT, DXA, PAGE_W, PAGE_H, MARGIN, NOB, border };
