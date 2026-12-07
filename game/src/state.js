// The game's state: what the player carries, what the keeper remembers, and
// where the story stands. One object, created fresh for a new game and for
// every staged screenshot, so no run leaks into another.
import { PLAYER_START_X } from './config.js';

// The two objects the player starts with. The tin is spent filling the
// lantern and comes back as an empty tin; the keeper trades the empty tin
// for the brass key, so the strip always holds exactly two objects.
export const ITEM_DEFS = {
  oil: { id: 'oil', name: 'Oil Tin', blurb: 'Lamp oil, half full.' },
  emptyTin: { id: 'emptyTin', name: 'Empty Tin', blurb: 'The oil is spent.' },
  flint: { id: 'flint', name: 'Flint', blurb: 'A grey flint. It throws sparks.' },
  key: { id: 'key', name: 'Brass Key', blurb: 'Warm from the keeper’s hand.' },
};

export function createGameState() {
  return {
    // The keeper remembers what the player did: that is the story's memory.
    flags: {
      metKeeper: false,
      triedDoorFirst: false,
      lanternFilled: false,
      lanternLit: false,
      keyGiven: false,
      doorOpen: false,
      won: false,
    },
    inventory: [ITEM_DEFS.oil, ITEM_DEFS.flint],
    selectedIndex: -1,
    dialogue: {
      speaker: 'Mira',
      text: 'Evening, traveller. The lamp went dark, and this door only opens for a lit lantern.',
    },
    playerX: PLAYER_START_X,
    walkTargetX: null,
    pendingAction: null,
    hoverHotspotId: null,
    hoverSlotIndex: -1,
    time: 0,
    chime: null,
  };
}

// Swap one carried object for another, keeping the strip at two objects.
export function replaceInventoryItem(state, oldId, newItem) {
  const at = state.inventory.findIndex((item) => item.id === oldId);
  if (at >= 0) state.inventory[at] = newItem;
}

export function hasInventoryItem(state, id) {
  return state.inventory.some((item) => item.id === id);
}

export function removeInventoryItem(state, id) {
  state.inventory = state.inventory.filter((item) => item.id !== id);
}
