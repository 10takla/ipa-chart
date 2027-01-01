const LANGUAGE_SETS = {
  "en-us": new Set([
    "p", "b", "t", "d", "k", "g", "glottal", "m", "n", "ng", "flap",
    "f", "v", "theta", "eth", "s", "z", "sh", "zh", "h", "r", "j", "l",
    "i", "kit", "foot", "u", "e", "o", "schwa", "eh", "strut",
    "thought", "trap", "a", "palm",
    "w", "ch", "jh", "wh", "tie_b", "tie_t",
    "face", "price", "choice", "goat", "mouth",
    "rhotic_stressed", "rhotic_unstressed",
    "stress1", "stress2", "long", "syl", "link", "asp", "syllabic",
    "dark_l", "rhotic_mark", "rise", "fall"
  ]),
  "en-uk": new Set([
    "p", "b", "t", "d", "k", "g", "glottal", "m", "n", "ng",
    "f", "v", "theta", "eth", "s", "z", "sh", "zh", "h", "r", "j", "l",
    "i", "kit", "foot", "u", "e", "schwa", "nurse", "strut",
    "thought", "trap", "a", "palm", "lot",
    "w", "ch", "jh", "wh", "tie_b", "tie_t",
    "face", "price", "choice", "goat", "mouth", "near", "square", "cure",
    "stress1", "stress2", "long", "syl", "link", "asp", "syllabic",
    "dark_l", "rise", "fall"
  ]),
  en: new Set([
    "p", "b", "t", "d", "k", "g", "glottal", "m", "n", "ng", "flap",
    "f", "v", "theta", "eth", "s", "z", "sh", "zh", "h", "r", "j", "l",
    "i", "kit", "foot", "u", "e", "o", "schwa", "eh", "nurse", "strut",
    "thought", "trap", "a", "palm", "lot",
    "w", "ch", "jh", "wh", "tie_b", "tie_t",
    "face", "price", "choice", "goat", "mouth", "near", "square", "cure",
    "rhotic_stressed", "rhotic_unstressed",
    "stress1", "stress2", "long", "syl", "link", "asp", "syllabic",
    "dark_l", "rhotic_mark", "rise", "fall"
  ]),
  ru: new Set([
    "p", "b", "t", "d", "k", "g", "m", "n",
    "f", "v", "s", "z", "j", "l", "ch", "tie_b", "tie_t",
    "sid:22", "sid:37", "sid:38", "sid:41", "sid:76", "sid:120",
    "i", "u", "e", "o", "a", "schwa",
    "stress1", "stress2", "long", "syl", "link", "dark_l", "rise", "fall"
  ])
};

if (typeof window !== "undefined") {
  window.LANGUAGE_SETS = LANGUAGE_SETS;
}
