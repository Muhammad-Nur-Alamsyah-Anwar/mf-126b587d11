import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Libre-Inspired Kitchen Perfume (30 ml)
An original inspired-by blend, not the proprietary formula.

TOP: lavender 0.6 g, mandarin 1.2 g, blackcurrant 1.0 g, petitgrain 0.8 g.
HEART: lavender 0.9 g, orange blossom 1.0 g, jasmine 0.8 g.
BASE: musk 0.8 g, vanilla 1.2 g, cedar 1.0 g, ambergris 0.3 g.
Perfumer's alcohol (or 95% ethanol): 20.4 g.

MIX: On a 0.01 g kitchen scale, weigh the ingredients in grams into a clean 30 ml glass bottle, adding the alcohol last. Cap and swirl 30 seconds.
MACERATE: Seal and store in a cool, dark cupboard for 2 weeks, shaking daily the first week. Filter through a coffee filter into a clean spray bottle.

PATCH TEST: Dab a little on your inner forearm and wait 24 hours. Wash it off and do not wear the perfume if skin turns red, itches or swells.`;

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

function writeEntry(text: string, path: string = OUTPUT_PATH): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(path, text, "utf8");
}

writeEntry(entry);
