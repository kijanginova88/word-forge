// Patterns: the forge orders the player must fill. A pattern is always checked
// against the wordlist, so one always has several fitting words, and the rack
// is seeded from a fitting word, so one can always be forged from the tiles.
import { WORDS } from './words.js';
import { GAME, BAG } from './config.js';
import { pickInt, shuffle } from './random.js';

// Only words the 7-tile rack can ever spell take part in patterns.
const PLAYABLE = [...new Set(WORDS.map((w) => w.toUpperCase()))]
  .filter((w) => w.length >= 3 && w.length <= GAME.rackSize);

const SUFFIXES = ['ING', 'ED', 'ER', 'S', 'LY', 'Y'];
const DIGRAPHS = ['QU', 'CH', 'SH', 'TH', 'CK', 'OO', 'EE', 'LL', 'SS'];
const START_LETTERS = 'ABCDEFGHLMNOPRSTW';

export function describe(pattern) {
  switch (pattern.kind) {
    case 'starts': return `Starts with ${pattern.letter} · ${pattern.length} letters`;
    case 'ends': return `Ends with -${pattern.suffix}`;
    case 'contains': return `Contains ${pattern.sub}`;
    case 'double': return 'Has a double letter';
    case 'length': return `Exactly ${pattern.length} letters`;
    default: return 'Forge a word';
  }
}

/** True when `word` (uppercase) fits the pattern. */
export function matches(pattern, word) {
  switch (pattern.kind) {
    case 'starts': return word.startsWith(pattern.letter) && word.length === pattern.length;
    case 'ends': return word.endsWith(pattern.suffix);
    case 'contains': return word.includes(pattern.sub);
    case 'double': return /(.)\1/.test(word);
    case 'length': return word.length === pattern.length;
    default: return false;
  }
}

/** All playable words that fit the pattern. */
export function patternWords(pattern) {
  return PLAYABLE.filter((w) => matches(pattern, w));
}

function allPatterns() {
  const out = [];
  for (const letter of START_LETTERS) {
    for (const length of [4, 5, 6]) {
      out.push({ kind: 'starts', letter, length });
    }
  }
  for (const suffix of SUFFIXES) out.push({ kind: 'ends', suffix });
  for (const sub of DIGRAPHS) out.push({ kind: 'contains', sub });
  out.push({ kind: 'double' });
  for (const length of [4, 5, 6, 7]) out.push({ kind: 'length', length });
  return out;
}

/** A random pattern with at least GAME.minPatternMatches fitting words. */
export function generatePattern(rng, avoid) {
  const good = allPatterns().filter((p) => {
    if (avoid && p.kind === avoid.kind && JSON.stringify(p) === JSON.stringify(avoid)) return false;
    return patternWords(p).length >= GAME.minPatternMatches;
  });
  return good[pickInt(rng, good.length)];
}

/** True when `word` can be spelled from the rack's tiles (each tile once). */
export function formable(word, tiles) {
  const letters = tiles.map((t) => t.letter);
  for (const ch of word) {
    const i = letters.indexOf(ch);
    if (i === -1) return false;
    letters.splice(i, 1);
  }
  return true;
}

/**
 * A rack for the pattern: the letters of one fitting word, topped up with
 * random bag letters to 7 tiles, shuffled. The seed word guarantees the rack
 * can forge at least one fitting word; several seeds are tried so the rack
 * usually offers a few fitting words, not just the seed.
 */
export function rackFor(pattern, rng) {
  const fits = patternWords(pattern).filter((w) => w.length <= GAME.rackSize);
  let best = null;
  let bestCount = -1;
  for (let attempt = 0; attempt < 12; attempt += 1) {
    const seedWord = fits[pickInt(rng, fits.length)];
    const letters = seedWord.split('');
    while (letters.length < GAME.rackSize) {
      letters.push(BAG[pickInt(rng, BAG.length)]);
    }
    const tiles = shuffle(rng, letters).map((letter) => ({ letter, heat: 0 }));
    const count = rackMatches(pattern, tiles).length;
    if (count > bestCount) {
      best = tiles;
      bestCount = count;
      if (count >= 3) break;
    }
  }
  return best;
}

/** Fitting words the current rack can actually spell. */
export function rackMatches(pattern, tiles) {
  return patternWords(pattern).filter((w) => formable(w, tiles));
}
