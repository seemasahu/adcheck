// Turns prompts/system-prompt.md into apps/web/src/server/system-prompt.ts
// Run after editing the prompt: node scripts/build-prompt.mjs
import { readFileSync, writeFileSync } from "node:fs";
const md = readFileSync(new URL("../prompts/system-prompt.md", import.meta.url), "utf8");
const body = md.split("\n").filter((l) => !l.startsWith("# ") || l.startsWith("# AdCheck system")).filter((l) => !l.startsWith("# ")).join("\n").trim();
const out = `// GENERATED from prompts/system-prompt.md by scripts/build-prompt.mjs. Edit the .md, not this file.\nexport const SYSTEM_PROMPT = ${JSON.stringify(body)};\n`;
writeFileSync(new URL("../apps/web/src/server/system-prompt.ts", import.meta.url), out);
console.log("Wrote apps/web/src/server/system-prompt.ts (" + body.length + " chars)");
