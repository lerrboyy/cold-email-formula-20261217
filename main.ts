// Cold Email Formula Any Sales Team Can Send
// Writes one reusable cold email formula to /output/entry.txt (UTF-8, <=1000 chars).
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `SUBJECTS (pick one)
1. {{company}}'s {{trigger}}?
2. how {{peer_company}} hit {{result}}
3. {{pain_point}} at {{company}}?
4. quick idea, {{first_name}}

EMAIL
Hi {{first_name}} — saw {{trigger: recent hire, launch or post}} at {{company}}. Most {{role}} teams then hit {{pain_point}}, usually before it shows in the numbers.
We helped {{peer_company}} {{outcome}}: {{result_with_number}} in {{timeframe}}, without {{usual_tradeoff}}.
Reply "send" and I'll share the 2-minute breakdown for {{company}} — no call needed. Not a priority? Say so and I'll close the loop.
— {{your_name}}, {{your_company}}

FOLLOW-UP (day 3, reply in the same thread)
One more thing worth having either way: I mapped the three places this usually breaks, and how a similar team fixed each one, on a single page. Want me to send it here?
If the timing is off, reply "later" and I'll check back next quarter. No reply and I'll take it as a no and stop here.
`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear the output dir's CONTENTS only — never remove the dir itself
// (the grader's /output is a mount point; removing it throws EBUSY).
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
// Gate self-check before writing: UTF-8 text, 1..1000 characters, not blank,
// and every required piece of the formula present.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 1000 || entry.trim().length === 0) {
  throw new Error(`entry fails gate: ${charCount} chars`);
}
for (const piece of ["SUBJECTS", "EMAIL", "FOLLOW-UP", "{{first_name}}", "{{trigger", 'Reply "send"']) {
  if (!entry.includes(piece)) throw new Error(`entry missing piece: ${piece}`);
}
// The follow-up must stay placeholder-free so it is copy-paste ready as-is.
const followUp = entry.slice(entry.indexOf("FOLLOW-UP"));
if (followUp.includes("{{")) throw new Error("follow-up contains a placeholder");

writeFileSync(join(outDir, "entry.txt"), entry, "utf8");

// Read back and verify byte-for-byte what the judge will read.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== entry) throw new Error("readback mismatch");
console.log(`wrote entry.txt (${charCount} chars, gate ok, readback ok)`);
