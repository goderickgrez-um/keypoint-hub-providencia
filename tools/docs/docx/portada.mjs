// Portadas comunes: franja azul con logos (y Keybot si se pide) y textos editables debajo.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { ROOT, C, FONT, runs, D } from './lib.mjs';
const require = createRequire(import.meta.url);
const sharp = require('sharp');
const { Paragraph, TextRun, ImageRun, HorizontalPositionRelativeFrom, VerticalPositionRelativeFrom, PageBreak, BorderStyle } = D;
const IMG = p => path.join(ROOT, 'docs', 'img', p);

// Fondo azul de KeyPoint Systems con arcos suaves (mismo estilo de los videos)
export function bgSvg(w, h, { cx = 0.28, cy = 0.5 } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs><radialGradient id="g" cx="${cx}" cy="${cy}" r="1.05"><stop offset="0" stop-color="#1d5cb4"/><stop offset=".26" stop-color="#0f3b85"/><stop offset=".5" stop-color="#0a2864"/><stop offset=".74" stop-color="#071d4c"/><stop offset="1" stop-color="#05153a"/></radialGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <g fill="none" stroke="rgba(130,180,255,.10)" stroke-width="${Math.round(w / 500)}">
   <ellipse cx="${w * .5}" cy="${h * 1.18}" rx="${w * .82}" ry="${h * .52}"/><ellipse cx="${w * .5}" cy="${h * 1.24}" rx="${w * .66}" ry="${h * .42}"/>
   <ellipse cx="${w * .82}" cy="${h * .4}" rx="${h * .62}" ry="${h * .62}"/><ellipse cx="${w * .82}" cy="${h * .4}" rx="${h * .86}" ry="${h * .86}"/></g></svg>`;
}

export async function band(file, { w = 2550, h = 1500, keybot = null, keybotH = 0.92, keybotX = null, logos = true } = {}) {
  const layers = [];
  if (logos) {
    const kp = await sharp(IMG('marca/kp-blanco.png')).resize({ height: Math.round(h * .30) }).toBuffer(), hub = await sharp(IMG('marca/hub-blanco.png')).resize({ height: Math.round(h * .19) }).toBuffer();
    const kpm = await sharp(kp).metadata();
    layers.push({ input: kp, left: Math.round(w * .07), top: Math.round(h * .16) });
    layers.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="6" height="${Math.round(h * .28)}"><rect width="6" height="${Math.round(h * .28)}" fill="#8fe3ff" opacity=".7"/></svg>`), left: Math.round(w * .07 + kpm.width + w * .035), top: Math.round(h * .17) });
    layers.push({ input: hub, left: Math.round(w * .07 + kpm.width + w * .07), top: Math.round(h * .215) });
  }
  if (keybot) {
    const kb = await sharp(IMG(`keybot/${keybot}.png`)).resize({ height: Math.round(h * keybotH) }).toBuffer(), m = await sharp(kb).metadata();
    layers.push({ input: kb, left: keybotX == null ? w - m.width - Math.round(w * .05) : Math.round(w * keybotX), top: h - m.height - Math.round(h * .03) });
  }
  await sharp(Buffer.from(bgSvg(w, h))).composite(layers).png({ compressionLevel: 9 }).toFile(file);
  return file;
}

export async function cover({ bandFile, kicker, title, subtitle, lines = [], bandHeightIn = 5 }) {
  const data = fs.readFileSync(bandFile);
  const bg = new ImageRun({ type: 'png', data, transformation: { width: 816, height: Math.round(816 * bandHeightIn / 8.5) },
    floating: { horizontalPosition: { relative: HorizontalPositionRelativeFrom.PAGE, offset: 0 }, verticalPosition: { relative: VerticalPositionRelativeFrom.PAGE, offset: 0 }, behindDocument: true, allowOverlap: true, lockAnchor: true },
    altText: { name: 'Portada', description: 'Logos de KeyPoint Systems y Hub Providencia', title: 'Portada' } });
  const twip = in_ => Math.round(in_ * 1440);
  return [
    new Paragraph({ children: [bg], spacing: { after: 0, line: 240 } }),
    new Paragraph({ spacing: { before: twip(bandHeightIn - 1 + 0.35), after: 100 }, children: runs(kicker, { size: 20, bold: true, color: C.cyan, characterSpacing: 40 }) }),
    new Paragraph({ spacing: { after: 160 }, children: runs(title, { size: 56, bold: true, color: C.navy }) }),
    new Paragraph({ spacing: { after: 360 }, border: { bottom: { style: BorderStyle.SINGLE, size: 18, color: C.cyan, space: 10 } }, children: runs(subtitle, { size: 26, color: C.ink }) }),
    ...lines.map(l => new Paragraph({ spacing: { after: 60 }, children: runs(l, { size: 21, color: C.muted }) })),
    new Paragraph({ children: [new PageBreak()] })];
}
