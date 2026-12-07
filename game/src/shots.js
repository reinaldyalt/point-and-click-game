// Staged screenshots: ?shot=<name> puts the game in one exact state, paints
// it twice and sets window.__shotReady, so a headless browser can capture a
// real render of the game's own code. The states are the story's beats, and
// every one of them shows the scene, the character, the three hotspots, a
// dialogue line and the inventory strip with two objects.
import { ITEM_DEFS } from './state.js';
import { setDialogue } from './dialogue.js';

export function stageShot(name, state) {
  const f = state.flags;
  if (name === 'start') {
    // The opening: Mira's greeting, oil tin and flint in the pack.
    return true;
  }
  if (name === 'lit') {
    f.lanternFilled = true;
    f.lanternLit = true;
    state.inventory = [ITEM_DEFS.emptyTin, ITEM_DEFS.flint];
    state.playerX = 420;
    setDialogue(state, 'Mira', 'Oh — look at her burn! You lit my lamp, traveller. Come, let me thank you properly.');
    return true;
  }
  if (name === 'key') {
    f.lanternFilled = true;
    f.lanternLit = true;
    f.metKeeper = true;
    f.keyGiven = true;
    state.inventory = [ITEM_DEFS.flint, ITEM_DEFS.key];
    state.playerX = 760;
    setDialogue(state, 'Mira', 'You lit my lamp without being asked. Here — the brass key. A lit lantern earns an open door.');
    return true;
  }
  if (name === 'win') {
    f.lanternFilled = true;
    f.lanternLit = true;
    f.metKeeper = true;
    f.keyGiven = true;
    f.doorOpen = true;
    f.won = true;
    state.inventory = [ITEM_DEFS.flint, ITEM_DEFS.key];
    state.playerX = 654;
    setDialogue(state, 'Mira', 'The door swings open, and warm light spills onto the step. Inside: a kettle, a chair, and a night without the cold.');
    return true;
  }
  return false;
}
