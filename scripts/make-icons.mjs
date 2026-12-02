// Builds the firm's SA seal (public/logo.svg) and the Saphal Hub app icon (SH initials) in every size.
// The letters are converted to outlines from Cormorant Garamond (SIL Open Font Licence),
// so the mark looks the same on every device and needs no font at runtime.
// Run: npm run icons

import fs from 'node:fs';
import path from 'node:path';
import opentype from 'opentype.js';
import sharp from 'sharp';

const NAVY = '#16273c';
const NAVY_2 = '#1e3651';
const GOLD = '#c9a24a';
const CREAM = '#fdfbf6';

const fontFile = 'node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff';
const buf = fs.readFileSync(fontFile);
const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));

// Lay out "S" and "A" with a slight overlap for a joined monogram, centred in a 512 box.
function lettersPath(size, cx, baseline) {
  const s = font.getPath('S', 0, 0, size);
  const a = font.getPath('A', 0, 0, size);
  const bs = s.getBoundingBox();
  const ba = a.getBoundingBox();
  const gap = -size * 0.02;
  const total = (bs.x2 - bs.x1) + gap + (ba.x2 - ba.x1);
  const x0 = cx - total / 2;
  const sp = font.getPath('S', x0 - bs.x1, baseline, size);
  const ap = font.getPath('A', x0 + (bs.x2 - bs.x1) + gap - ba.x1, baseline, size);
  return sp.toPathData(2) + ap.toPathData(2);
}

const letters = lettersPath(250, 256, 326);

// Two letters side by side, centred on cx, with a small overlap.
function pairPath(a, b, size, cx, baseline, gapRatio = 0.0) {
  const pa = font.getPath(a, 0, 0, size).getBoundingBox();
  const pb = font.getPath(b, 0, 0, size).getBoundingBox();
  const gap = size * gapRatio;
  const total = (pa.x2 - pa.x1) + gap + (pb.x2 - pb.x1);
  const x0 = cx - total / 2;
  return font.getPath(a, x0 - pa.x1, baseline, size).toPathData(3) + font.getPath(b, x0 + (pa.x2 - pa.x1) + gap - pb.x1, baseline, size).toPathData(3);
}
const sh = pairPath('S', 'H', 236, 256, 318, 0.01);

const GREEN = '#4a772a';
const GREEN_L = '#7fae4f';
const GOLD_D = '#b98a24';
const NAVY_L = '#2f5a86';

// An arc of the ring between two angles (degrees, 0 at the top, clockwise).
const arc = (r, a0, a1) => {
  const p = (a) => [256 + r * Math.sin(a * Math.PI / 180), 256 - r * Math.cos(a * Math.PI / 180)];
  const [x0, y0] = p(a0); const [x1, y1] = p(a1);
  return `M${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
};

// Saphal Hub icon: deep navy to blue field, a ring in gold, green and cream segments (the hub),
// cream SH initials, a gold rule and a green tick from the firm's seal.
const hubArt = () => `
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${NAVY_L}"/><stop offset=".55" stop-color="${NAVY_2}"/><stop offset="1" stop-color="${NAVY}"/></linearGradient>
    <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2bd62"/><stop offset="1" stop-color="${GOLD_D}"/></linearGradient>
    <linearGradient id="gr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${GREEN_L}"/><stop offset="1" stop-color="${GREEN}"/></linearGradient>
    <linearGradient id="tx" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="${CREAM}"/></linearGradient>
  </defs>
  <rect width="512" height="512" fill="url(#bg)"/>
  <circle cx="256" cy="256" r="196" fill="${NAVY}" opacity=".35"/>
  <g fill="none" stroke-linecap="round" stroke-width="22">
    <path d="${arc(196, 12, 196)}" stroke="url(#gd)"/>
    <path d="${arc(196, 212, 290)}" stroke="url(#gr)"/>
    <path d="${arc(196, 306, 356)}" stroke="${CREAM}" opacity=".9"/>
  </g>
  <path d="${sh}" fill="url(#tx)"/>
  <rect x="176" y="346" width="132" height="8" rx="4" fill="url(#gd)"/>
  <path d="M318 350 l14 14 l28 -32" fill="none" stroke="url(#gr)" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`;

// Full monogram on a round seal: navy disc, fine gold ring, cream letters, gold rule.
const seal = (bg = true) => `
  ${bg ? `<circle cx="256" cy="256" r="248" fill="${NAVY}"/>` : ''}
  <circle cx="256" cy="256" r="226" fill="none" stroke="${GOLD}" stroke-width="5"/>
  <circle cx="256" cy="256" r="214" fill="none" stroke="${GOLD}" stroke-width="1.5" opacity=".7"/>
  <path d="${letters}" fill="${CREAM}"/>
  <rect x="196" y="356" width="120" height="4" rx="2" fill="${GOLD}"/>
  <circle cx="256" cy="382" r="5" fill="${GOLD}"/>`;

const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="Saphal and Associates monogram">${seal()}</svg>\n`;

// App icon: full bleed square (iOS applies its own corner mask). pad shrinks the art for maskable safe zones.
const appIcon = (pad = 0) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="${NAVY}"/>
  <g transform="translate(${256 * pad} ${256 * pad}) scale(${1 - pad})">${hubArt()}</g>
</svg>`;

// Favicon: simplified for 16 to 32 px, letters only on navy.
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${NAVY_L}"/><stop offset="1" stop-color="${NAVY}"/></linearGradient></defs><rect width="512" height="512" rx="112" fill="url(#b)"/><path d="${sh}" fill="${CREAM}" transform="translate(256 300) scale(1.27) translate(-256 -270)"/><rect x="146" y="398" width="160" height="14" rx="7" fill="${GOLD}"/><rect x="326" y="398" width="40" height="14" rx="7" fill="${GREEN_L}"/></svg>\n`;

fs.mkdirSync('public/icons', { recursive: true });
fs.writeFileSync('public/logo.svg', logoSvg);
fs.writeFileSync('public/favicon.svg', faviconSvg);
fs.writeFileSync('public/icons/app-icon.svg', appIcon(0));

const png = (svg, size, out) => sharp(Buffer.from(svg), { density: 300 }).resize(size, size).png({ compressionLevel: 9 }).toFile(out);

await Promise.all([
  png(appIcon(0), 512, 'public/icons/icon-512.png'),
  png(appIcon(0), 192, 'public/icons/icon-192.png'),
  png(appIcon(0.2), 512, 'public/icons/icon-maskable-512.png'),
  png(appIcon(0), 180, 'public/apple-touch-icon.png'),
  png(appIcon(0), 180, 'public/icons/apple-touch-icon-180.png'),
  png(appIcon(0), 167, 'public/icons/apple-touch-icon-167.png'),
  png(appIcon(0), 152, 'public/icons/apple-touch-icon-152.png'),
  png(appIcon(0), 120, 'public/icons/apple-touch-icon-120.png'),
  png(faviconSvg, 32, 'public/favicon-32.png'),
  png(logoSvg, 256, 'public/icons/logo-256.png'),
]);
console.log('Icons written to public/ and public/icons/');
