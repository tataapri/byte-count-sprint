import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const buf = readFileSync("/input/" + name);
const counts = new Uint32Array(256);
const len = buf.length;
for (let i = 0; i < len; i++) counts[buf[i]]++;
let out = "";
for (let b = 0; b < 256; b++) {
  const c = counts[b];
  if (c) out += b + " " + c + "\n";
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/" + name.slice(0, -3) + ".out", out);
