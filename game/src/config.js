// Word Forge — tuning and palette. One clear job: constants.
export const VIEW = { width: 1280, height: 800 };

export const GAME = {
  roundSeconds: 90,
  rackSize: 7,
  minPatternMatches: 6,
  longWordBonus: 10,   // +10 for a forged word of 6+ letters
  longWordAt: 6,
  hotMultiplier: 2,    // a letter forged twice in a row is hot: double points
  rankS: 350,
  rankA: 260,
  rankB: 180,
};

// Scrabble-style letter values.
export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1,
  M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8,
  Y: 4, Z: 10,
};

// Bag frequencies for filler tiles (roughly English letter frequency).
export const BAG = 'AAAAAAAAABBCCDDDDEEEEEEEEEEEEFFGGGHHIIIIIIIIIJKLLLLMMNNNNNNOOOOOOOOPPQRRRRRRSSSSTTTTTTUUUUVVWWXYYZ';

export const COLORS = {
  bg: '#1d1533',
  panel: 'rgba(10, 8, 24, 0.88)',
  ink: '#f2efff',
  dim: '#b9b3d6',
  accent: '#ffb020',
  hot: '#ff5a3c',
  cool: '#7dd3a8',
  tile: '#f4efe4',
  tileInk: '#241d33',
  tileHot: '#ffd23d',
  tileBurnt: '#3a3348',
  good: '#7dd3a8',
  bad: '#ff6b5e',
  bar: '#ffb020',
};
