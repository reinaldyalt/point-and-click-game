// The puzzle: what happens when the player clicks a hotspot, with or without
// a selected inventory object. The story, not brute-force combining, solves
// it: oil fills the lantern, flint lights it, the keeper remembers the lit
// lamp and trades the empty tin for the brass key, and the key opens the door.
import { HOTSPOTS } from './config.js';
import { ITEM_DEFS, hasInventoryItem, replaceInventoryItem } from './state.js';
import {
  doorObservation,
  keeperGreeting,
  lanternObservation,
  setDialogue,
  winLine,
} from './dialogue.js';

// Where the player walks to before using a hotspot.
export function walkTargetFor(hotspotId) {
  const spot = HOTSPOTS[hotspotId];
  if (!spot) return null;
  if (hotspotId === 'lantern') return spot.x + spot.w / 2 - 90;
  if (hotspotId === 'door') return spot.x + spot.w / 2;
  return spot.x - 70;
}

// Click a hotspot with nothing selected: look, talk, or try the door.
export function clickHotspot(state, hotspotId) {
  const f = state.flags;
  if (f.won) return 'none';
  if (hotspotId === 'lantern') {
    setDialogue(state, 'Traveller', lanternObservation(state));
    return 'tap';
  }
  if (hotspotId === 'mira') {
    f.metKeeper = true;
    if (f.lanternLit && !f.keyGiven) {
      f.keyGiven = true;
      replaceInventoryItem(state, 'emptyTin', ITEM_DEFS.key);
      state.selectedIndex = -1;
      setDialogue(state, 'Mira', keeperGreeting(state));
      return 'gift';
    }
    setDialogue(state, 'Mira', keeperGreeting(state));
    return 'talk';
  }
  if (hotspotId === 'door') {
    if (!f.keyGiven) {
      f.triedDoorFirst = true;
      setDialogue(state, 'Traveller', 'Locked. ' + doorObservation(state));
      return 'locked';
    }
    setDialogue(state, 'Traveller', 'Locked — but I hold the brass key. Select it, then the door.');
    return 'locked';
  }
  return 'none';
}

// Use the selected inventory object on a hotspot. Returns a chime name.
export function useSelectedOnHotspot(state, hotspotId) {
  const f = state.flags;
  const selected = state.inventory[state.selectedIndex];
  if (!selected || f.won) return 'none';

  if (hotspotId === 'lantern') {
    if (selected.id === 'oil' && !f.lanternFilled) {
      f.lanternFilled = true;
      replaceInventoryItem(state, 'oil', ITEM_DEFS.emptyTin);
      state.selectedIndex = -1;
      setDialogue(state, 'Traveller', 'You pour the oil in, slow and steady. The wick drinks it up.');
      return 'pour';
    }
    if (selected.id === 'flint') {
      if (!f.lanternFilled) {
        setDialogue(state, 'Traveller', 'Sparks fall on a dry wick. Nothing catches — the lantern needs oil first.');
        return 'tap';
      }
      if (!f.lanternLit) {
        f.lanternLit = true;
        state.selectedIndex = -1;
        setDialogue(state, 'Mira', 'Oh — look at her burn! You lit my lamp, traveller. Come, let me thank you properly.');
        return 'light';
      }
    }
    if (selected.id === 'key') {
      setDialogue(state, 'Traveller', 'The brass key does not fit the lantern. It fits a door.');
      return 'tap';
    }
    setDialogue(state, 'Traveller', 'That does nothing here.');
    return 'tap';
  }

  if (hotspotId === 'door') {
    if (selected.id === 'key' && f.keyGiven) {
      f.doorOpen = true;
      f.won = true;
      setDialogue(state, 'Mira', winLine());
      return 'win';
    }
    if (selected.id === 'key') {
      setDialogue(state, 'Traveller', 'The key turns halfway and sticks. This is not its door — not yet.');
      return 'locked';
    }
    setDialogue(state, 'Traveller', 'That will not open an oak door.');
    return 'tap';
  }

  if (hotspotId === 'mira') {
    if (selected.id === 'emptyTin') {
      setDialogue(state, 'Mira', 'Keep the tin, traveller. A keeper never litters her own step — but thank you.');
      return 'talk';
    }
    setDialogue(state, 'Mira', 'Kind of you — but the lamp is what I need, not that.');
    return 'talk';
  }
  return 'none';
}

// Pick an inventory slot up, or put it back down.
export function toggleInventorySlot(state, slotIndex) {
  if (slotIndex < 0 || slotIndex >= state.inventory.length) return 'none';
  state.selectedIndex = state.selectedIndex === slotIndex ? -1 : slotIndex;
  return 'tap';
}

export function hasKey(state) {
  return hasInventoryItem(state, 'key');
}
