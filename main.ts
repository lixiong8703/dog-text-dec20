// The Funniest Text Your Dog Would Send You — one line, at most 160 characters.
// Champion of a 16-candidate tournament (see REQ.md / CANDIDATES.md in the workdir notes).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "Per my last bark: dinner is 4 minutes late, the mailman survived again, and I've taken the good shoe hostage until treats are negotiated.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry length ${line.length} outside 1..160`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line + "\n") throw new Error("read-back mismatch");
console.log(line);
