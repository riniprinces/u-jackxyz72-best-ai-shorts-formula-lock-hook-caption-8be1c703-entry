// Best AI Shorts Formula — Lock Hook, Caption & Retention.
//
// A dense, rerunnable 30s Shorts formula (278 chars). Each section is one
// lock: H = hook (first 2s), C = caption system, R = retention beat map,
// T = tool chain + settings, S = how the locks carry across a series.
// The formula is applied beat by beat to the example Short
// "I Let My AI Farm a Testnet While I Slept" inside the R section.
//
// Run: node main.ts  ->  writes the formula to /output/entry.txt.
// Deterministic: same input, same output, every run. Node stdlib only.
import * as fs from "node:fs";
import * as path from "node:path";

const OUT_DIR = "/output";
const OUT_FILE = path.join(OUT_DIR, "entry.txt");

// One string per lock; joined with "|" so the formula stays scannable.
const SECTIONS: string[] = [
  "H:06:00 alarm,phone wallet up;'AI farmed while I slept-how much?' total hidden",
  "C:word-by-word,bold sans,centre-low,hl $/times/verbs",
  "R:0-2 hook,2-10 moves 02:00/03:30/05:00,10-20 1 fail,20-30 balance+Q 2moro",
  "T:CapCut caps,ElevenLabs VO,9:16,cuts 1.5x",
  "S:same H/C,open loop carries",
];

function buildFormula(sections: string[]): string {
  return sections.join("|");
}

function main(): void {
  const formula = buildFormula(SECTIONS);
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(OUT_FILE, formula, "utf8");
  console.log(`wrote ${OUT_FILE} (${formula.length} chars)`);
}

main();
