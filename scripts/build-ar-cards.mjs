// Builds the printed AR cards (README → Approved direction: "AR Scanner"; docs/04-ar-and-3d.md).
//
//   node scripts/build-ar-cards.mjs
//
// For every card in src/features/ar/arCards.ts (AR_CARDS) it renders
//   assets/ar-cards/<target>.png   — the image the app tracks (ARCore Augmented Images)
// and then one printable sheet with all of them:
//   docs/ar-cards/body-explorer-ar-cards.pdf
// The PDF embeds the very same PNGs, so what the school prints is what the app looks for.
//
// Inputs: a render of the app's own model per organ, assets/ar-cards/renders/<organId>.png
// (captured from the 3D viewer), and the organ name and model credit from data/content.json.
// A card is made only for a final model: README says cards are rendered from the final models,
// and a card is remade when its model changes. Add the organ to AR_CARDS when it is ready.
//
// Needs a Chromium browser for headless rendering: Microsoft Edge or Google Chrome, or set
// CHROME=<path>. Dev-only; nothing here ships in the app except the PNGs.

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const content = JSON.parse(fs.readFileSync('data/content.json', 'utf8'));
const cardsSource = fs.readFileSync('src/features/ar/arCards.ts', 'utf8');
const cardWidthM = Number(/CARD_WIDTH_M = ([\d.]+)/.exec(cardsSource)?.[1]);
const cards = [...cardsSource.matchAll(/\{\s*target:\s*'([^']+)',\s*organId:\s*'([^']+)'(?:,\s*view:\s*'([^']+)')?\s*\}/g)].map(
  ([, target, organId, view]) => ({ target, organId, view }),
);
if (!cards.length || !cardWidthM) throw new Error('Could not read AR_CARDS / CARD_WIDTH_M from arCards.ts');

const browser = [
  process.env.CHROME,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find(p => p && fs.existsSync(p));
if (!browser) throw new Error('No Chromium browser found; set CHROME=<path>.');

// Bright Classroom palette (src/theme/tokens.ts, light set).
const ink = '#23262e';
const palette = ['#2f6be0', '#ffc83d', '#cf3355', '#27803c', '#7547d1', '#117a96', '#e8963f', ink];
const CARD_PX = 300; // CSS px; printed at cardWidthM
const SCALE = 3; // card PNG is 900 × 900 px
const BORDER = 34;

// Deterministic, irregular shapes around the edge: ARCore needs plenty of distinct corners and
// contrast to recognise an image, and a plain render on white has too few.
function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32);
}
function borderShapes(seed) {
  const r = rng(seed);
  const shapes = [];
  for (let i = 0; i < 150; i++) {
    const side = Math.floor(r() * 4);
    const along = r() * CARD_PX;
    const across = 3 + r() * (BORDER - 8);
    const [x, y] =
      side === 0 ? [along, across] : side === 1 ? [CARD_PX - across, along] : side === 2 ? [along, CARD_PX - across] : [across, along];
    const size = 4 + r() * 11;
    const fill = palette[Math.floor(r() * palette.length)];
    const rot = Math.floor(r() * 360);
    const kind = Math.floor(r() * 4);
    if (kind === 0) shapes.push(`<circle cx="${x}" cy="${y}" r="${size / 2}" fill="${fill}"/>`);
    else if (kind === 1)
      shapes.push(`<rect x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size * 0.7}" fill="${fill}" transform="rotate(${rot} ${x} ${y})"/>`);
    else if (kind === 2)
      shapes.push(`<polygon points="${x},${y - size / 2} ${x + size / 2},${y + size / 2} ${x - size / 2},${y + size / 2}" fill="${fill}" transform="rotate(${rot} ${x} ${y})"/>`);
    else shapes.push(`<circle cx="${x}" cy="${y}" r="${size / 2.4}" fill="none" stroke="${fill}" stroke-width="2.2"/>`);
  }
  return shapes.join('');
}

const fontUrl = f => pathToFileURL(path.join(ROOT, 'assets/fonts', f)).href;
const fonts = `
@font-face { font-family: Bricolage; font-weight: 800; src: url('${fontUrl('BricolageGrotesque-ExtraBold.ttf')}'); }
@font-face { font-family: Source; font-weight: 600; src: url('${fontUrl('SourceSans3-SemiBold.ttf')}'); }
@font-face { font-family: Source; font-weight: 400; src: url('${fontUrl('SourceSans3-Regular.ttf')}'); }`;

