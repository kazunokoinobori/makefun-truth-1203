// One Sentence, One Unpopular Truth — everybody claims to be busy;
// almost nobody is doing anything. The program writes that single
// sentence to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR); the sentence
// is a fixed string, so every run produces the same bytes.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const truth = "Everyone's busy; almost nobody is doing anything.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const out = join(dir, "entry.txt");
writeFileSync(out, truth + "\n", "utf8");
chmodSync(out, 0o644);
