// The painted scene: dusk sky, sea, cottage wall, oak door, wall lantern,
// Mira the keeper and the travelling player, all drawn on one canvas with
// gradients and shapes — no image files. Also the dialogue box, the hotspot
// markers that say what can be used, and the open-door win overlay.
import {
  DIALOGUE_HEIGHT,
  DIALOGUE_TOP,
  GROUND_Y,
  HOTSPOTS,
  PALETTE,
  SCENE_BOTTOM,
  VIEW_HEIGHT,
  VIEW_WIDTH,
} from './config.js';
import { drawInventoryStrip } from './inventory.js';

export function drawGame(ctx, state) {
  drawSky(ctx, state.time);
  drawSeaAndHills(ctx);
  drawCottage(ctx, state);
  drawGround(ctx);
  drawHotspotMarkers(ctx, state);
  drawTraveler(ctx, state);
  drawDialogueBox(ctx, state);
  drawInventoryStrip(ctx, state);
  if (state.flags.won) drawWinOverlay(ctx, state);
}

function drawSky(ctx, time) {
  const sky = ctx.createLinearGradient(0, 0, 0, SCENE_BOTTOM);
  sky.addColorStop(0, PALETTE.skyTop);
  sky.addColorStop(0.55, PALETTE.skyMid);
  sky.addColorStop(1, PALETTE.skyLow);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, VIEW_WIDTH, SCENE_BOTTOM);

  // Stars, steady in the upper sky.
  ctx.fillStyle = 'rgba(255, 244, 214, 0.9)';
  const stars = [
    [70, 60], [180, 34], [300, 80], [420, 44], [560, 70], [700, 30], [830, 66],
    [960, 40], [1090, 74], [1200, 36], [240, 120], [640, 108], [1020, 120], [90, 150],
  ];
  for (const [x, y] of stars) {
    const twinkle = 0.55 + 0.35 * Math.sin(time / 900 + x);
    ctx.globalAlpha = twinkle;
    ctx.fillRect(x, y, 2.5, 2.5);
  }
  ctx.globalAlpha = 1;

  // A low moon over the sea.
  ctx.fillStyle = '#f4e8c8';
  ctx.beginPath();
  ctx.arc(1120, 110, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(220, 205, 170, 0.5)';
  ctx.beginPath();
  ctx.arc(1108, 100, 7, 0, Math.PI * 2);
  ctx.arc(1132, 122, 5, 0, Math.PI * 2);
  ctx.fill();
}

function drawSeaAndHills(ctx) {
  ctx.fillStyle = PALETTE.sea;
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.quadraticCurveTo(320, 430, 640, 462);
  ctx.quadraticCurveTo(960, 492, VIEW_WIDTH, 452);
  ctx.lineTo(VIEW_WIDTH, SCENE_BOTTOM);
  ctx.lineTo(0, SCENE_BOTTOM);
  ctx.closePath();
  ctx.fill();
  // Moonlight on the water.
  ctx.fillStyle = 'rgba(244, 232, 200, 0.25)';
  for (let i = 0; i < 5; i++) {
    ctx.fillRect(1060 + i * 8, 478 + i * 12, 90 - i * 12, 3);
  }
  // Far headland, a dark silhouette with a tiny far lighthouse.
  ctx.fillStyle = '#1a2036';
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.quadraticCurveTo(140, 400, 300, 458);
  ctx.lineTo(0, 500);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1a2036';
  ctx.fillRect(118, 396, 10, 62);
  ctx.fillStyle = 'rgba(255, 200, 110, 0.9)';
  ctx.beginPath();
  ctx.arc(123, 392, 4, 0, Math.PI * 2);
  ctx.fill();
}

