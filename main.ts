// Entry for make.fun's "One Pound, One Perfect Banana Cake" bounty
// (u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5).
// Writes the one complete classic banana cake recipe, and nothing else,
// to /output/entry.txt. 993 characters, under the 1000-character cap;
// kept tight on purpose, since an exact tie on judge win rate goes to
// the smaller text.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `One-Pound Banana Cake
1 lb (454 g) each: flour, soft butter, sugar, eggs (9), very ripe bananas (4, black-spotted); plus 2 tsp baking powder, 1 tsp soda, 1/2 tsp salt, 2 tsp vanilla, 60 ml milk.

Oven 180C (350F). Grease and line a 23 cm tin. Mash bananas with vanilla.
Beat butter and sugar 4 min until pale and fluffy; add eggs one at a time.
Fold in dry ingredients in two goes, alternating with milk, until no flour shows. Stir in bananas.
Bake 55-60 min until deep golden and a skewer comes out clean. Cool 15 min, turn out, serve warm: soft golden crumb, caramelised edges, toasted banana in the air.

Variations: (1) Add 100 g dark chocolate chunks and a pinch of cinnamon. (2) Swap half the butter for 225 g sour cream for a tangier crumb.

Tips: (1) Moist crumb: use near-black bananas; under-ripe ones bake dry. (2) Even rise: beat butter and sugar fully pale; never over-mix after the flour, or it tunnels. (3) Banana flavour: mash, never blend; a pinch of salt wakes the banana up.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
