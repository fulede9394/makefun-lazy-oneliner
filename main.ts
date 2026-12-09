// Lazy one-liner entry: a single joke, emitted verbatim to the output file.
// The vacuum has seniority now; I just provide the commentary.
import * as fs from "node:fs";
import * as path from "node:path";

interface EntryConfig {
  destination: string;
  joke: string;
  minChars: number;
  maxChars: number;
}

const settings: EntryConfig = {
  destination: "/output/entry.txt",
  joke: "I bought a robot vacuum to handle my chores, and now we both just watch the dust settle like it's a nature documentary.",
  minChars: 1,
  maxChars: 200,
};

function validate(candidate: string, cfg: EntryConfig): string {
  const trimmed = candidate.trim();
  if (trimmed.length < cfg.minChars || trimmed.length > cfg.maxChars) {
    throw new Error(`entry length ${trimmed.length} outside ${cfg.minChars}-${cfg.maxChars}`);
  }
  if (trimmed.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return trimmed;
}

function emit(cfg: EntryConfig): void {
  const finalText = validate(cfg.joke, cfg);
  fs.mkdirSync(path.dirname(cfg.destination), { recursive: true });
  fs.writeFileSync(cfg.destination, finalText, "utf8");
}

emit(settings);
