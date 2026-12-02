// Builds the SA monogram and every icon size from it.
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

// Full monogram on a round seal: navy disc, fine gold ring, cream letters, gold rule.
const seal = (bg = true) => `
  ${bg ? `<circle cx="256" cy="256" r="248" fill="${NAVY}"/>` : ''}
  <circle cx="256" cy="256" r="226" fill="none" stroke="${GOLD}" stroke-width="5"/>
  <circle cx="256" cy="256" r="214" fill="none" stroke="${GOLD}" stroke-width="1.5" opacity=".7"/>
  <path d="${letters}" fill="${CREAM}"/>
  <rect x="196" y="356" width="120" height="4" rx="2" fill="${GOLD}"/>
  <circle cx="256" cy="382" r="5" fill="${GOLD}"/>`;

const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="Saphal and Associates monogram">${seal()}</svg>\n`;

// App icon: full bleed navy square (iOS applies its own corner mask), seal content centred.
const appIcon = (pad = 0) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${NAVY_2}"/><stop offset="1" stop-color="${NAVY}"/></linearGradient></defs>
  <rect width="512" height="512" fill="url(#g)"/>
  <g transform="translate(${256 - 256 * (1 - pad)} ${256 - 256 * (1 - pad)}) scale(${1 - pad})">${seal(false)}</g>
</svg>`;

// Favicon: simplified for 16 to 32 px, letters only on navy.
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="112" fill="${NAVY}"/><path d="${lettersPath(300, 256, 360)}" fill="${CREAM}"/><rect x="176" y="404" width="160" height="10" rx="5" fill="${GOLD}"/></svg>\n`;

fs.mkdirSync('public/icons', { recursive: true });
fs.writeFileSync('public/logo.svg', logoSvg);
fs.writeFileSync('public/favicon.svg', faviconSvg);

const png = (svg, size, out) => sharp(Buffer.from(svg), { density: 300 }).resize(size, size).png({ compressionLevel: 9 }).toFile(out);

await Promise.all([
  png(appIcon(0.04), 512, 'public/icons/icon-512.png'),
  png(appIcon(0.04), 192, 'public/icons/icon-192.png'),
  png(appIcon(0.2), 512, 'public/icons/icon-maskable-512.png'),
  png(appIcon(0.04), 180, 'public/apple-touch-icon.png'),
  png(appIcon(0.04), 180, 'public/icons/apple-touch-icon-180.png'),
  png(appIcon(0.04), 167, 'public/icons/apple-touch-icon-167.png'),
  png(appIcon(0.04), 152, 'public/icons/apple-touch-icon-152.png'),
  png(appIcon(0.04), 120, 'public/icons/apple-touch-icon-120.png'),
  png(faviconSvg, 32, 'public/favicon-32.png'),
  png(logoSvg, 256, 'public/icons/logo-256.png'),
]);
console.log('Icons written to public/ and public/icons/');
