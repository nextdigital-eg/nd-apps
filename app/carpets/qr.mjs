/**
 * qr.mjs — minimal QR Code encoder (byte mode, error correction level M), versions 1-10.
 * No dependencies. Used so receipts can print a QR fully offline.
 * Verified by decoding the rendered output with OpenCV (see test-qr.py).
 */

// [ecCodewordsPerBlock, [[blockCount, dataCodewordsPerBlock], ...]]
const EC_M = {
  1: [10, [[1, 16]]],
  2: [16, [[1, 28]]],
  3: [26, [[1, 44]]],
  4: [18, [[2, 32]]],
  5: [24, [[2, 43]]],
  6: [16, [[4, 27]]],
  7: [18, [[4, 31]]],
  8: [22, [[2, 38], [2, 39]]],
  9: [22, [[3, 36], [2, 37]]],
  10: [26, [[4, 43], [1, 44]]],
};

const ALIGN = {
  1: [], 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30],
  6: [6, 34], 7: [6, 22, 38], 8: [6, 24, 42], 9: [6, 26, 46], 10: [6, 28, 50],
};

const EC_BITS = { L: 1, M: 0, Q: 3, H: 2 };

/* ---------- bit buffer ---------- */
class Bits {
  constructor() { this.bits = []; }
  put(value, length) {
    for (let i = length - 1; i >= 0; i--) this.bits.push((value >>> i) & 1);
  }
  get length() { return this.bits.length; }
  toBytes() {
    const out = [];
    for (let i = 0; i < this.bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | (this.bits[i + j] ?? 0);
      out.push(b);
    }
    return out;
  }
}

/* ---------- Reed-Solomon over GF(256) ---------- */
const EXP = new Uint8Array(512);
const LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
})();

const gfMul = (a, b) => (a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]);

function rsGenerator(degree) {
  let poly = [1];
  for (let i = 0; i < degree; i++) {
    const next = new Array(poly.length + 1).fill(0);
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], EXP[i]);
    }
    poly = next;
  }
  return poly;
}

function rsRemainder(data, degree) {
  const gen = rsGenerator(degree);
  const rem = new Array(degree).fill(0);
  for (const byte of data) {
    const factor = byte ^ rem[0];
    rem.shift();
    rem.push(0);
    for (let i = 0; i < degree; i++) rem[i] ^= gfMul(gen[i + 1], factor);
  }
  return rem;
}

/* ---------- matrix helpers ---------- */
const makeMatrix = (size) => Array.from({ length: size }, () => new Array(size).fill(null));

function placeFinder(m, reserved, row, col) {
  for (let r = -1; r <= 7; r++) {
    for (let c = -1; c <= 7; c++) {
      const rr = row + r, cc = col + c;
      if (rr < 0 || rr >= m.length || cc < 0 || cc >= m.length) continue;
      const inRing = (r >= 0 && r <= 6 && (c === 0 || c === 6)) || (c >= 0 && c <= 6 && (r === 0 || r === 6));
      const inCore = r >= 2 && r <= 4 && c >= 2 && c <= 4;
      m[rr][cc] = inRing || inCore ? 1 : 0;
      reserved[rr][cc] = true;
    }
  }
}

function placeAlignment(m, reserved, version) {
  const pos = ALIGN[version];
  for (const r of pos) {
    for (const c of pos) {
      if (reserved[r][c]) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const ring = Math.max(Math.abs(dr), Math.abs(dc));
          m[r + dr][c + dc] = ring === 1 ? 0 : 1;
          reserved[r + dr][c + dc] = true;
        }
      }
    }
  }
}

function placeTiming(m, reserved) {
  for (let i = 8; i < m.length - 8; i++) {
    if (!reserved[6][i]) { m[6][i] = i % 2 === 0 ? 1 : 0; reserved[6][i] = true; }
    if (!reserved[i][6]) { m[i][6] = i % 2 === 0 ? 1 : 0; reserved[i][6] = true; }
  }
}

function reserveFormat(m, reserved) {
  const size = m.length;
  for (let i = 0; i < 9; i++) {
    if (!reserved[8][i]) reserved[8][i] = true;
    if (!reserved[i][8]) reserved[i][8] = true;
  }
  for (let i = 0; i < 8; i++) {
    reserved[8][size - 1 - i] = true;
    reserved[size - 1 - i][8] = true;
  }
  reserved[size - 8][8] = true;
}

