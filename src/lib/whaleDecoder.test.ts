import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { WHALE_COLS, WHALE_ROWS } from "../data/whaleFrame0";
import { decodeFrame0, decodeWhaleBuffer, unpackWhaleBinary } from "./whaleDecoder";

describe("whale ASCII binary decoder", () => {
  it("decodes precomputed Frame 0 cleanly", () => {
    const stream = decodeFrame0();
    expect(stream.cols).toBe(WHALE_COLS);
    expect(stream.rows).toBe(WHALE_ROWS);
    expect(stream.frameCount).toBe(1);
    expect(stream.frames.byteLength).toBe(WHALE_COLS * WHALE_ROWS);
  });

  it("reconstructs XOR-delta encoded frames accurately", () => {
    const cols = 2;
    const rows = 2;
    const frame0 = new Uint8Array([0x24, 0x35, 0x46, 0x57]);
    const frame1 = new Uint8Array([0x24, 0x99, 0x46, 0xaa]);
    const delta1 = frame1.map((v, i) => v ^ (frame0[i] ?? 0));

    const buf = new Uint8Array(8 + 8);
    buf.set([0x57, 0x48, 0x4c, 0x32, cols, rows, 2, 0], 0); // "WHL2"
    buf.set(frame0, 8);
    buf.set(delta1, 12);

    const unpacked = unpackWhaleBinary(buf);
    expect(unpacked.frameCount).toBe(2);
    expect(Array.from(unpacked.frames.subarray(0, 4))).toEqual(Array.from(frame0));
    expect(Array.from(unpacked.frames.subarray(4, 8))).toEqual(Array.from(frame1));
  });

  it("rejects invalid magic headers", () => {
    const bad = new Uint8Array([0x42, 0x41, 0x44, 0x21, 2, 2, 1, 0, 1, 2, 3, 4]);
    expect(() => unpackWhaleBinary(bad)).toThrow("Unsupported whale stream header");
  });

  it("unpacks public/whale-frames.bin (both raw & gzipped) and matches Frame 0 byte-for-byte", async () => {
    const gz = new Uint8Array(readFileSync("public/whale-frames.bin"));
    const raw = new Uint8Array(gunzipSync(gz));
    const fullFromRaw = await decodeWhaleBuffer(raw);
    const fullFromGz = await decodeWhaleBuffer(gz);
    const frame0 = decodeFrame0();

    expect(fullFromRaw.cols).toBe(frame0.cols);
    expect(fullFromRaw.rows).toBe(frame0.rows);
    expect(fullFromRaw.frameCount).toBeGreaterThan(150);
    expect(fullFromGz.frameCount).toBe(fullFromRaw.frameCount);
    expect(Array.from(fullFromRaw.frames.subarray(0, frame0.frames.length))).toEqual(
      Array.from(frame0.frames),
    );
    expect(Array.from(fullFromGz.frames.subarray(0, frame0.frames.length))).toEqual(
      Array.from(frame0.frames),
    );
  });
});
