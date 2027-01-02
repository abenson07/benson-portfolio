import { readFileSync } from "node:fs";
import path from "node:path";

export type Signature = { viewBox: string; paths: string[] };

/**
 * The intro's signature comes from public/signature.svg: every <path> is drawn
 * as a pen stroke, in document order, so keep them in writing order and without
 * transforms.
 */
export function readSignature(): Signature {
  const svg = readFileSync(
    path.join(process.cwd(), "public", "signature.svg"),
    "utf8",
  );

  return {
    viewBox: svg.match(/viewBox="([^"]+)"/)?.[1] ?? "0 0 1425 720",
    paths: Array.from(svg.matchAll(/<path\b[^>]*?\sd="([^"]+)"/g), (m) => m[1]),
  };
}
