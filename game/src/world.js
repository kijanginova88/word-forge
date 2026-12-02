// Word Forge state and rules: the rack, the heat, the scoring, the clock.
// Phases: 'title' -> 'play' -> 'done'. step(dt) only advances the clock, so
// screenshots can stage a game deterministically with the autopilot.
import { GAME, LETTER_VALUES, BAG } from './config.js';
import { isWord } from './words.js';
import {
  describe, matches, generatePattern, formable, rackFor, rackMatches,
} from './patterns.js';
import { makeRng, pickInt } from './random.js';

export const PHASE_TITLE = 'title';
export const PHASE_PLAY = 'play';
export const PHASE_DONE = 'done';

export function makeWorld(seed) {
  const rng = makeRng(seed);
  const world = {
    rng,
    seed,
    phase: PHASE_TITLE,
    timeLeft: GAME.roundSeconds,
    pattern: generatePattern(rng, null),
    tiles: [],
    input: '',
    usedTiles: [], // tile indices spelling the current input
    message: null, // {text, kind: 'good'|'bad'|'info'}
    messageT: 0,
    forged: [], // {word, score, hot}
    score: 0,
    bestWord: null,
    rank: null,
    heatByLetter: {},
  };
  world.tiles = rackFor(world.pattern, rng);
  return world;
}

export function startGame(world) {
  world.phase = PHASE_PLAY;
  world.timeLeft = GAME.roundSeconds;
  world.score = 0;
  world.forged = [];
  world.bestWord = null;
  world.rank = null;
  world.input = '';
  world.usedTiles = [];
  world.heatByLetter = {};
  world.pattern = generatePattern(world.rng, null);
  world.tiles = rackFor(world.pattern, world.rng);
  setMessage(world, 'Forge a word that fits the pattern!', 'info');
}

/** Advance the clock; the round ends at zero. */
export function step(world, dt) {
  if (world.phase !== PHASE_PLAY) return;
  world.timeLeft -= dt;
  if (world.messageT > 0) world.messageT -= dt;
  if (world.timeLeft <= 0) {
    world.timeLeft = 0;
    world.phase = PHASE_DONE;
    world.rank = rankFor(world.score);
  }
}

function rankFor(score) {
  if (score >= GAME.rankS) return 'S';
  if (score >= GAME.rankA) return 'A';
  if (score >= GAME.rankB) return 'B';
  return 'C';
}

function setMessage(world, text, kind) {
  world.message = { text, kind };
  world.messageT = 3;
}

/** Can the current input take one more of this letter from the rack? */
export function canType(world, letter) {
  const onRack = world.tiles.filter((t) => t.letter === letter).length;
  const inInput = world.input.split('').filter((c) => c === letter).length;
  return inInput < onRack;
}

export function typeLetter(world, letter) {
  if (world.phase !== PHASE_PLAY) return;
  if (canType(world, letter)) {
    world.input += letter;
    world.usedTiles = tileIndicesFor(world.input, world.tiles);
  }
}

export function backspace(world) {
  if (world.phase !== PHASE_PLAY) return;
  world.input = world.input.slice(0, -1);
  world.usedTiles = tileIndicesFor(world.input, world.tiles);
}

export function clearInput(world) {
  if (world.phase !== PHASE_PLAY) return;
  world.input = '';
  world.usedTiles = [];
}

/** Which tile indices spell `word`, first-fit, for highlighting the rack. */
function tileIndicesFor(word, tiles) {
  const free = tiles.map((_, i) => i);
  const out = [];
  for (const ch of word) {
    const j = free.findIndex((i) => tiles[i].letter === ch);
    if (j === -1) return out;
    out.push(free[j]);
    free.splice(j, 1);
  }
  return out;
}

function freshLetter(world) {
  return BAG[pickInt(world.rng, BAG.length)];
}

/**
 * Score and forge the current input. The heat rule: a letter forged in the
 * previous word is hot and scores double; forged in three words running, it
 * burns out and is replaced by a fresh tile.
 */
