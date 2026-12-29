// Gera os ícones PNG do PWA (192 e 512) a partir do desenho da marca.
// Roda automaticamente antes de cada build (ver "build" no package.json),
// então funciona igual no computador, na Vercel e no GitHub Pages.
// Os PNGs gerados não vão para o repositório (estão no .gitignore).
import { deflateSync } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const NAVY = [23, 42, 66];
const GREEN = [15, 138, 101];
const WHITE = [255, 255, 255];

function roundedRect(x, y, x0, y0, x1, y1, radius) {
  const cx = Math.min(Math.max(x, x0 + radius), x1 - radius);
  const cy = Math.min(Math.max(y, y0 + radius), y1 - radius);
  return (x - cx) ** 2 + (y - cy) ** 2 <= radius ** 2 && x >= x0 && x <= x1 && y >= y0 && y <= y1;
}

function bar(x, y, cx, y0, y1, halfWidth) {
  const cy = Math.min(Math.max(y, y0 + halfWidth), y1 - halfWidth);
  return (x - cx) ** 2 + (y - cy) ** 2 <= halfWidth ** 2;
}

function pixel(u, v) {
  if (!roundedRect(u, v, 0, 0, 1, 1, 0.22)) return [0, 0, 0, 0];
  let color = [...NAVY, 255];
  const bubble = roundedRect(u, v, 0.25, 0.2, 0.75, 0.66, 0.125);
  const tail = u >= 0.28 && u <= 0.43 && v >= 0.6 && v <= 0.78 && v - 0.6 <= (u - 0.28) * 1.2;
  if (bubble || tail) color = [...WHITE, 255];
  for (const [cx, y0, y1] of [
    [0.387, 0.41, 0.52],
    [0.5, 0.34, 0.59],
    [0.613, 0.41, 0.52],
  ]) {
    if (bar(u, v, cx, y0, y1, 0.026)) color = [...GREEN, 255];
  }
  return color;
}

function render(size) {
  const rows = [];
  const steps = [-1 / 3, 0, 1 / 3];
  for (let py = 0; py < size; py++) {
    const row = Buffer.alloc(1 + size * 4);
    for (let px = 0; px < size; px++) {
      const totals = [0, 0, 0, 0];
      for (const dy of steps) {
        for (const dx of steps) {
          const [r, g, b, a] = pixel((px + 0.5 + dx) / size, (py + 0.5 + dy) / size);
          totals[0] += r * a;
          totals[1] += g * a;
          totals[2] += b * a;
          totals[3] += a;
        }
      }
      const offset = 1 + px * 4;
      if (totals[3] > 0) {
        row[offset] = Math.round(totals[0] / totals[3]);
        row[offset + 1] = Math.round(totals[1] / totals[3]);
        row[offset + 2] = Math.round(totals[2] / totals[3]);
        row[offset + 3] = Math.round(totals[3] / 9);
      }
    }
    rows.push(row);
  }
  return Buffer.concat(rows);
}

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(kind, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(kind, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, crc]);
}

function writePng(path, size) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bits por canal
  ihdr[9] = 6; // RGBA
  const png = Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(render(size), { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
  writeFileSync(path, png);
  console.log(`gerado ${path} (${size}x${size})`);
}

const iconsDir = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "icons");
mkdirSync(iconsDir, { recursive: true });
writePng(join(iconsDir, "icon-192.png"), 192);
writePng(join(iconsDir, "icon-512.png"), 512);
