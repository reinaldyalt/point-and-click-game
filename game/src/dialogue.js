// Every line anyone says. Mira the keeper remembers what the player did:
// whether they rattled her door before greeting her, and whether they lit
// her lamp. The narrator speaks the plain observations.
import { ITEM_DEFS } from './state.js';

export function setDialogue(state, speaker, text) {
  state.dialogue = { speaker, text };
}

// What Mira says when the player talks to her. Her memory of the player
// shapes every greeting after the first.
export function keeperGreeting(state) {
  const f = state.flags;
  if (f.keyGiven) {
    return 'The key is yours, traveller. The door knows its own key — use it, and mind the step inside.';
  }
  if (f.lanternLit) {
    return 'You lit my lamp without being asked. Here — the brass key. A lit lantern earns an open door.';
  }
  if (f.triedDoorFirst) {
    return 'You rattled my door before so much as a hello. Help me with the lamp first, and we shall talk keys.';
  }
  return 'I am Mira, keeper of this light. The lamp went dark at dusk, and I cannot leave my post to fetch oil.';
}

export function lanternObservation(state) {
  const f = state.flags;
  if (f.lanternLit) return 'The lantern burns warm and steady. Its light reaches all the way to the sea path.';
  if (f.lanternFilled) return 'The lantern is full of oil now. It only wants a spark.';
  return 'The wall lantern is dry as bone. No oil, no light — and no open door, the keeper says.';
}

export function doorObservation(state) {
  const f = state.flags;
  if (f.won) return 'The door stands open, warm light spilling onto the step.';
  if (f.keyGiven) return 'The oak door is locked. The keyhole is shaped like a little lantern flame.';
  return 'The oak door is locked fast. Its keyhole is shaped like a little lantern flame.';
}

// The win line, spoken when the door finally opens.
export function winLine() {
  return 'The door swings open, and warm light spills onto the step. Inside: a kettle, a chair, and a night without the cold.';
}

export function itemBlurb(itemId) {
  return ITEM_DEFS[itemId] ? ITEM_DEFS[itemId].blurb : '';
}