function placeFormat(m, ecLevel, mask) {
  const size = m.length;
  const data = (EC_BITS[ecLevel] << 3) | mask;
  let rem = data;
  for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
  const bits = ((data << 10) | rem) ^ 0x5412;
  const bit = (i) => (bits >>> i) & 1;
  // first copy (the one decoders read): bits 0-5 up column 8 (rows 0-5), bit 6 at (7,8),
  // bit 7 at (8,8), bit 8 at (8,7), bits 9-14 along row 8 (cols 5..0).
  for (let i = 0; i <= 5; i++) m[i][8] = bit(i);
  m[7][8] = bit(6);
  m[8][8] = bit(7);
  m[8][7] = bit(8);
  for (let i = 9; i < 15; i++) m[8][14 - i] = bit(i);
  // second copy: bits 0-6 up column 8 (rows size-1..size-7), bits 7-14 along row 8
  // (cols size-8..size-1), dark module at (size-8, 8). No cell is left unwritten.
  for (let i = 0; i < 7; i++) m[size - 1 - i][8] = bit(i);
  for (let i = 7; i < 15; i++) m[8][size - 15 + i] = bit(i);
  m[size - 8][8] = 1; // dark module
}

function placeVersion(m, reserved, version) {
  if (version < 7) return;
  const size = m.length;
  let rem = version;
  for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
  const bits = (version << 12) | rem;
  for (let i = 0; i < 18; i++) {
    const bit = (bits >>> i) & 1;
    const a = Math.floor(i / 3), b = i % 3;
    m[size - 11 + b][a] = bit;
    m[a][size - 11 + b] = bit;
    reserved[size - 11 + b][a] = true;
    reserved[a][size - 11 + b] = true;
  }
}

function placeData(m, reserved, codewords) {
  const size = m.length;
  let bitIndex = 0;
  let upward = true;
  for (let col = size - 1; col > 0; col -= 2) {
    if (col === 6) col--;
    for (let i = 0; i < size; i++) {
      const row = upward ? size - 1 - i : i;
      for (let k = 0; k < 2; k++) {
        const c = col - k;
        if (reserved[row][c]) continue;
        const byte = codewords[bitIndex >> 3];
        const bit = byte === undefined ? 0 : (byte >>> (7 - (bitIndex & 7))) & 1;
        m[row][c] = bit;
        bitIndex++;
      }
    }
    upward = !upward;
  }
}

