// The inventory strip: two slots at the bottom of the screen, drawn icons for
// the objects the player carries, and the slot the player has picked up.
import { INVENTORY_HEIGHT, INVENTORY_TOP, PALETTE, VIEW_WIDTH } from './config.js';

const SLOT_SIZE = 52;
const SLOT_GAP = 14;
const STRIP_X = 24;

// The strip's slot rectangles, in canvas coordinates, for hit testing.
export function inventorySlotRects(state) {
  return state.inventory.map((item, i) => ({
    index: i,
    item,
    x: STRIP_X + i * (SLOT_SIZE + SLOT_GAP),
    y: INVENTORY_TOP + 5,
    w: SLOT_SIZE,
    h: SLOT_SIZE,
  }));
}

export function slotAtPoint(state, x, y) {
  const hit = inventorySlotRects(state).find(
    (slot) => x >= slot.x && x <= slot.x + slot.w && y >= slot.y && y <= slot.y + slot.h,
  );
  return hit ? hit.index : -1;
}

export function drawInventoryStrip(ctx, state) {
  ctx.fillStyle = '#241a12';
  ctx.fillRect(0, INVENTORY_TOP, VIEW_WIDTH, INVENTORY_HEIGHT);
  ctx.fillStyle = '#3a2c1e';
  ctx.fillRect(0, INVENTORY_TOP, VIEW_WIDTH, 2);

  for (const slot of inventorySlotRects(state)) {
    const selected = state.selectedIndex === slot.index;
    const hovered = state.hoverSlotIndex === slot.index;
    ctx.fillStyle = selected ? '#4a3419' : hovered ? '#33261a' : '#2e2115';
    ctx.strokeStyle = selected ? PALETTE.glowWarm : '#6b5636';
    ctx.lineWidth = selected ? 3 : 1.5;
    roundRect(ctx, slot.x, slot.y, slot.w, slot.h, 8);
    ctx.fill();
    ctx.stroke();
    drawItemIcon(ctx, slot.item.id, slot.x + slot.w / 2, slot.y + slot.h / 2 - 2);
    ctx.fillStyle = selected ? PALETTE.glowWarm : '#d9c49a';
    ctx.font = '11px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(slot.item.name, slot.x + slot.w / 2, slot.y + slot.h + 12);
  }

  ctx.fillStyle = '#a98f68';
  ctx.font = 'italic 13px Georgia, serif';
  ctx.textAlign = 'right';
  const hint = state.selectedIndex >= 0
    ? `Holding: ${state.inventory[state.selectedIndex].name} — click a hotspot to use it.`
    : 'Click an object to pick it up, then click where it belongs.';
  ctx.fillText(hint, VIEW_WIDTH - 24, INVENTORY_TOP + INVENTORY_HEIGHT / 2);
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

// Each carried object drawn as a small painted icon, no image files needed.
export function drawItemIcon(ctx, itemId, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineWidth = 2;
  if (itemId === 'oil') {
    ctx.fillStyle = '#b98a3e';
    ctx.strokeStyle = '#7a5a22';
    ctx.beginPath();
    ctx.moveTo(-11, -4);
    ctx.lineTo(-11, 10);
    ctx.lineTo(9, 10);
    ctx.lineTo(9, -4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(9, -2);
    ctx.lineTo(16, -10);
    ctx.lineTo(16, -4);
    ctx.lineTo(10, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#e8c87a';
    ctx.fillRect(-7, -8, 16, 4);
  } else if (itemId === 'emptyTin') {
    ctx.fillStyle = '#8a7a5e';
    ctx.strokeStyle = '#5e5238';
    ctx.beginPath();
    ctx.moveTo(-11, -4);
    ctx.lineTo(-11, 10);
    ctx.lineTo(9, 10);
    ctx.lineTo(9, -4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#5e5238';
    ctx.beginPath();
    ctx.moveTo(-7, 2);
    ctx.lineTo(5, 2);
    ctx.stroke();
  } else if (itemId === 'flint') {
    ctx.fillStyle = '#6e6e78';
    ctx.strokeStyle = '#43434c';
    ctx.beginPath();
    ctx.moveTo(-12, 6);
    ctx.lineTo(-6, -10);
    ctx.lineTo(6, -12);
    ctx.lineTo(13, 2);
    ctx.lineTo(6, 11);
    ctx.lineTo(-7, 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffd76a';
    ctx.beginPath();
    ctx.moveTo(14, -14);
    ctx.lineTo(17, -6);
    ctx.lineTo(11, -8);
    ctx.closePath();
    ctx.fill();
  } else if (itemId === 'key') {
    ctx.strokeStyle = PALETTE.brass;
    ctx.fillStyle = PALETTE.brass;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-8, 0, 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-2, 0);
    ctx.lineTo(14, 0);
    ctx.stroke();
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(9, 0);
    ctx.lineTo(9, 7);
    ctx.moveTo(13, 0);
    ctx.lineTo(13, 7);
    ctx.stroke();
  }
  ctx.restore();
}
