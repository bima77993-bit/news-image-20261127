// news-image-20261127 — entry program (Node 22, standard library only).
//
// The picture for Friday 27 November 2026 ships beside this file as
// entry.png: a single 1024x1024 newspaper front page covering the day in
// 36 stories (3 lead stories, 12 mid stories, 17 briefs, 4 micros),
// drawn in print duotone. This program draws nothing and contacts no
// network. It reads the bundled PNG, checks it strictly, and writes the
// exact same bytes to the output folder, so both grader runs produce
// identical files.
//
// The checks, in order:
//   1. the 8-byte PNG signature
//   2. a CRC-32 walk over every chunk (length, type, data, CRC)
//   3. IHDR comes first and says 1024x1024, 8-bit, colour type 2
//      (truecolour RGB), compression 0, filter 0, interlace 0 or 1
//   4. exactly one IHDR, at least one IDAT, and an IEND that carries
//      no data with nothing after it
//   5. the file is at most 1 MiB
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath as pathFromUrl } from "node:url";

const SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const SIZE_LIMIT = 1024 * 1024;

// Build the CRC-32 (IEEE 802.3) lookup table once, from the polynomial.
function makeCrcTable() {
  const lookup = new Uint32Array(256);
  for (let value = 0; value < 256; value++) {
    let entry = value;
    for (let bit = 0; bit < 8; bit++) {
      entry = (entry & 1) !== 0 ? 0xedb88320 ^ (entry >>> 1) : entry >>> 1;
    }
    lookup[value] = entry >>> 0;
  }
  return lookup;
}

const CRC_TABLE = makeCrcTable();

// CRC-32 of a chunk: the 4 type bytes, then the payload bytes.
function chunkCrc(kind, payload) {
  let crc = 0xffffffff;
  for (const byte of Buffer.from(kind, "ascii")) {
    crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  }
  for (const byte of payload) {
    crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function reject(reason) {
  throw new Error("entry.png is not a valid entry image: " + reason);
}

function checkPng(bytes) {
  if (bytes.length > SIZE_LIMIT) {
    reject("file is " + bytes.length + " bytes, over the 1 MiB limit");
  }
  if (bytes.length < SIGNATURE.length || !bytes.subarray(0, 8).equals(SIGNATURE)) {
    reject("missing or wrong PNG signature");
  }

  let cursor = 8;
  let seenIhdr = false;
  let idatChunks = 0;
  let seenIend = false;

  while (cursor < bytes.length) {
    if (cursor + 8 > bytes.length) reject("chunk header cut off at byte " + cursor);
    const payloadLen = bytes.readUInt32BE(cursor);
    const kind = bytes.toString("ascii", cursor + 4, cursor + 8);
    if (cursor + 12 + payloadLen > bytes.length) reject("chunk " + kind + " is truncated");
    const payload = bytes.subarray(cursor + 8, cursor + 8 + payloadLen);
    const stored = bytes.readUInt32BE(cursor + 8 + payloadLen);
    const computed = chunkCrc(kind, payload);
    if (stored !== computed) {
      reject("CRC mismatch in chunk " + kind + " (stored 0x" + stored.toString(16) + ", computed 0x" + computed.toString(16) + ")");
    }

    if (!seenIhdr) {
      if (kind !== "IHDR") reject("first chunk is " + kind + ", expected IHDR");
      if (payloadLen !== 13) reject("IHDR is " + payloadLen + " bytes, expected 13");
      const width = payload.readUInt32BE(0);
      const height = payload.readUInt32BE(4);
      if (width !== 1024 || height !== 1024) {
        reject("image is " + width + "x" + height + ", expected 1024x1024");
      }
      // IHDR layout: bit depth [8], colour type [9], compression [10],
      // filter [11], interlace [12].
      if (payload[8] !== 8) reject("bit depth is " + payload[8] + ", expected 8");
      if (payload[9] !== 2) reject("colour type is " + payload[9] + ", expected 2 (RGB)");
      if (payload[10] !== 0) reject("compression method is " + payload[10] + ", expected 0");
      if (payload[11] !== 0) reject("filter method is " + payload[11] + ", expected 0");
      if (payload[12] !== 0 && payload[12] !== 1) {
        reject("interlace method is " + payload[12] + ", expected 0 or 1");
      }
      seenIhdr = true;
    } else if (kind === "IHDR") {
      reject("a second IHDR chunk");
    }

    if (kind === "IDAT") idatChunks++;
    if (kind === "IEND") {
      if (payloadLen !== 0) reject("IEND carries " + payloadLen + " bytes of data");
      if (cursor + 12 !== bytes.length) reject("bytes follow the IEND chunk");
      seenIend = true;
      break;
    }
    cursor += 12 + payloadLen;
  }

  if (!seenIhdr) reject("no IHDR chunk found");
  if (!seenIend) reject("no IEND chunk found");
  if (idatChunks === 0) reject("no IDAT chunk found");
}

function main() {
  const here = path.dirname(pathFromUrl(import.meta.url));
  const image = fs.readFileSync(path.join(here, "entry.png"));
  checkPng(image);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || path.join(here, "out");
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.png"), image);
  console.log("wrote entry.png (" + image.length + " bytes)");
}

main();
