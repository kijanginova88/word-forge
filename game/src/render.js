// Everything the player sees: the forge, the rack, the pattern and the screens.
// All drawing is plain Canvas 2D, no images, so the game needs no network at all.
import { VIEW, COLORS, GAME, LETTER_VALUES } from './config.js';
import { PHASE_TITLE, PHASE_PLAY, PHASE_DONE, formatClock, describe } from './world.js';
import { rackMatches } from './patterns.js';
import { makeRng } from './random.js';

export const START_BUTTON = { x: 490, y: 622, w: 300, h: 64 };
export const FORGE_BUTTON = { x: 545, y: 548, w: 190, h: 60 };
export const CLEAR_BUTTON = { x: 755, y: 548, w: 120, h: 60 };
export const AGAIN_BUTTON = { x: 490, y: 640, w: 300, h: 56 };
export const TILE = { size: 88, gap: 12, y: 420 };

export function tileRect(index) {
  const total = GAME.rackSize * TILE.size + (GAME.rackSize - 1) * TILE.gap;
  const x0 = (VIEW.width - total) / 2;
  return { x: x0 + index * (TILE.size + TILE.gap), y: TILE.y, w: TILE.size, h: TILE.size };
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawBackground(ctx, world) {
  ctx.fillStyle = COLORS.bg;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  // Embers rising from the forge: deterministic dots, seeded per game.
  const rng = makeRng(world.seed * 104729 + 7);
  for (let i = 0; i < 70; i += 1) {
    const x = rng() * VIEW.width;
    const y = rng() * VIEW.height;
    const r = 1 + rng() * 2.5;
    ctx.fillStyle = rng() < 0.5 ? 'rgba(255, 176, 32, 0.16)' : 'rgba(255, 90, 60, 0.12)';
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
}

function drawTopBar(ctx, world) {
  ctx.fillStyle = 'rgba(8, 6, 20, 0.85)';
  roundRect(ctx, 16, 14, 1248, 58, 10);
  ctx.fill();
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillStyle = COLORS.ink;
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText(`SCORE  ${world.score}`, 36, 44);
  ctx.textAlign = 'center';
  const urgent = world.timeLeft <= 15 && world.phase === PHASE_PLAY;
  ctx.fillStyle = urgent ? COLORS.bad : COLORS.accent;
  ctx.font = 'bold 30px sans-serif';
  ctx.fillText(formatClock(world.timeLeft), VIEW.width / 2, 44);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = 'right';
  ctx.font = '22px sans-serif';
  ctx.fillText(`FORGED  ${world.forged.length}`, 1244, 44);
  // Timer bar under the top bar.
  const frac = Math.max(0, world.timeLeft / GAME.roundSeconds);
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  roundRect(ctx, 16, 80, 1248, 10, 5);
  ctx.fill();
  ctx.fillStyle = urgent ? COLORS.bad : COLORS.bar;
  roundRect(ctx, 16, 80, Math.max(10, 1248 * frac), 10, 5);
  ctx.fill();
}

function drawPattern(ctx, world) {
  ctx.fillStyle = COLORS.panel;
  roundRect(ctx, 300, 112, 680, 108, 14);
  ctx.fill();
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.accent;
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('— FORGE A WORD —', VIEW.width / 2, 140);
  ctx.fillStyle = COLORS.ink;
  ctx.font = 'bold 34px sans-serif';
  ctx.fillText(describe(world.pattern), VIEW.width / 2, 182);
  const possible = rackMatches(world.pattern, world.tiles).length;
  ctx.fillStyle = COLORS.dim;
  ctx.font = '18px sans-serif';
  ctx.fillText(`${possible} word${possible === 1 ? '' : 's'} fit this rack`, VIEW.width / 2, 208);
}

function drawInput(ctx, world) {
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.ink;
  ctx.font = 'bold 56px monospace';
  const shown = world.input === '' ? '· · ·' : world.input;
  ctx.fillText(shown, VIEW.width / 2, 300);
  ctx.font = '20px sans-serif';
  if (world.message && world.messageT > 0) {
    ctx.fillStyle = world.message.kind === 'good' ? COLORS.good
      : world.message.kind === 'bad' ? COLORS.bad : COLORS.dim;
    ctx.fillText(world.message.text, VIEW.width / 2, 344);
  }
}

function drawRack(ctx, world) {
  world.tiles.forEach((tile, i) => {
    const r = tileRect(i);
    const used = world.usedTiles.includes(i);
    const hot = tile.heat >= 2;
    const warm = tile.heat === 1;
    ctx.save();
    if (used) ctx.globalAlpha = 0.45;
    ctx.fillStyle = hot ? '#ff8a5c' : warm ? COLORS.tileHot : COLORS.tile;
    roundRect(ctx, r.x, r.y + (used ? -8 : 0), r.w, r.h, 12);
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = hot ? COLORS.hot : warm ? COLORS.accent : 'rgba(0,0,0,0.25)';
    ctx.stroke();
    ctx.fillStyle = COLORS.tileInk;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 52px sans-serif';
    ctx.fillText(tile.letter, r.x + r.w / 2, r.y + r.h / 2 - 4 + (used ? -8 : 0));
    ctx.font = 'bold 16px sans-serif';
    ctx.fillStyle = '#5a5170';
    ctx.fillText(String(LETTER_VALUES[tile.letter]), r.x + r.w - 16, r.y + r.h - 16 + (used ? -8 : 0));
    if (hot || warm) {
      ctx.fillStyle = hot ? COLORS.hot : COLORS.accent;
      ctx.font = 'bold 15px sans-serif';
      ctx.fillText(hot ? 'HOT ×2' : 'WARM', r.x + r.w / 2, r.y - 12);
    }
    ctx.restore();
  });
  // Buttons under the rack.
  ctx.fillStyle = COLORS.accent;
  roundRect(ctx, FORGE_BUTTON.x, FORGE_BUTTON.y, FORGE_BUTTON.w, FORGE_BUTTON.h, 12);
  ctx.fill();
  ctx.fillStyle = '#1a1200';
  ctx.font = 'bold 26px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('FORGE ⏎', FORGE_BUTTON.x + FORGE_BUTTON.w / 2, FORGE_BUTTON.y + 32);
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  roundRect(ctx, CLEAR_BUTTON.x, CLEAR_BUTTON.y, CLEAR_BUTTON.w, CLEAR_BUTTON.h, 12);
  ctx.fill();
  ctx.fillStyle = COLORS.ink;
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('CLEAR', CLEAR_BUTTON.x + CLEAR_BUTTON.w / 2, CLEAR_BUTTON.y + 32);
  ctx.textBaseline = 'alphabetic';
}

function drawSidePanels(ctx, world) {
  // Forged words, left.
  ctx.fillStyle = COLORS.panel;
  roundRect(ctx, 24, 112, 248, 480, 12);
  ctx.fill();
  ctx.fillStyle = COLORS.accent;
  ctx.font = 'bold 18px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('FORGED', 44, 142);
  ctx.fillStyle = COLORS.ink;
  ctx.font = '20px monospace';
  const recent = world.forged.slice(-14);
  recent.forEach((entry, i) => {
    ctx.fillText(`${entry.word}`, 44, 172 + i * 28);
    ctx.textAlign = 'right';
    ctx.fillStyle = entry.hot > 0 ? COLORS.hot : COLORS.dim;
    ctx.fillText(`+${entry.score}`, 252, 172 + i * 28);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = 'left';
  });
  if (world.forged.length === 0) {
    ctx.fillStyle = COLORS.dim;
    ctx.font = '17px sans-serif';
    ctx.fillText('Nothing forged yet.', 44, 172);
  }
  // Heat legend, right.
  ctx.fillStyle = COLORS.panel;
  roundRect(ctx, 1008, 112, 248, 480, 12);
  ctx.fill();
  ctx.fillStyle = COLORS.accent;
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('THE HEAT', 1028, 142);
  ctx.fillStyle = COLORS.ink;
  ctx.font = '17px sans-serif';
  const lines = [
    'Forge a letter in two',
    'words running and it',
    'runs HOT: double points.',
    '',
    'Forge it a third time',
    'running and it BURNS',
    'out — gone, replaced',
    'by a fresh tile.',
    '',
    'Letters you skip cool',
    'down again.',
  ];
  lines.forEach((line, i) => ctx.fillText(line, 1028, 172 + i * 24));
  if (world.bestWord) {
    ctx.fillStyle = COLORS.accent;
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('BEST WORD', 1028, 480);
    ctx.fillStyle = COLORS.ink;
    ctx.font = '20px monospace';
    ctx.fillText(`${world.bestWord.word}  +${world.bestWord.score}`, 1028, 510);
  }
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.dim;
  ctx.font = '16px sans-serif';
  ctx.fillText('Type letters or click tiles · Enter to forge · Backspace to undo', VIEW.width / 2, 660);
}

function drawTitle(ctx, world) {
  ctx.fillStyle = 'rgba(8, 5, 20, 0.66)';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.accent;
  ctx.font = 'bold 88px sans-serif';
  ctx.fillText('WORD FORGE', VIEW.width / 2, 168);
  ctx.fillStyle = '#ffffff';
  ctx.font = '26px sans-serif';
  ctx.fillText('Forge words from the rack before the clock runs out — but mind the heat.', VIEW.width / 2, 214);
  ctx.fillStyle = COLORS.panel;
  roundRect(ctx, 290, 246, 700, 350, 14);
  ctx.fill();
  ctx.fillStyle = '#e8ecff';
  ctx.textAlign = 'left';
  const lines = [
    'HOW TO PLAY',
    'Each order names a pattern: a starting letter, an ending,',
    'a sound to hold — forge any word from your 7 tiles that fits.',
    'Type the letters or click the tiles, then FORGE (or Enter).',
    '',
    'THE TWIST — THE HEAT',
    'A letter forged in two words running runs HOT and scores',
    'double. Forge it a third time running and it BURNS OUT:',
    'gone from the rack, replaced by a fresh tile. Letters you',
    'skip cool down again. 90 seconds — forge as much as you can.',
  ];
  lines.forEach((line, i) => {
    ctx.font = i === 0 || i === 5 ? 'bold 22px sans-serif' : '19px sans-serif';
    ctx.fillStyle = i === 0 || i === 5 ? COLORS.accent : '#e8ecff';
    ctx.fillText(line, 320, 282 + i * 28);
  });
  ctx.fillStyle = COLORS.accent;
  roundRect(ctx, START_BUTTON.x, START_BUTTON.y, START_BUTTON.w, START_BUTTON.h, 12);
  ctx.fill();
  ctx.fillStyle = '#1a1200';
  ctx.font = 'bold 30px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('START FORGING', VIEW.width / 2, START_BUTTON.y + 42);
  ctx.fillStyle = '#9fb0d8';
  ctx.font = '16px sans-serif';
  ctx.fillText('No install, no network — just this page and your keyboard.', VIEW.width / 2, 712);
}

function drawResults(ctx, world) {
  ctx.fillStyle = 'rgba(8, 5, 20, 0.66)';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  ctx.fillStyle = COLORS.panel;
  roundRect(ctx, 340, 110, 600, 500, 16);
  ctx.fill();
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.accent;
  ctx.font = 'bold 44px sans-serif';
  ctx.fillText('TIME — FORGE COOLED', VIEW.width / 2, 170);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 96px sans-serif';
  ctx.fillText(`RANK ${world.rank}`, VIEW.width / 2, 280);
  ctx.font = '24px sans-serif';
  ctx.fillText(`SCORE  ${world.score}  ·  ${world.forged.length} words forged`, VIEW.width / 2, 340);
  if (world.bestWord) {
    ctx.fillText(`BEST WORD  ${world.bestWord.word}  +${world.bestWord.score}`, VIEW.width / 2, 378);
  }
  ctx.fillStyle = '#c8d2ea';
  ctx.font = '20px monospace';
  world.forged.slice(-7).forEach((entry, i) => {
    ctx.fillText(`${entry.word}  +${entry.score}${entry.hot > 0 ? '  HOT' : ''}`, VIEW.width / 2, 420 + i * 26);
  });
  ctx.fillStyle = COLORS.accent;
  roundRect(ctx, AGAIN_BUTTON.x, AGAIN_BUTTON.y, AGAIN_BUTTON.w, AGAIN_BUTTON.h, 10);
  ctx.fill();
  ctx.fillStyle = '#1a1200';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText('FORGE AGAIN (R)', VIEW.width / 2, AGAIN_BUTTON.y + 37);
}

/** Draw one frame for the current phase. */
export function render(ctx, world) {
  ctx.clearRect(0, 0, VIEW.width, VIEW.height);
  drawBackground(ctx, world);
  if (world.phase === PHASE_TITLE) {
    drawTitle(ctx, world);
    return;
  }
  if (world.phase === PHASE_DONE) {
    // The results panel gets a clean frame: no rack or pattern behind it.
    drawTopBar(ctx, world);
    drawResults(ctx, world);
    return;
  }
  drawTopBar(ctx, world);
  drawPattern(ctx, world);
  drawInput(ctx, world);
  drawRack(ctx, world);
  drawSidePanels(ctx, world);
}
