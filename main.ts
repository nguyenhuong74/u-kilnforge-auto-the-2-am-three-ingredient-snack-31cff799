import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const entry = `Midnight Kimchi-Cheese Crispy Rice
Ingredients (exactly 3): 1 cup cold leftover rice; 1/2 cup chopped kimchi plus a splash of its juice; 1/2 cup shredded mozzarella or cheddar.
1. Press rice into a hot nonstick pan in one flat layer. Scatter kimchi over it.
2. Leave alone 4 minutes, until the bottom crackles and edges turn golden.
3. Cover with cheese, lid on 1 minute, until melted and stretchy.
4. Fold in half like an omelette. Eat straight from the pan.
Why it hits: crispy, tangy, spicy, gooey in 6 minutes - leftovers turned into the snack you meant to order.`;

const chars = [...entry].length;
if (chars < 1 || chars > 600 || entry.trim().length === 0) {
  throw new Error(`Gate check failed: ${chars} characters (need 1-600, non-whitespace)`);
}

try {
  mkdirSync(dirname("/output/entry.txt"), { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
} catch {
  try {
    writeFileSync("./entry.txt", entry, "utf8");
  } catch {
    process.stdout.write(entry + "\n");
  }
}
console.error(`entry.txt written: ${chars} characters`);
