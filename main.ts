// one-line-cat-joke — program/v1 entry for
// u-aldy998-the-one-line-cat-joke-that-lands-a7b18262
// Writes a single one-line cat joke to /output/entry.txt.
// Deterministic: the same joke on every run. No network, no secrets,
// no reads outside this repo.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const JOKE =
  "My cat only sits on my laptop while I'm working — she's not being affectionate, she's middle management.";

const outDir = "/output";
// Never remove /output itself (the grader mounts it root-owned);
// only delete its contents.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(`${outDir}/${name}`, { recursive: true, force: true });
}
writeFileSync(`${outDir}/entry.txt`, JOKE, "utf8");