const MASKS = [
  (r, c) => (r + c) % 2 === 0,
  (r) => r % 2 === 0,
  (r, c) => c % 3 === 0,
  (r, c) => (r + c) % 3 === 0,
  (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
  (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
  (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
  (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
];

function applyMask(m, reserved, mask) {
  const out = m.map((row) => row.slice());
  const f = MASKS[mask];
  for (let r = 0; r < m.length; r++) {
    for (let c = 0; c < m.length; c++) {
      if (!reserved[r][c] && f(r, c)) out[r][c] ^= 1;
    }
  }
  return out;
}

function penalty(m) {
  const size = m.length;
  let score = 0;
  const lines = [];
  for (let i = 0; i < size; i++) {
    lines.push(m[i].slice());
    lines.push(m.map((row) => row[i]));
  }
  for (const line of lines) {
    let run = 1;
    for (let i = 1; i <= size; i++) {
      if (i < size && line[i] === line[i - 1]) run++;
      else { if (run >= 5) score += 3 + (run - 5); run = 1; }
    }
    const s = line.join('');
    for (const pat of ['10111010000', '00001011101']) {
      let idx = s.indexOf(pat);
      while (idx !== -1) { score += 40; idx = s.indexOf(pat, idx + 1); }
    }
  }
  for (let r = 0; r < size - 1; r++) {
    for (let c = 0; c < size - 1; c++) {
      const v = m[r][c];
      if (v === m[r][c + 1] && v === m[r + 1][c] && v === m[r + 1][c + 1]) score += 3;
    }
  }
  let dark = 0;
  for (const row of m) for (const v of row) dark += v;
  const ratio = (dark * 100) / (size * size);
  score += Math.floor(Math.abs(ratio - 50) / 5) * 10;
  return score;
}

function dataCodewordCount(version) {
  return EC_M[version][1].reduce((a, [n, d]) => a + n * d, 0);
}

function buildCodewords(bytes, version) {
  const [ecLen, groups] = EC_M[version];
  const capacity = dataCodewordCount(version);
  const bits = new Bits();
  bits.put(0b0100, 4);                         // byte mode
  bits.put(bytes.length, version < 10 ? 8 : 16); // character count
  for (const b of bytes) bits.put(b, 8);
  const capacityBits = capacity * 8;
  if (bits.length > capacityBits) throw new Error('data too long for version ' + version);
  bits.put(0, Math.min(4, capacityBits - bits.length)); // terminator
  while (bits.length % 8 !== 0) bits.put(0, 1);
  const data = bits.toBytes();
  const pads = [0xec, 0x11];
  for (let i = 0; data.length < capacity; i++) data.push(pads[i % 2]);

  // split into blocks
  const blocks = [];
  let offset = 0;
  for (const [count, len] of groups) {
    for (let i = 0; i < count; i++) {
      const chunk = data.slice(offset, offset + len);
      offset += len;
      blocks.push({ data: chunk, ec: rsRemainder(chunk, ecLen) });
    }
  }
  // interleave
  const out = [];
  const maxData = Math.max(...blocks.map((b) => b.data.length));
  for (let i = 0; i < maxData; i++) for (const b of blocks) if (i < b.data.length) out.push(b.data[i]);
  for (let i = 0; i < ecLen; i++) for (const b of blocks) out.push(b.ec[i]);
  return out;
}

/** Encodes text into a QR matrix. Returns {version, mask, size, modules}. */
export function encodeQR(text, { ecLevel = 'M', minVersion = 1, maxVersion = 10 } = {}) {
  if (ecLevel !== 'M') throw new Error('only EC level M is implemented');
  const bytes = new TextEncoder().encode(text);
  let version = minVersion;
  while (version <= maxVersion) {
    const capacityBits = dataCodewordCount(version) * 8;
    const needed = 4 + (version < 10 ? 8 : 16) + bytes.length * 8;
    if (needed <= capacityBits) break;
    version++;
  }
  if (version > maxVersion) throw new Error('data too long for versions 1-' + maxVersion);

  const codewords = buildCodewords(bytes, version);
  const size = version * 4 + 17;
  const base = makeMatrix(size);
  const reserved = makeMatrix(size).map((row) => row.map(() => false));

  placeFinder(base, reserved, 0, 0);
  placeFinder(base, reserved, 0, size - 7);
  placeFinder(base, reserved, size - 7, 0);
  placeAlignment(base, reserved, version);
  placeTiming(base, reserved);
  reserveFormat(base, reserved);
  placeVersion(base, reserved, version);
  placeData(base, reserved, codewords);

  let best = null;
  for (let mask = 0; mask < 8; mask++) {
    const candidate = applyMask(base, reserved, mask);
    placeFormat(candidate, ecLevel, mask);
    const score = penalty(candidate);
    if (!best || score < best.score) best = { score, mask, modules: candidate };
  }
  return { version, mask: best.mask, size, modules: best.modules };
}

/** SVG string for the matrix (for printing). */
export function toSVG(qr, { scale = 4, margin = 4, dark = '#000', light = '#fff' } = {}) {
  const dim = (qr.size + margin * 2) * scale;
  let path = '';
  for (let r = 0; r < qr.size; r++) {
    for (let c = 0; c < qr.size; c++) {
      if (qr.modules[r][c]) path += `M${(c + margin) * scale} ${(r + margin) * scale}h${scale}v${scale}h-${scale}z`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${dim}" height="${dim}" viewBox="0 0 ${dim} ${dim}" shape-rendering="crispEdges"><rect width="${dim}" height="${dim}" fill="${light}"/><path d="${path}" fill="${dark}"/></svg>`;
}

/**
 * PNG data URL at an exact integer module size, so the code stays crisp on screen
 * and on paper (no fractional module widths from CSS scaling).
 */
export function toDataURL(qr, { scale = 6, margin = 4 } = {}) {
  const dim = (qr.size + margin * 2) * scale;
  const canvas = document.createElement('canvas');
  canvas.width = dim;
  canvas.height = dim;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, dim, dim);
  ctx.fillStyle = '#000';
  for (let r = 0; r < qr.size; r++) {
    for (let c = 0; c < qr.size; c++) {
      if (qr.modules[r][c]) ctx.fillRect((c + margin) * scale, (r + margin) * scale, scale, scale);
    }
  }
  return canvas.toDataURL('image/png');
}

/** Plain text rows of 0/1, handy for tests and printing to a thermal printer. */
export function toRows(qr) {
  return qr.modules.map((row) => row.join(''));
}
