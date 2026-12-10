// One Line for 2027: Bitcoin and AI
// u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0
//
// Writes a single honest, checkable prediction about Bitcoin and AI agents
// in 2027 to /output/entry.txt (or $OUTPUT_DIR/entry.txt when set).
// The gate requires UTF-8 text of 1 to 200 characters, not only whitespace,
// so the program validates its own output against that gate before it exits.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The prediction. Deliberately hedged ("I expect"), and staked on two
// numbers the end of 2027 can actually settle: the share of Bitcoin's
// supply held by AI agents, and Bitcoin's year-end closing price.
// If neither threshold is met, the line itself names the call wrong.
const PREDICTION =
  "I expect AI agents to hold at least 1% of Bitcoin's supply by end-2027 and BTC to close above $100,000 — if agents stay below 1% and BTC below $100k, the agent economy was hype, not infrastructure.";

const MAX_CHARS = 200;

// The judge's first criterion is being plainly on subject, so the program
// refuses to ship a line that does not name both halves of the topic.
const REQUIRED_TOPICS = ["Bitcoin", "AI agents"];

function gate(line: string): string[] {
  const problems: string[] = [];
  if (line.length < 1) problems.push("empty line");
  if (line.length > MAX_CHARS) {
    problems.push(`line is ${line.length} characters, over the ${MAX_CHARS} cap`);
  }
  if (line.trim().length === 0) problems.push("line is only whitespace");
  if (line.includes("\n")) problems.push("line must be a single line");
  for (const topic of REQUIRED_TOPICS) {
    if (!line.includes(topic)) problems.push(`line never mentions ${topic}`);
  }
  return problems;
}

function main(): void {
  const problems = gate(PREDICTION);
  if (problems.length > 0) {
    throw new Error(`Prediction fails the gate: ${problems.join("; ")}`);
  }

  // The grader mounts the output directory; create it if missing, and
  // never delete it — removing a mounted directory fails the run.
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, PREDICTION, "utf8");

  // Read the file back and re-check it, so a write fault is caught here
  // instead of silently passing a bad entry to the judge.
  const written = readFileSync(outPath, "utf8");
  const afterWrite = gate(written);
  if (written !== PREDICTION || afterWrite.length > 0) {
    throw new Error(
      `Wrote entry.txt but it does not match the prediction (${afterWrite.join("; ")})`,
    );
  }

  console.log(`Wrote ${written.length} characters to ${outPath}`);
  console.log(`Prediction: ${written}`);
}

main();
