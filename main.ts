// Entry for make.fun bounty "Pitch the 1 kg High-Protein Pizza".
// Writes the one-line pitch to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

/** The pitch itself: one text, kept as a single source of truth. */
function buildPitch(): string {
  return "THE 1 KG PROTEIN PIZZA. One full kilogram, 112 grams of protein, zero protein powder. The build: 300 g of 48-hour dough, 250 g of grilled chicken breast (77 g protein), 150 g of real mozzarella (27 g), 100 g of Greek-yogurt white sauce instead of mayo, plus turkey slices, a baked egg, and spinach to close the kilo. It eats like a cheat meal and counts like meal prep. Cut it in four and every slice carries 28 g of protein — a shake you can hold, hot.";
}

function main(): void {
  const text = buildPitch() + "\n";
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
}

main();
