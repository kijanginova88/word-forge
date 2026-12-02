// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules
// forward with the autopilot forging the first fitting word, so the frame is what a
// short game really looks like and the same seed always gives the same frame.
import { startGame, autopilotWord } from './world.js';

// Seconds of thinking the autopilot pretends between forged words.
const THINK_SECONDS = 6;

export function stageShot(name, world) {
  if (name !== 'play' && name !== 'end') {
    // Title screen: the forge and the how-to-play panel.
    world.phase = 'title';
    return { screen: 'title' };
  }
  startGame(world);
  if (name === 'play') {
    // Forge three words, then stop mid-round with the clock still running.
    let forged = 0;
    while (forged < 3 && world.phase === 'play') {
      const before = world.forged.length;
      autopilotWord(world, THINK_SECONDS);
      if (world.forged.length > before) forged += 1;
      else break;
    }
    return { screen: 'play' };
  }
  // Play the whole round out to the results panel.
  let guard = 0;
  while (world.phase === 'play' && guard < 60) {
    autopilotWord(world, THINK_SECONDS);
    guard += 1;
  }
  return { screen: 'done' };
}
