import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry, split into its comedic beats. Joined, it must stay byte-identical.
const PARTS = [
  // Conventional-commit prefix: it reads like a real fix.
  "fix: teach the autoscaler that ",
  // The setup: an ordinary Monday morning login rush.
  "400 people logging in at 9am on Monday ",
  // The reframe: the traffic is success, not an attack.
  "is the product working, not a DDoS ",
  // The punchline: the autoscaler's misplaced heroism.
  "it should heroically fight off",
];
const ENTRY = PARTS.join("");

// Any code point that would start a new line (LF, CR, VT, FF, NEL, LS, PS).
const LINE_BREAK = /[\n\r\v\f\u0085\u2028\u2029]/u;

// Spec (program/v1): 1-200 code points, a single line, not whitespace-only.
function validate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 200) {
    throw new Error(`entry must be 1-200 code points, got ${length}`);
  }
  if (LINE_BREAK.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.trim() === "") {
    throw new Error("entry must not be empty or whitespace-only");
  }
}

validate(ENTRY);

// Write the entry plus exactly one trailing newline.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
