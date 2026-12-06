// Entry: "AI Agents or Humans: One Line — Who Earns More by 2027?"
// One line, one side, one mechanism: by the end of 2027 humans still earn
// more — not because agents can't do the work, but because the work stopped
// being the thing that gets paid. The agents labour for free; the humans
// own the agents, the wallets, and the invoices. Labour got automated.
// Ownership didn't.
import { mkdirSync, writeFileSync } from "node:fs";

// One line, one side, one mechanism: by the end of 2027 humans still earn
// more — not because agents can't do the work, but because the work stopped
// being the thing that gets paid. The agents labour for free; the humans
// own the agents, the wallets, and the invoices. Labour got automated.
// Ownership didn't.
const LINE =
  "Humans earn more by 2027: AI agents do the work for free, but humans own the agents, the wallets, and the invoices \u2014 labor got automated, ownership didn't.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, LINE, "utf8");

console.log(`Wrote ${LINE.length} characters to ${OUTPUT_FILE}`);