function drawCottage(ctx, state) {
  // Stone wall with a timber beam, filling the middle of the scene.
  ctx.fillStyle = PALETTE.wall;
  ctx.fillRect(330, 120, 620, SCENE_BOTTOM - 120);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
  for (let y = 140; y < SCENE_BOTTOM - 20; y += 46) {
    ctx.fillRect(330, y, 620, 3);
  }
  for (let x = 350; x < 950; x += 90) {
    ctx.fillRect(x, 120, 3, SCENE_BOTTOM - 120);
  }
  // Timber beam above the door.
  ctx.fillStyle = '#4a3018';
  ctx.fillRect(320, 104, 640, 22);
  ctx.fillStyle = '#5d3d24';
  ctx.fillRect(320, 104, 640, 5);
  // Roof edge.
  ctx.fillStyle = '#33241a';
  ctx.beginPath();
  ctx.moveTo(300, 110);
  ctx.lineTo(980, 110);
  ctx.lineTo(950, 62);
  ctx.lineTo(330, 62);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#4a3423';
  ctx.fillRect(330, 62, 620, 10);

  drawDoor(ctx, state);
  drawLantern(ctx, state);
  drawMira(ctx, state);
  drawWindow(ctx, state);
}

function drawWindow(ctx, state) {
  // A small round window, warm when the lantern burns.
  const cx = 905;
  const cy = 150;
  ctx.fillStyle = '#3a2a18';
  ctx.beginPath();
  ctx.arc(cx, cy, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = state.flags.lanternLit ? '#ffcf7a' : '#2c3550';
  ctx.beginPath();
  ctx.arc(cx, cy, 23, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3a2a18';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx - 23, cy);
  ctx.lineTo(cx + 23, cy);
  ctx.moveTo(cx, cy - 23);
  ctx.lineTo(cx, cy + 23);
  ctx.stroke();
}

function drawDoor(ctx, state) {
  const d = HOTSPOTS.door;
  const open = state.flags.doorOpen;
  ctx.fillStyle = '#3a2a18';
  ctx.fillRect(d.x - 10, d.y - 12, d.w + 20, d.h + 12);
  if (open) {
    // The doorway, warm light spilling out.
    const glow = ctx.createLinearGradient(d.x, 0, d.x + d.w, 0);
    glow.addColorStop(0, '#ffdf9e');
    glow.addColorStop(1, '#e8a54a');
    ctx.fillStyle = glow;
    ctx.fillRect(d.x, d.y, d.w, d.h);
    ctx.fillStyle = 'rgba(120, 70, 20, 0.55)';
    ctx.beginPath();
    ctx.moveTo(d.x + 8, d.y + d.h);
    ctx.lineTo(d.x + d.w - 8, d.y + d.h);
    ctx.lineTo(d.x + d.w + 60, d.y + d.h + 40);
    ctx.lineTo(d.x - 40, d.y + d.h + 40);
    ctx.closePath();
    ctx.fill();
    // The open door leaf, swung inward to the left.
    ctx.fillStyle = PALETTE.doorWoodDark;
    ctx.beginPath();
    ctx.moveTo(d.x + 6, d.y + 4);
    ctx.lineTo(d.x + 52, d.y + 18);
    ctx.lineTo(d.x + 52, d.y + d.h - 6);
    ctx.lineTo(d.x + 6, d.y + d.h - 2);
    ctx.closePath();
    ctx.fill();
    return;
  }
  ctx.fillStyle = PALETTE.doorWood;
  ctx.fillRect(d.x, d.y, d.w, d.h);
  ctx.strokeStyle = PALETTE.doorWoodDark;
  ctx.lineWidth = 3;
  for (const py of [d.y + 60, d.y + 200]) {
    ctx.strokeRect(d.x + 22, py, d.w - 44, 110);
  }
  ctx.beginPath();
  ctx.moveTo(d.x + d.w / 2, d.y);
  ctx.lineTo(d.x + d.w / 2, d.y + d.h);
  ctx.stroke();
  // Brass knob and the flame-shaped keyhole.
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(d.x + d.w - 34, d.y + d.h / 2, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2e2118';
  ctx.beginPath();
  ctx.moveTo(d.x + d.w - 34, d.y + d.h / 2 + 34);
  ctx.lineTo(d.x + d.w - 28, d.y + d.h / 2 + 48);
  ctx.lineTo(d.x + d.w - 40, d.y + d.h / 2 + 48);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(d.x + d.w - 34, d.y + d.h / 2 + 30, 4, 0, Math.PI * 2);
  ctx.fill();
  // A knocker, and a small carved lantern above the door.
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(d.x + d.w / 2, d.y + 30, 12, 0.3, Math.PI - 0.3);
  ctx.stroke();
}

function drawLantern(ctx, state) {
  const l = HOTSPOTS.lantern;
  const cx = l.x + l.w / 2;
  const cy = l.y + l.h / 2;
  const lit = state.flags.lanternLit;
  // Bracket and chain.
  ctx.strokeStyle = '#2e2118';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(l.x - 14, l.y + 8);
  ctx.lineTo(cx, l.y + 8);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx, l.y + 8);
  ctx.lineTo(cx, l.y + 26);
  ctx.stroke();
  // Warm halo once the lantern burns.
  if (lit) {
    const halo = ctx.createRadialGradient(cx, cy + 10, 8, cx, cy + 10, 190);
    halo.addColorStop(0, 'rgba(255, 184, 92, 0.55)');
    halo.addColorStop(1, 'rgba(255, 184, 92, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy + 10, 190, 0, Math.PI * 2);
    ctx.fill();
  }
  // Brass frame and glass.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(cx - 26, l.y + 22, 52, 10);
  ctx.fillStyle = lit ? '#ffe6a8' : '#8a94a8';
  ctx.fillRect(cx - 20, l.y + 32, 40, 62);
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 4;
  ctx.strokeRect(cx - 20, l.y + 32, 40, 62);
  ctx.beginPath();
  ctx.moveTo(cx - 20, l.y + 32);
  ctx.lineTo(cx + 20, l.y + 94);
  ctx.moveTo(cx + 20, l.y + 32);
  ctx.lineTo(cx - 20, l.y + 94);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brassDark;
  ctx.beginPath();
  ctx.moveTo(cx - 26, l.y + 94);
  ctx.lineTo(cx + 26, l.y + 94);
  ctx.lineTo(cx + 18, l.y + 108);
  ctx.lineTo(cx - 18, l.y + 108);
  ctx.closePath();
  ctx.fill();
  // The flame, flickering when lit; the wick when only filled.
  if (lit) {
    const flick = Math.sin(state.time / 130) * 2;
    ctx.fillStyle = '#ff9a2e';
    ctx.beginPath();
    ctx.moveTo(cx, l.y + 44 + flick);
    ctx.quadraticCurveTo(cx + 11, l.y + 66, cx, l.y + 86);
    ctx.quadraticCurveTo(cx - 11, l.y + 66, cx, l.y + 44 + flick);
    ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.moveTo(cx, l.y + 58);
    ctx.quadraticCurveTo(cx + 6, l.y + 72, cx, l.y + 84);
    ctx.quadraticCurveTo(cx - 6, l.y + 72, cx, l.y + 58);
    ctx.fill();
  } else if (state.flags.lanternFilled) {
    ctx.fillStyle = '#3a2a18';
    ctx.fillRect(cx - 2, l.y + 78, 4, 12);
  }
}

function drawMira(ctx, state) {
  const m = HOTSPOTS.mira;
  const cx = m.x + m.w / 2;
  const feet = m.y + m.h;
  const bob = Math.sin(state.time / 700) * 1.5;
  // Shadow.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.beginPath();
  ctx.ellipse(cx, feet + 2, 46, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  // Cloak: a tall teal silhouette that reads at a glance.
  ctx.fillStyle = PALETTE.miraCloak;
  ctx.beginPath();
  ctx.moveTo(cx - 14, feet - 168 + bob);
  ctx.quadraticCurveTo(cx - 44, feet - 90, cx - 40, feet);
  ctx.lineTo(cx + 40, feet);
  ctx.quadraticCurveTo(cx + 44, feet - 90, cx + 14, feet - 168 + bob);
  ctx.closePath();
  ctx.fill();
  // Warm scarf across the shoulders.
  ctx.fillStyle = PALETTE.miraScarf;
  ctx.beginPath();
  ctx.moveTo(cx - 22, feet - 158 + bob);
  ctx.quadraticCurveTo(cx, feet - 138 + bob, cx + 22, feet - 158 + bob);
  ctx.lineTo(cx + 18, feet - 142 + bob);
  ctx.quadraticCurveTo(cx, feet - 126 + bob, cx - 18, feet - 142 + bob);
  ctx.closePath();
  ctx.fill();
  // Head, hair bun, face.
  ctx.fillStyle = '#e8b98d';
  ctx.beginPath();
  ctx.arc(cx, feet - 186 + bob, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2a20';
  ctx.beginPath();
  ctx.arc(cx, feet - 192 + bob, 17, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, feet - 208 + bob, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2e2118';
  ctx.fillRect(cx - 9, feet - 190 + bob, 3, 3);
  ctx.fillRect(cx + 6, feet - 190 + bob, 3, 3);
  // A small brass lantern-key at her belt when she holds the key.
  if (state.flags.lanternLit && !state.flags.keyGiven) {
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.arc(cx + 30, feet - 96, 7, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawTraveler(ctx, state) {
  const feet = GROUND_Y;
  const x = state.playerX;
  const walking = state.walkTargetX !== null;
  const bob = walking ? Math.abs(Math.sin(state.time / 90)) * 3 : Math.sin(state.time / 800) * 1;
  // Shadow.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(x, feet + 2, 30, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  // Coat.
  ctx.fillStyle = PALETTE.travelerCoat;
  ctx.beginPath();
  ctx.moveTo(x - 9, feet - 92 - bob);
  ctx.quadraticCurveTo(x - 26, feet - 40, x - 22, feet);
  ctx.lineTo(x + 22, feet);
  ctx.quadraticCurveTo(x + 26, feet - 40, x + 9, feet - 92 - bob);
  ctx.closePath();
  ctx.fill();
  // Backpack.
  ctx.fillStyle = '#5a3a22';
  ctx.beginPath();
  ctx.ellipse(x - 24, feet - 62 - bob, 10, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  // Head and wide-brim hat.
  ctx.fillStyle = '#e8b98d';
  ctx.beginPath();
  ctx.arc(x, feet - 104 - bob, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a3018';
  ctx.beginPath();
  ctx.ellipse(x, feet - 112 - bob, 22, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(x - 11, feet - 126 - bob, 22, 12);
  // A walking stick when moving.
  if (walking) {
    ctx.strokeStyle = '#6b4f38';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + 24, feet - 70 - bob);
    ctx.lineTo(x + 30, feet);
    ctx.stroke();
  }
}

function drawGround(ctx) {
  ctx.fillStyle = '#5e4a35';
  ctx.fillRect(0, GROUND_Y, VIEW_WIDTH, SCENE_BOTTOM - GROUND_Y);
  ctx.fillStyle = '#6b563e';
  for (let x = 0; x < VIEW_WIDTH; x += 64) {
    ctx.beginPath();
    ctx.ellipse(x + 32, GROUND_Y + 18, 30, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
  ctx.fillRect(0, GROUND_Y, VIEW_WIDTH, 3);
  // Doormat in front of the oak door.
  ctx.fillStyle = '#7a4a3a';
  ctx.fillRect(600, GROUND_Y + 8, 130, 26);
  ctx.strokeStyle = '#d9c49a';
  ctx.lineWidth = 2;
  ctx.strokeRect(606, GROUND_Y + 12, 118, 18);
  // A potted rosemary by the wall.
  ctx.fillStyle = '#8a5a34';
  ctx.beginPath();
  ctx.moveTo(968, 512);
  ctx.lineTo(1000, 512);
  ctx.lineTo(994, 548);
  ctx.lineTo(974, 548);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#3f6b3a';
  ctx.beginPath();
  ctx.arc(984, 496, 22, 0, Math.PI * 2);
  ctx.arc(968, 506, 14, 0, Math.PI * 2);
  ctx.arc(1000, 506, 14, 0, Math.PI * 2);
  ctx.fill();
}

function drawHotspotMarkers(ctx, state) {
  const pulse = 0.55 + 0.45 * Math.sin(state.time / 350);
  for (const spot of Object.values(HOTSPOTS)) {
    const hovered = state.hoverHotspotId === spot.id;
    const cx = spot.x + spot.w / 2;
    ctx.save();
    ctx.globalAlpha = hovered ? 1 : 0.45 + pulse * 0.4;
    ctx.strokeStyle = PALETTE.glowWarm;
    ctx.lineWidth = hovered ? 3 : 2;
    ctx.setLineDash([8, 6]);
    ctx.strokeRect(spot.x, spot.y, spot.w, spot.h);
    ctx.setLineDash([]);
    // A small sparkle above the hotspot, and its name tag.
    ctx.fillStyle = PALETTE.glowWarm;
    ctx.beginPath();
    ctx.arc(cx, spot.y - 12, 4 + pulse * 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'bold 13px Georgia, serif';
    const label = spot.label;
    const tw = ctx.measureText(label).width;
    ctx.fillStyle = 'rgba(30, 20, 12, 0.85)';
    ctx.fillRect(cx - tw / 2 - 8, spot.y - 34, tw + 16, 20);
    ctx.fillStyle = '#ffe6a8';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, cx, spot.y - 24);
    ctx.restore();
  }
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawDialogueBox(ctx, state) {
  ctx.fillStyle = PALETTE.parchment;
  ctx.fillRect(16, DIALOGUE_TOP, VIEW_WIDTH - 32, DIALOGUE_HEIGHT);
  ctx.strokeStyle = PALETTE.parchmentDark;
  ctx.lineWidth = 2;
  ctx.strokeRect(16, DIALOGUE_TOP, VIEW_WIDTH - 32, DIALOGUE_HEIGHT);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(`${state.dialogue.speaker}:`, 32, DIALOGUE_TOP + 10);
  ctx.font = '16px Georgia, serif';
  const lines = wrapText(ctx, state.dialogue.text, VIEW_WIDTH - 220);
  lines.slice(0, 2).forEach((line, i) => {
    ctx.fillText(line, 32, DIALOGUE_TOP + 32 + i * 20);
  });
  // A small "click to continue the story" hint on the right.
  ctx.fillStyle = '#7a5a22';
  ctx.font = 'italic 12px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('click the scene to play', VIEW_WIDTH - 32, DIALOGUE_TOP + DIALOGUE_HEIGHT - 18);
  ctx.textAlign = 'left';
}

function drawWinOverlay(ctx, state) {
  ctx.fillStyle = 'rgba(20, 12, 6, 0.45)';
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  ctx.fillStyle = PALETTE.parchment;
  ctx.fillRect(290, 190, 700, 210);
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 3;
  ctx.strokeRect(290, 190, 700, 210);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 34px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('The Door Opens', 640, 240);
  ctx.font = '17px Georgia, serif';
  const lines = wrapText(ctx, 'The kettle sings inside, the chair is warm, and the night outside stays where it belongs — beyond a lit lantern.', 620);
  lines.forEach((line, i) => ctx.fillText(line, 640, 292 + i * 24));
  ctx.font = 'italic 15px Georgia, serif';
  ctx.fillStyle = '#7a5a22';
  ctx.fillText('Thank you for playing — press R to wander back to dusk.', 640, 372);
  ctx.textAlign = 'left';
}