export function submitWord(world) {
  if (world.phase !== PHASE_PLAY) return false;
  const word = world.input.toUpperCase();
  if (word.length < 3) {
    setMessage(world, 'Too short — forge at least 3 letters.', 'bad');
    return false;
  }
  if (!formable(word, world.tiles)) {
    setMessage(world, 'Those letters are not on the rack.', 'bad');
    return false;
  }
  if (!matches(world.pattern, word)) {
    setMessage(world, `Does not fit: ${describe(world.pattern)}.`, 'bad');
    return false;
  }
  if (!isWord(word)) {
    setMessage(world, `"${word}" is not in the wordlist.`, 'bad');
    return false;
  }

  let points = 0;
  let hotUsed = 0;
  const burnt = [];
  const usedSet = new Set(world.usedTiles);
  for (const i of world.usedTiles) {
    const tile = world.tiles[i];
    const streak = world.heatByLetter[tile.letter] || 0;
    const mult = streak >= 1 ? GAME.hotMultiplier : 1;
    if (mult > 1) hotUsed += 1;
    points += LETTER_VALUES[tile.letter] * mult;
  }
  if (word.length >= GAME.longWordAt) points += GAME.longWordBonus;

  // Heat bookkeeping: used letters climb, unused letters cool off.
  const usedLetters = new Set(world.tiles.filter((_, i) => usedSet.has(i)).map((t) => t.letter));
  for (const letter of Object.keys(world.heatByLetter)) {
    if (!usedLetters.has(letter)) world.heatByLetter[letter] = 0;
  }
  for (const letter of usedLetters) {
    const streak = (world.heatByLetter[letter] || 0) + 1;
    if (streak >= 3) {
      burnt.push(letter);
      delete world.heatByLetter[letter];
    } else {
      world.heatByLetter[letter] = streak;
    }
  }

  world.score += points;
  const entry = { word, score: points, hot: hotUsed };
  world.forged.push(entry);
  if (!world.bestWord || points > world.bestWord.score) world.bestWord = entry;
  let msg = `Forged ${word} — +${points}!`;
  if (hotUsed > 0) msg += ` (${hotUsed} hot ×2)`;
  if (burnt.length > 0) msg += ` ${burnt.join(', ')} burned out!`;
  setMessage(world, msg, 'good');

  // Next order: a fresh pattern and a fresh rack, keeping the heat of letters
  // that survive into it; burnt letters are gone for good. The fresh rack must
  // still offer a fitting word: a burnt-letter swap can break the seed word,
  // so re-roll the rack until one fits.
  world.pattern = generatePattern(world.rng, world.pattern);
  let tiles = null;
  for (let attempt = 0; attempt < 8 && tiles === null; attempt += 1) {
    const built = rackFor(world.pattern, world.rng).map((tile) => ({
      letter: tile.letter,
      heat: world.heatByLetter[tile.letter] || 0,
    }));
    for (const tile of built) {
      if (burnt.includes(tile.letter)) tile.letter = freshLetter(world);
    }
    if (rackMatches(world.pattern, built).length >= 1) tiles = built;
  }
  world.tiles = tiles || rackFor(world.pattern, world.rng).map((tile) => ({
    letter: tile.letter,
    heat: world.heatByLetter[tile.letter] || 0,
  }));
  world.input = '';
  world.usedTiles = [];
  return true;
}

/**
 * The screenshot autopilot: forge the first word the rack can spell, then
 * pretend the player thought for a few seconds. Returns false when the round
 * is over.
 */
export function autopilotWord(world, thinkSeconds) {
  if (world.phase !== PHASE_PLAY) return false;
  const options = rackMatches(world.pattern, world.tiles);
  if (options.length === 0) return false;
  const word = options[0];
  for (const ch of word) typeLetter(world, ch);
  submitWord(world);
  step(world, thinkSeconds);
  return world.phase === PHASE_PLAY;
}

/** Format seconds as M:SS for the timer. */
export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export { describe };
