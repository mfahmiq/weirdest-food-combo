import {
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";

// Defend Your Weirdest Food Combo in One Line
// make.fun bounty: u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870
//
// The entry is the champion of a 16-candidate internal pairwise tournament
// judged against the published judge brief, in weight order:
//   1. defends a weird food combination, naming the foods and why they belong
//      together; 2. persuasion via a concrete reason; 3. wit; 4. originality;
//   5. craft (one tight, vivid sentence).
// See TOURNAMENT.md for the full bracket.
//
// Champion (170 characters, within the 1-199 gate):
// soy sauce on vanilla ice cream — salt doing its real job: the cold cream
// turns sweeter, the umami turns savory, and dessert tastes like it has a
// secret. A real flavor-logic defense, not shock value: salt is a known
// sweetness enhancer, and the cold-sweet / salty-umami contrast is the
// concrete reason the pairing works.
const ENTRY =
  "A drop of soy sauce on vanilla ice cream is salt doing its real job: the cold cream turns sweet, the umami turns savory, and suddenly dessert tastes like it has a secret.";

// Bounty gate and output location, grouped so the whole contract lives in
// one place: a single line, 1-199 characters, no trailing newline in the
// file (the file holds exactly the line, nothing else).
const GATE = {
  minLength: 1,
  maxLength: 199,
  outputDir: "/output",
  outputFile: "entry.txt",
} as const;

const OUTPUT_PATH = `${GATE.outputDir}/${GATE.outputFile}`;

// Validate the champion line against the bounty constraints. Throws with a
// concrete reason when the entry fails a check, so a bad line can never be
// written out silently.
function validateEntry(entry: string): void {
  if (entry.length < GATE.minLength || entry.length > GATE.maxLength) {
    throw new Error(
      `entry must be ${GATE.minLength}-${GATE.maxLength} characters, got ${entry.length}`,
    );
  }
  if (entry.includes("\n")) {
    throw new Error("entry must be a single line, but contains a newline");
  }
  if (entry.trim() !== entry) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  // The defense must name the weird combo itself, not gesture at it.
  if (!/soy sauce/i.test(entry) || !/vanilla ice cream/i.test(entry)) {
    throw new Error("entry must name both foods in the combo");
  }
  // One tight sentence: no collapsed-word gaps and a real ending, so a
  // sloppy draft can never slip through as the champion line.
  if (/\s{2,}/.test(entry)) {
    throw new Error("entry must not contain consecutive whitespace");
  }
  if (!/[.!?]$/.test(entry)) {
    throw new Error("entry must end with terminal punctuation");
  }
}

// Write the validated entry to the output path, creating the directory first.
function writeEntry(entry: string): void {
  mkdirSync(GATE.outputDir, { recursive: true });
  writeFileSync(OUTPUT_PATH, entry, "utf8");
}

// Read the written file back and confirm it is byte-identical to the entry
// we intended to write. Any mismatch means the write did not land as
// expected and the run must fail loudly instead of producing a wrong file.
function verifyWrittenOutput(entry: string): void {
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== entry) {
    throw new Error(
      `read-back mismatch: wrote ${entry.length} characters, ` +
        `read back ${written.length} characters`,
    );
  }
  const writtenBytes = Buffer.from(written, "utf8");
  const expectedBytes = Buffer.from(entry, "utf8");
  if (!writtenBytes.equals(expectedBytes)) {
    throw new Error("read-back mismatch: bytes differ from the entry");
  }
}

// Validate, write, then verify — the whole pipeline in one place so the
// order of steps is explicit and cannot drift apart.
function run(): void {
  validateEntry(ENTRY);
  writeEntry(ENTRY);
  verifyWrittenOutput(ENTRY);
  console.log(`Wrote ${ENTRY.length}-character entry to ${OUTPUT_PATH}`);
}

run();
