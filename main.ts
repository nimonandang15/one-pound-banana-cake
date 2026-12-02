import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One complete classic banana cake on one pound each of flour, butter,
// sugar, eggs and very ripe bananas — amounts in pounds and grams, mixing
// and baking steps with times and temperatures, two variations, three
// fail-proof tips (moist crumb, even rise, banana flavour).
const entry =
  "One-Pound Banana Cake: 1 lb (454 g) plain flour, 1 lb (454 g) soft butter, 1 lb (454 g) caster sugar, " +
  "1 lb (454 g) eggs (about 9), 1 lb (454 g) very ripe bananas (about 4, black-spotted). Cream butter and sugar 4 minutes until pale. " +
  "Beat in eggs one at a time, then mashed bananas and 1 tsp vanilla. Fold in flour with 2 tsp baking powder and a pinch of salt — stop the moment no streaks remain. " +
  "Scrape into a buttered 9-inch round tin. Bake 50-55 minutes at 175°C (350°F) until a skewer comes out clean and the top springs back. Cool 15 minutes in the tin, then on a rack. " +
  "Variations: fold in 100 g dark chocolate chips and a pinch of cinnamon; or swap half the butter for brown butter and add toasted pecans. " +
  "Tips: (1) Bananas must be nearly black — underripe fruit gives no flavour. (2) Never overmix once flour is in, or the crumb turns tough. (3) If the top browns early, tent it loosely with foil and finish baking so the centre still rises evenly.";

// Gate: 1–1000 characters, UTF-8, not only whitespace.
if (entry.length !== 954) {
  throw new Error(`expected 954 chars, got ${entry.length}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be blank");
}
// Completeness: all five one-pound ingredients must be named with grams.
for (const ingredient of ["flour", "butter", "sugar", "eggs", "bananas"]) {
  if (!entry.includes(`1 lb (454 g)`) || !entry.includes(ingredient)) {
    throw new Error(`entry is missing the one-pound ${ingredient}`);
  }
}
if ((entry.match(/1 lb \(454 g\)/g) ?? []).length !== 5) {
  throw new Error("entry must name exactly five one-pound (454 g) amounts");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

// Hardening: read the file back and verify it round-trips byte-identical
// to the entry, with no trailing newline added by the write.
const roundTrip = readFileSync("/output/entry.txt", "utf8");
if (roundTrip !== entry) {
  throw new Error("round-trip mismatch: /output/entry.txt differs from entry");
}
if (roundTrip.endsWith("\n") || roundTrip.endsWith("\r")) {
  throw new Error("entry.txt must not end with a newline");
}
