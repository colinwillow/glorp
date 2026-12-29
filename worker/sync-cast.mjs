#!/usr/bin/env node
/* cast/*.md -> src/cast.ts. The markdown is the source; run this after editing one. */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const here = dirname(fileURLToPath(import.meta.url)), dir = join(here, "cast"), out = {};
for (const f of readdirSync(dir).filter((f) => f.endsWith(".md") && f !== "README.md").sort()) {
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]+)$/.exec(readFileSync(join(dir, f), "utf8"));
  if (!m) throw new Error(f + ": needs a --- header");
  const h = Object.fromEntries(m[1].split("\n").map((l) => [l.slice(0, l.indexOf(":")).trim(), l.slice(l.indexOf(":") + 1).trim()]));
  if (!h.name || !h.game || !h.voice) throw new Error(f + ": name, game and voice are all needed");
  const id = f.slice(0, -3); if (!/^[a-z0-9_-]{1,24}$/.test(id)) throw new Error(f + ": bad id");
  out[id] = { name: h.name, game: h.game, voice: h.voice.split(",").map((v) => v.trim()).filter(Boolean), text: m[2].trim() };
}
writeFileSync(join(here, "src", "cast.ts"), "// written by sync-cast.mjs from cast/*.md -- edit those, not this\n" +
  "export type Player = { name: string; game: string; voice: string[]; text: string };\n" +
  "export const CAST: Record<string, Player> = " + JSON.stringify(out, null, 1) + ";\n");
console.log(Object.keys(out).length + " characters");
