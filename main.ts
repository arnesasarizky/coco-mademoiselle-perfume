// Mademoiselle, Upside Down — a beginner DIY perfume inspired by
// Coco Mademoiselle's public notes. Deterministic: writes one recipe.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Mademoiselle, Upside Down — 30 ml, about 13%
You need: 30 ml spray bottle, dropper, fragrance oils, 26 ml perfumer's alcohol (or grain alcohol). My twist: build base-first, citrus last, so the sparkle stays on top.

1. Base into the bottle: white musk 12 drops, vanilla 10, patchouli 8, vetiver 4.
2. Heart: May rose 10, jasmine 8, lychee 6.
3. Top last: Sicilian orange 12, bergamot 10. (80 drops, about 4 ml.)
4. Add alcohol, cap, shake 30 seconds. Rest dark 24 hours, shaking once — no long maceration; wearable tonight, rounder tomorrow.
5. Patch-test inside your elbow, wait an hour, spray pulse points.

Bright orange-bergamot opens, rose-jasmine blooms with a lychee lift, then patchouli-vetiver dries soft in vanilla and white musk. Too sweet? +2 bergamot. Too earthy? +2 lychee.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`wrote entry.txt (${[...recipe].length} characters)`);
