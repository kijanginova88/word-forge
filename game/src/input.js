// Keyboard and mouse input. Letters type, Enter forges, Backspace undoes;
// tiles, FORGE and CLEAR are clickable, as are the title and results buttons.
import {
  START_BUTTON, FORGE_BUTTON, CLEAR_BUTTON, AGAIN_BUTTON, tileRect,
} from './render.js';
import {
  PHASE_TITLE, PHASE_DONE, startGame, typeLetter, backspace, clearInput,
  submitWord, canType,
} from './world.js';

export function makeInput() {
  return { pressed: new Set() };
}

export function attachInput(input, canvas, world, onPhaseChange) {
  window.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    input.pressed.add(event.code);
    if (event.code === 'Enter' && world.phase === PHASE_TITLE) {
      startGame(world);
      onPhaseChange();
      return;
    }
    if (event.code === 'KeyR' && (world.phase === PHASE_DONE || world.phase === PHASE_TITLE)) {
      startGame(world);
      onPhaseChange();
      return;
    }
    if (world.phase !== 'play') return;
    if (/^Key[A-Z]$/.test(event.code)) {
      typeLetter(world, event.code.slice(3));
    } else if (event.code === 'Backspace') {
      backspace(world);
      event.preventDefault();
    } else if (event.code === 'Enter') {
      submitWord(world);
    } else if (event.code === 'Escape') {
      clearInput(world);
    }
  });
  canvas.addEventListener('click', (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((event.clientY - rect.top) / rect.height) * canvas.height;
    const inside = (b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
    if (world.phase === PHASE_TITLE && inside(START_BUTTON)) {
      startGame(world);
      onPhaseChange();
      return;
    }
    if (world.phase === PHASE_DONE && inside(AGAIN_BUTTON)) {
      startGame(world);
      onPhaseChange();
      return;
    }
    if (world.phase !== 'play') return;
    if (inside(FORGE_BUTTON)) {
      submitWord(world);
      return;
    }
    if (inside(CLEAR_BUTTON)) {
      clearInput(world);
      return;
    }
    for (let i = 0; i < world.tiles.length; i += 1) {
      if (inside(tileRect(i)) && canType(world, world.tiles[i].letter)) {
        typeLetter(world, world.tiles[i].letter);
        return;
      }
    }
  });
}

/** Read and clear the pressed set (for one-shot keys the loop consumes). */
export function consumePressed(input) {
  const pressed = input.pressed;
  input.pressed = new Set();
  return pressed;
}
