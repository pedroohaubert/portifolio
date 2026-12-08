import { WHALE_COLS, WHALE_FRAME0_B64, WHALE_ROWS } from "../data/whaleFrame0";

export interface WhaleStream {
  cols: number;
  rows: number;
  frameCount: number;
  /** Flat reconstructed frames: frame i starts at i * cols * rows */
  frames: Uint8Array;
}

export function decodeBase64(b64: string): Uint8Array {
  const binary = atob(b64);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

export function decodeFrame0(): WhaleStream {
  const frame0 = decodeBase64(WHALE_FRAME0_B64);
  return {
    cols: WHALE_COLS,
    rows: WHALE_ROWS,
    frameCount: 1,
    frames: frame0,
  };
}

export function unpackWhaleBinary(raw: Uint8Array): WhaleStream {
  if (raw.byteLength < 8) {
    throw new Error("Whale stream truncated");
  }
  const magic = String.fromCharCode(raw[0] ?? 0, raw[1] ?? 0, raw[2] ?? 0, raw[3] ?? 0);
  if (magic !== "WHL2") {
    throw new Error(`Unsupported whale stream header: ${magic}`);
  }
  const cols = raw[4] ?? 0;
  const rows = raw[5] ?? 0;
  const frameCount = (raw[6] ?? 0) | ((raw[7] ?? 0) << 8);
  const frameSize = cols * rows;
  const expected = 8 + frameSize * frameCount;

  if (frameSize === 0 || frameCount === 0 || raw.byteLength < expected) {
    throw new Error("Whale stream payload incomplete");
  }

  const frames = new Uint8Array(frameSize * frameCount);
  for (let i = 0; i < frameSize; i++) {
    frames[i] = raw[8 + i] ?? 0;
  }

  for (let f = 1; f < frameCount; f++) {
    const prevOff = (f - 1) * frameSize;
    const curOff = f * frameSize;
    const srcOff = 8 + curOff;
    for (let i = 0; i < frameSize; i++) {
      frames[curOff + i] = (frames[prevOff + i] ?? 0) ^ (raw[srcOff + i] ?? 0);
    }
  }

  return { cols, rows, frameCount, frames };
}

export async function decodeWhaleBuffer(bytes: Uint8Array): Promise<WhaleStream> {
  // Already decompressed raw WHL2 bytes ("WH")
  if (bytes[0] === 0x57 && bytes[1] === 0x48) {
    return unpackWhaleBinary(bytes);
  }
  // GZIP magic header (0x1f 0x8b): decompress via native DecompressionStream
  if (bytes[0] === 0x1f && bytes[1] === 0x8b && typeof DecompressionStream !== "undefined") {
    const copy = new Uint8Array(bytes.byteLength);
    copy.set(bytes);
    const stream = new Blob([copy]).stream().pipeThrough(new DecompressionStream("gzip"));
    const buf = await new Response(stream).arrayBuffer();
    return unpackWhaleBinary(new Uint8Array(buf));
  }
  return unpackWhaleBinary(bytes);
}

let cachedStreamPromise: Promise<WhaleStream> | null = null;

export function fetchWhaleStream(url = "/whale-frames.bin"): Promise<WhaleStream> {
  if (!cachedStreamPromise) {
    cachedStreamPromise = fetch(url)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to load whale stream (${res.status})`);
        }
        return res.arrayBuffer();
      })
      .then((buf) => decodeWhaleBuffer(new Uint8Array(buf)))
      .catch((err) => {
        cachedStreamPromise = null;
        throw err;
      });
  }
  return cachedStreamPromise;
}
