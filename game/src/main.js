// Boot and the one loop: the world advances in fixed 1/60 s steps, the
// traveller walks toward the hotspot they were sent to and the pending use
// fires on arrival, and the renderer paints what is there. ?shot=start|lit|
// key|win stages one scene for a screenshot instead of running the loop.
import { GROUND_Y, PLAYER_WALK_SPEED, VIEW_HEIGHT, VIEW_WIDTH } from './config.js';
import { createGameState } from './state.js';
import { attachInput } from './input.js';
import { drawGame } from './render.js';
import { playChime } from './audio.js';
import { stageShot } from './shots.js';

const STEP = 1 / 60;
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const canvas = document.getElementById('game');
canvas.width = VIEW_WIDTH;
canvas.height = VIEW_HEIGHT;
const ctx = canvas.getContext('2d');

let state = createGameState();
const status = document.getElementById('status');

function announce() {
  status.textContent = `${state.dialogue.speaker}: ${state.dialogue.text}`;
}

function onAction(chime) {
  playChime(chime);
  announce();
}

attachInput(canvas, state, onAction);

window.addEventListener('lantern-restart', () => {
  state = createGameState();
  announce();
});

// Exposed for play-testing: the test driver reads the state and drives clicks.
window.__lanternState = () => state;
window.__lanternRestart = () => {
  state = createGameState();
  announce();
};

function advance(dt) {
  state.time += dt * 1000;
  if (state.walkTargetX !== null) {
    const dx = state.walkTargetX - state.playerX;
    const step = PLAYER_WALK_SPEED * dt;
    if (Math.abs(dx) <= step) {
      state.playerX = state.walkTargetX;
      state.walkTargetX = null;
      const action = state.pendingAction;
      state.pendingAction = null;
      if (action) action();
    } else {
      state.playerX += Math.sign(dx) * step;
    }
  }
  state.playerX = Math.max(60, Math.min(VIEW_WIDTH - 60, state.playerX));
}

if (shot && stageShot(shot, state)) {
  announce();
  // Paint twice, synchronously, so a headless screenshot taken right after
  // load already shows the staged scene.
  advance(STEP);
  drawGame(ctx, state);
  advance(STEP);
  drawGame(ctx, state);
  window.__shotReady = true;
} else {
  announce();
  let last = performance.now();
  let carry = 0;
  (function loop(now) {
    const frame = Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    carry += frame;
    while (carry >= STEP) {
      advance(STEP);
      carry -= STEP;
    }
    drawGame(ctx, state);
    requestAnimationFrame(loop);
  })(last);
}
