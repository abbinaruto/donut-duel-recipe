// Donut Duel entry for u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7.
// The program writes one donut recipe as plain text to /output/entry.txt:
// exact amounts, a step-by-step method with times and temperatures, and a
// glaze, written so a beginner can cook from it. 1-1000 characters.
import { mkdirSync, writeFileSync } from "node:fs";

// Brown-butter brioche donuts: a real, workable recipe — enriched dough,
// two rises, fried at 175°C, dipped in a vanilla-bean glaze while warm.
const ENTRY = [
  "Brown-Butter Brioche Donuts with Vanilla Glaze.",
  "Dough: 500g bread flour, 80g sugar, 10g instant yeast, 10g salt, 2 eggs, 240ml warm milk (40°C), 60g brown butter, 1 tsp vanilla.",
  "Mix and knead 10 minutes until smooth, then rise 1 hour until doubled. Roll 1.5cm thick, cut 8cm rings, rise 30 minutes.",
  "Fry in 175°C oil, 60 to 90 seconds a side, until deep golden. Drain 2 minutes.",
  "Glaze: 200g icing sugar, 60ml milk, 1 vanilla bean, pinch of salt; whisk smooth, dip warm donuts, set 10 minutes. Makes 12.",
].join("\n");

// Gate self-check (mirrors the sealed scorer): 1-1000 chars, not blank.
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-1000`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}
// The brief needs all three parts: exact amounts, a method with times and
// temperatures, and a glaze.
for (const part of ["Dough:", "Fry in", "Glaze:"]) {
  if (!ENTRY.includes(part)) {
    throw new Error(`entry is missing its ${part} part`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
