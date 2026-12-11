// Generates the temporary PNG/ICO brand images (no dependencies):
//   public/images/og-image.png        1200x630  social share image
//   public/images/apple-touch-icon.png 180x180
//   public/favicon.ico                 32x32 (PNG inside ICO)
// Run: node scripts/make-icons.js   (re-run after changing colours)
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => { let c = 0xffffffff; for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const chunk = (type, data) => {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
};
function png(w, h, pixel) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  const S = [[0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]]; // 4x supersampling
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 0;
    for (let x = 0; x < w; x++) {
      let r = 0, g = 0, b = 0, a = 0;
      for (const [dx, dy] of S) { const p = pixel(x + dx, y + dy); r += p[0] * p[3]; g += p[1] * p[3]; b += p[2] * p[3]; a += p[3]; }
      const o = y * (w * 4 + 1) + 1 + x * 4;
      raw[o] = a ? r / a : 0; raw[o + 1] = a ? g / a : 0; raw[o + 2] = a ? b / a : 0; raw[o + 3] = (a / 4) * 255;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

const mix = (c1, c2, t) => c1.map((v, i) => v + (c2[i] - v) * t);
const DEEP = [142, 15, 69], PINK = [232, 62, 140], LIGHT = [255, 156, 198], WHITE = [255, 255, 255];
const inEllipse = (x, y, cx, cy, rx, ry, rot = 0) => {
  const c = Math.cos(rot), s = Math.sin(rot), dx = x - cx, dy = y - cy;
  const u = dx * c + dy * s, v = -dx * s + dy * c;
  return (u * u) / (rx * rx) + (v * v) / (ry * ry) <= 1;
};
// Lotus mark in a 52-unit box (same as favicon.svg)
const lotus = (u, v) => inEllipse(u, v, 26, 25.5, 6, 13.5)
  || inEllipse(u, v, 18.5, 31, 5, 10, -0.9) || inEllipse(u, v, 33.5, 31, 5, 10, 0.9);

function badge(size, bg = true) {
  return png(size, size, (x, y) => {
    const u = (x / size) * 52, v = (y / size) * 52;
    const inCircle = (u - 26) ** 2 + (v - 26) ** 2 <= 26 * 26;
    if (!bg && !inCircle) return [0, 0, 0, 0];
    if (lotus(u, v)) return [...WHITE, 1];
    return [...mix(PINK, DEEP, (u + v) / 104), 1];
  });
}

const out = (p, buf) => { fs.writeFileSync(path.join(__dirname, '..', p), buf); console.log('wrote', p, buf.length, 'bytes'); };

// Social image: gradient + soft circles + large lotus badge
out('public/images/og-image.png', png(1200, 630, (x, y) => {
  let c = mix(mix(DEEP, PINK, x / 1200), LIGHT, Math.max(0, (x - 700) / 900) * (y / 630));
  if ((x - 1050) ** 2 + (y - 120) ** 2 < 180 ** 2) c = mix(c, WHITE, 0.12);
  if ((x - 150) ** 2 + (y - 600) ** 2 < 220 ** 2) c = mix(c, WHITE, 0.08);
  const R = 200, cx = 600, cy = 315;
  if ((x - cx) ** 2 + (y - cy) ** 2 <= R * R) {
    const u = ((x - cx + R) / (2 * R)) * 52, v = ((y - cy + R) / (2 * R)) * 52;
    c = lotus(u, v) ? mix(c, WHITE, 0.95) : mix(c, WHITE, 0.15);
  }
  return [...c, 1];
}));
out('public/images/apple-touch-icon.png', badge(180));
const ico32 = badge(32, false);
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
header[6] = 32; header[7] = 32; header[8] = 0; header[9] = 0;
header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12);
header.writeUInt32LE(ico32.length, 14); header.writeUInt32LE(22, 18);
out('public/favicon.ico', Buffer.concat([header, ico32]));
