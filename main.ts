// One Pan, One Perfect Omelette — make.fun entry.
// Writes one complete omelette recipe as plain text to /output/entry.txt.
// Deterministic: no network, no secrets, reads nothing outside this repo.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `ONE PAN, ONE PERFECT OMELETTE

Whisk 3 large eggs, 1 tbsp cold water and 1/4 tsp salt for 30 seconds. The water turns to steam in the curds, so it puffs instead of going flat.

Melt 15 g butter (1 tbsp) in a 20 cm non-stick pan over medium heat. Butter-foam test: when the foam rises, then just quiets, the pan is ready — hot enough to set the eggs without browning them.

Pour in the eggs. Shake and stir 20 seconds, scraping the edges, until soft curds form and the top stays glossy. Scatter 30 g cheddar and 20 g diced ham over one half.

Fold in half, rest 30 seconds off the heat, slide onto a warm plate. Carryover heat finishes the middle, so it stays creamy, never rubbery.

VARIATIONS: Mushroom & thyme — swap the ham for 40 g mushrooms, sauteed first. Tomato & basil — swap the cheddar for 30 g mozzarella, add 30 g diced tomato.

TIPS: Cold eggs whisk into finer curds. Never walk away — 90 seconds from pour to plate keeps it golden. Top wet? Cover the pan 20 seconds off the heat.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
