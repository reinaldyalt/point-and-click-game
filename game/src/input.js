// Mouse, touch and keyboard input: hover changes the cursor and names the
// hotspot, a click walks the traveller over and then uses the hotspot, and
// the number keys pick inventory objects up.
import { HOTSPOTS, VIEW_HEIGHT, VIEW_WIDTH } from './config.js';
import { clickHotspot, toggleInventorySlot, useSelectedOnHotspot, walkTargetFor } from './puzzle.js';
import { slotAtPoint } from './inventory.js';

function hotspotAtPoint(x, y) {
  for (const spot of Object.values(HOTSPOTS)) {
    if (x >= spot.x && x <= spot.x + spot.w && y >= spot.y && y <= spot.y + spot.h) {
      return spot.id;
    }
  }
  return null;
}

function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW_WIDTH,
    y: ((event.clientY - rect.top) / rect.height) * VIEW_HEIGHT,
  };
}

export function attachInput(canvas, state, onAction) {
  canvas.addEventListener('mousemove', (event) => {
    const { x, y } = canvasPoint(canvas, event);
    state.hoverHotspotId = hotspotAtPoint(x, y);
    state.hoverSlotIndex = slotAtPoint(state, x, y);
    canvas.style.cursor = state.hoverHotspotId || state.hoverSlotIndex >= 0 ? 'pointer' : 'default';
  });

  canvas.addEventListener('click', (event) => {
    const { x, y } = canvasPoint(canvas, event);
    const slot = slotAtPoint(state, x, y);
    if (slot >= 0) {
      onAction(toggleInventorySlot(state, slot));
      return;
    }
    const hotspotId = hotspotAtPoint(x, y);
    if (!hotspotId || state.flags.won) return;
    // Walk to the hotspot first, then use it: walking and using answer at once.
    state.walkTargetX = walkTargetFor(hotspotId);
    state.pendingAction = () => {
      const chime = state.selectedIndex >= 0
        ? useSelectedOnHotspot(state, hotspotId)
        : clickHotspot(state, hotspotId);
      onAction(chime);
    };
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'r' || event.key === 'R') {
      window.dispatchEvent(new CustomEvent('lantern-restart'));
      return;
    }
    if (event.key === 'Escape') {
      state.selectedIndex = -1;
      return;
    }
    const slot = Number.parseInt(event.key, 10) - 1;
    if (slot >= 0 && slot < state.inventory.length) {
      onAction(toggleInventorySlot(state, slot));
    }
  });
}
