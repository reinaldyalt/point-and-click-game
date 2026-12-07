// Shared constants for The Lantern Keeper's Door: the canvas size, the layout
// bands (scene, dialogue box, inventory strip) and the three hotspots.
export const VIEW_WIDTH = 1280;
export const VIEW_HEIGHT = 720;

// The painted scene occupies the top of the canvas; the dialogue box and the
// inventory strip sit below it, always visible.
export const SCENE_BOTTOM = 556;
export const DIALOGUE_TOP = 560;
export const DIALOGUE_HEIGHT = 72;
export const INVENTORY_TOP = 640;
export const INVENTORY_HEIGHT = 72;
export const GROUND_Y = 556;

// The three hotspots, in canvas coordinates. Each one is a thing the player
// can see and use: the wall lantern, Mira the keeper, and the oak door.
export const HOTSPOTS = {
  lantern: { id: 'lantern', label: 'Wall Lantern', x: 396, y: 196, w: 116, h: 164 },
  door: { id: 'door', label: 'Oak Door', x: 556, y: 168, w: 196, h: 388 },
  mira: { id: 'mira', label: 'Mira, the Keeper', x: 816, y: 214, w: 138, h: 342 },
};

// Where the travelling player stands at the start, and how fast they walk.
export const PLAYER_START_X = 218;
export const PLAYER_WALK_SPEED = 340;

// Palette: a dusk coast, a warm cottage, a cold blue night.
export const PALETTE = {
  skyTop: '#1c2340',
  skyMid: '#3a3a63',
  skyLow: '#c97e4a',
  sea: '#232c4a',
  wall: '#8a6a4f',
  wallDark: '#6b4f38',
  stone: '#9a8a76',
  doorWood: '#5d3d24',
  doorWoodDark: '#452c17',
  brass: '#d9a441',
  brassDark: '#a67c2e',
  glowWarm: '#ffb85c',
  parchment: '#f2e3c2',
  parchmentDark: '#d9c49a',
  ink: '#2e2118',
  miraCloak: '#2f6f6a',
  miraScarf: '#e07840',
  travelerCoat: '#7a4a3a',
};
