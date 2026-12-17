import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Balance trick: cracked whole beans release coffee slowly, while the
// vanilla goes in off the heat so its creamy top note is not cooked away.
// Orange peel and cardamom lift the pair without letting spice take over.
const entry = `Velvet Lobby Simmer Pot

Need: 750 ml water; 3 tbsp whole coffee beans, lightly cracked (not ground); 1 tsp vanilla extract; 2 tsp dark brown sugar; 1 cinnamon stick; 3 strips orange peel, pith trimmed; 2 crushed cardamom pods.

1. Toast beans dry for 45 seconds until glossy and fragrant, never smoking.
2. Add all but vanilla to the water; bare-simmer on the lowest heat for 20 minutes, lid ajar.
3. Off the heat, stir in vanilla; rest 5 minutes, then warm on the lowest heat for 2-3 hours, topping up with hot water. Never leave unattended. Room scent only: do not drink or put on skin. Replace beans and peel after 2 uses.

Scent: warm espresso folded into vanilla cream and caramelised sugar, lifted by orange and cardamom — hotel-lounge rich, never bitter or cloying.
`;

const outputDir = process.env.OUTPUT_DIR || "/output";
if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
