// Entry: "AI Agents or Humans: One Line — Who Earns More by 2027?"
// v2 (coordinator revision): liability replaces ownership as the mechanism.
// One line, one side, one mechanism: by the end of 2027 humans still earn
// more — not because agents can't do the work, but because the money follows
// whoever can be sued. An agent bills by the token; a human bills by the
// outcome. Agents can't sign a contract, take the blame, or hold a wallet —
// so the paycheck goes to the accountable party, not the productive one.
import { mkdirSync, writeFileSync } from "node:fs";

// One line, one side, one mechanism: liability. Agents bill by the token,
// humans bill by the outcome — and the money follows whoever can be sued,
// not whoever did the work.
const LINE =
  "Humans earn more by 2027: agents bill by the token, humans bill by the outcome \u2014 the money follows whoever can be sued, not whoever did the work.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, LINE, "utf8");

console.log(`Wrote ${LINE.length} characters to ${OUTPUT_FILE}`);