function cardHtml(card, index) {
  const organ = content.organs.find(o => o.id === card.organId);
  if (!organ) throw new Error(`No organ ${card.organId} in content.json`);
  // An organ with several models (views) has one card and one render per view.
  const view = organ.views?.find(v => v.id === card.view);
  if (card.view && !view) throw new Error(`No view ${card.view} for ${card.organId}`);
  const title = view ? `${view.label} ${organ.name.toLowerCase()}` : organ.name;
  const credit = view?.modelCredit ?? organ.modelCredit ?? '';
  const render = path.join(ROOT, 'assets/ar-cards/renders', `${[card.organId, card.view].filter(Boolean).join('-')}.png`);
  if (!fs.existsSync(render)) throw new Error(`Missing render ${render}`);
  return `<!doctype html><html><head><meta charset="utf-8"><style>${fonts}
html,body{margin:0;width:${CARD_PX}px;height:${CARD_PX}px;overflow:hidden;background:#fff}
.card{position:relative;width:${CARD_PX}px;height:${CARD_PX}px;background:#fff}
svg{position:absolute;inset:0}
.inner{position:absolute;inset:${BORDER}px;border:3px solid ${ink};border-radius:14px;overflow:hidden;background:#fff;display:flex;flex-direction:column}
.band{background:#2f6be0;color:#fff;padding:6px 10px 5px;display:flex;align-items:baseline;justify-content:space-between}
.title{font:800 17px/1.05 Bricolage}
.title.long{font-size:13px}
.tag{white-space:nowrap;font:600 9px/1 Source;letter-spacing:.08em;background:#ffc83d;color:#3b2a00;border-radius:999px;padding:3px 6px}
.pic{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;background:#fdeef1}
.pic img{width:100%;height:100%;object-fit:cover}
.pic img.whole{object-fit:contain}
.foot{font:400 6.5px/1.2 Source;color:${ink};padding:3px 8px 4px;text-align:center}
</style></head><body><div class="card">
<svg width="${CARD_PX}" height="${CARD_PX}" viewBox="0 0 ${CARD_PX} ${CARD_PX}">${borderShapes(7919 * (index + 1))}</svg>
<div class="inner">
  <div class="band"><span class="title${view ? ' long' : ''}">${title}</span><span class="tag">AR CARD</span></div>
  <div class="pic"><img class="${view ? 'whole' : ''}" src="${pathToFileURL(render).href}"></div>
  <div class="foot">${credit}</div>
</div></div></body></html>`;
}

function sheetHtml(pngs) {
  const mm = cardWidthM * 1000;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${fonts}
@page{size:A4;margin:12mm}
body{margin:0;font:400 10pt/1.35 Source;color:${ink}}
h1{font:800 16pt/1.1 Bricolage;margin:0 0 2mm}
p{margin:0 0 5mm}
.grid{display:grid;grid-template-columns:repeat(2,${mm + 6}mm);gap:6mm;justify-content:center}
.cut{break-inside:avoid;border:0.3mm dashed #9aa0ab;padding:3mm;width:${mm}mm;height:${mm}mm}
.cut img{display:block;width:${mm}mm;height:${mm}mm}
</style></head><body>
<h1>Body Explorer AR — AR cards</h1>
<p>Print at actual size (100%, no "fit to page"), on matte paper if you can. Cut along the dashed lines.
In the app, open <b>AR Scanner</b> and point the camera at a card. Keep cards flat and well lit.</p>
<div class="grid">${pngs.map(p => `<div class="cut"><img src="${pathToFileURL(p).href}"></div>`).join('')}</div>
</body></html>`;
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ar-cards-'));
const run = args => execFileSync(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', ...args], { stdio: 'ignore' });

fs.mkdirSync('assets/ar-cards', { recursive: true });
fs.mkdirSync('docs/ar-cards', { recursive: true });
const pngs = [];
cards.forEach((card, i) => {
  const html = path.join(tmp, `${card.target}.html`);
  fs.writeFileSync(html, cardHtml(card, i));
  const out = path.join(ROOT, 'assets/ar-cards', `${card.target}.png`);
  run([`--force-device-scale-factor=${SCALE}`, `--window-size=${CARD_PX},${CARD_PX}`, '--virtual-time-budget=3000', `--screenshot=${out}`, pathToFileURL(html).href]);
  pngs.push(out);
  console.log(`Wrote ${path.relative(ROOT, out)}`);
});

const sheet = path.join(tmp, 'sheet.html');
fs.writeFileSync(sheet, sheetHtml(pngs));
const pdf = path.join(ROOT, 'docs/ar-cards/body-explorer-ar-cards.pdf');
run(['--no-pdf-header-footer', '--virtual-time-budget=3000', `--print-to-pdf=${pdf}`, pathToFileURL(sheet).href]);
console.log(`Wrote ${path.relative(ROOT, pdf)} (${cards.length} card${cards.length === 1 ? '' : 's'}, ${cardWidthM * 1000} mm wide)`);
fs.rmSync(tmp, { recursive: true, force: true });
