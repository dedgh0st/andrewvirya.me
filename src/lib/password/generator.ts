export type Mode = "password" | "passphrase";

const similarCharacters = new Set("0O1lI|Z2`'\"");
const symbols = "!@#$%^&*()-_=+[]{};:,.?/~";
const words = [
  "acorn",
  "amber",
  "anchor",
  "apricot",
  "arch",
  "artist",
  "atlas",
  "autumn",
  "badger",
  "bamboo",
  "beacon",
  "berry",
  "birch",
  "bison",
  "blossom",
  "breeze",
  "cabin",
  "cactus",
  "canvas",
  "cedar",
  "cello",
  "cherry",
  "circle",
  "cobalt",
  "comet",
  "coral",
  "cosmos",
  "crane",
  "cricket",
  "crystal",
  "delta",
  "desert",
  "dolphin",
  "dragon",
  "drizzle",
  "eagle",
  "earth",
  "echo",
  "elm",
  "ember",
  "falcon",
  "fern",
  "field",
  "fig",
  "finch",
  "fjord",
  "flame",
  "flannel",
  "forest",
  "fox",
  "frost",
  "galaxy",
  "garden",
  "garlic",
  "ginger",
  "glacier",
  "goblet",
  "granite",
  "grape",
  "harbor",
  "hazel",
  "heron",
  "honey",
  "island",
  "ivory",
  "jasmine",
  "jigsaw",
  "journey",
  "jungle",
  "kettle",
  "kiwi",
  "lantern",
  "laurel",
  "lemon",
  "lilac",
  "lizard",
  "maple",
  "marble",
  "meadow",
  "meteor",
  "midnight",
  "mint",
  "mosaic",
  "mountain",
  "nectar",
  "nebula",
  "nickel",
  "oasis",
  "ocean",
  "olive",
  "onyx",
  "orange",
  "orchid",
  "otter",
  "panda",
  "parrot",
  "pebble",
  "pepper",
  "phoenix",
  "piano",
  "planet",
  "plum",
  "pocket",
  "prairie",
  "quartz",
  "rabbit",
  "raven",
  "river",
  "robin",
  "rocket",
  "saffron",
  "sailor",
  "salmon",
  "sapphire",
  "shadow",
  "silver",
  "sparrow",
  "spruce",
  "starling",
  "summit",
  "sunrise",
  "thunder",
  "timber",
  "tulip",
  "tundra",
  "velvet",
  "violet",
  "walnut",
  "willow",
  "window",
  "winter",
  "wizard",
  "yonder",
  "zephyr",
  "zinnia",
];

function randomInt(max: number) {
  if (!Number.isSafeInteger(max) || max < 1) {
    throw new Error("Select at least one character type before generating.");
  }

  const range = 0x1_0000_0000;
  const limit = Math.floor(range / max) * max;
  const value = new Uint32Array(1);
  do {
    crypto.getRandomValues(value);
  } while (value[0] >= limit);
  return value[0] % max;
}

export function estimateStrength(bits: number) {
  if (bits < 30) return { label: "Weak" };
  if (bits < 50) return { label: "Fair" };
  if (bits < 70) return { label: "Strong" };
  return { label: "Very strong" };
}

export function getCharacterPool({
  includeLetters,
  includeDigits,
  includeSymbols,
  includeSimilar,
}: {
  includeLetters: boolean;
  includeDigits: boolean;
  includeSymbols: boolean;
  includeSimilar: boolean;
}) {
  let pool = "";
  if (includeLetters)
    pool += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  if (includeDigits) pool += "0123456789";
  if (includeSymbols) pool += symbols;
  if (!includeSimilar) {
    pool = Array.from(pool)
      .filter((character) => !similarCharacters.has(character))
      .join("");
  }
  return pool;
}
export function generateSecret(
  mode: Mode,
  length: number,
  characterPool: string,
) {
  const generated =
    mode === "password"
      ? Array.from(
          { length },
          () => characterPool[randomInt(characterPool.length)],
        ).join("")
      : Array.from({ length }, () => words[randomInt(words.length)]).join("-");
  return generated;
}
export function getEntropy(mode: Mode, length: number, characterPool: string) {
  return mode === "password"
    ? length * Math.log2(characterPool.length || 1)
    : length * Math.log2(words.length);
}
