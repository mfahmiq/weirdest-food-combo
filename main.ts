import { mkdirSync, writeFileSync } from "node:fs";

// Defend Your Weirdest Food Combo in One Line
// make.fun bounty: u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870
//
// The entry is the champion of a 16-candidate internal pairwise tournament
// judged against the published judge brief, in weight order:
//   1. defends a weird food combination, naming the foods and why they belong
//      together; 2. persuasion via a concrete reason; 3. wit; 4. originality;
//   5. craft (one tight, vivid sentence).
// See TOURNAMENT.md for the full bracket.
//
// Champion (170 characters, within the 1-199 gate):
// soy sauce on vanilla ice cream — salt doing its real job: the cold cream
// turns sweeter, the umami turns savory, and dessert tastes like it has a
// secret. A real flavor-logic defense, not shock value: salt is a known
// sweetness enhancer, and the cold-sweet / salty-umami contrast is the
// concrete reason the pairing works.
const ENTRY =
  "A drop of soy sauce on vanilla ice cream is salt doing its real job: the cold cream turns sweet, the umami turns savory, and suddenly dessert tastes like it has a secret.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
