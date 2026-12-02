// The Midnight Toast Recipe Contest — entry program.
// Writes one short toast recipe (one slice of bread, four ordinary
// pantry ingredients, fast steps) to /output/entry.txt as UTF-8 text.
// The recipe is 384 characters: cocoa and sugar are stirred together
// before dusting so no bitter patch lands on the tongue, and the butter
// goes on while the toast is still hot so the dust sticks.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe =
  "Midnight Cocoa-Salt Toast. Toast one thick slice of white bread until deep golden, then spread on 1 tablespoon of butter while it is hot, so it melts into the crumb. Stir 1 teaspoon unsweetened cocoa into 1 teaspoon sugar, dust it over the butter and press in a pinch of sea salt with a spoon. The butter turns it to dark chocolate frosting — bitter, sweet, salty, gone in four bites.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
