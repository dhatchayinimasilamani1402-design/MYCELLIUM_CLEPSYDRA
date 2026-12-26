/**
 * 5 unique, progressively challenging levels for Clepsydra.
 * Logical canvas dimensions: 960 x 540
 */
window.CLEPSYDRA_LEVELS = [
  {
    id: 1,
    name: 'Fungal Introduction',
    subtitle: 'Follow the glowing path, gather shards, and open the vessel gate',
    timeLimit: 85,
    theme: {
      skyTop: '#0d2238',
      skyBottom: '#163d52',
      accent: '#5eead4',
      gold: '#f0c96b',
      platTop: '#3e5c6b',
      platBody: '#1e3240',
      platTrim: '#d4af5f',
    },
    spawn: { x: 60, y: 390 },
    goal: { x: 878, y: 368 },
    platforms: [
      { x: 20, y: 440, w: 260, h: 40 },
      { x: 325, y: 425, w: 185, h: 32 },
      { x: 555, y: 410, w: 175, h: 32 },
      { x: 770, y: 420, w: 170, h: 40 },
    ],
    movingPlatforms: [],
    crumblePlatforms: [],
    gears: [],
    steamVents: [],
    pendulums: [],
    bouncePads: [],
    gates: [
      { x: 816, y: 330, w: 14, h: 90, openAt: 1.0 },
    ],
    barriers: [
      { x: 635, y: 330, w: 14, h: 80, type: 'cyan', period: 5, offset: 0 },
    ],
    shards: [
      { x: 215, y: 396 },
      { x: 415, y: 380 },
      { x: 600, y: 366 },
      { x: 705, y: 366 },
    ],
    hints: [
      { x: 135, y: 345, text: '← / → or A / D to Move' },
      { x: 302, y: 345, text: 'SPACE / ↑ to Jump' },
      { x: 465, y: 320, text: 'Collect Shards → Fill Vessel' },
      { x: 840, y: 278, text: 'Gate Opens at 100%' },
    ],
  },
  {
    id: 2,
    name: 'Split-Lane Challenge',
    subtitle: 'Branch across upper and lower lanes to master Red, Amber, and Cyan barriers',
    timeLimit: 75,
    theme: {
      skyTop: '#241812',
      skyBottom: '#422818',
      accent: '#fbbf24',
      gold: '#fde68a',
      platTop: '#6b4d33',
      platBody: '#382516',
      platTrim: '#e5a93b',
    },
    spawn: { x: 55, y: 310 },
    goal: { x: 882, y: 262 },
    platforms: [
      // Starting hub
      { x: 20, y: 360, w: 125, h: 34 },
      // Upper lane (comfortable 80px step up from starting hub)
      { x: 195, y: 280, w: 170, h: 26 },
      { x: 560, y: 255, w: 160, h: 26 },
      // Lower lane
      { x: 200, y: 420, w: 185, h: 28 },
      { x: 455, y: 420, w: 185, h: 28 },
      { x: 690, y: 390, w: 125, h: 28 },
      // Exit hub
      { x: 785, y: 314, w: 155, h: 32 },
    ],
    movingPlatforms: [
      { x: 395, y: 268, w: 120, h: 22, ax: 390, ay: 280, bx: 425, by: 252, speed: 1.5 },
    ],
    crumblePlatforms: [],
    gears: [
      { x: 545, y: 350, r: 22, speed: -2.0 },
    ],
    steamVents: [],
    pendulums: [],
    bouncePads: [
      { x: 710, y: 378, w: 56, h: 12 },
    ],
    gates: [
      { x: 822, y: 224, w: 14, h: 90, openAt: 1.0 },
    ],
    barriers: [
      { x: 285, y: 200, w: 14, h: 80, type: 'cyan', period: 5, offset: 0 },
      { x: 640, y: 175, w: 14, h: 80, type: 'amber', period: 4.4, offset: 0 },
      { x: 330, y: 340, w: 14, h: 80, type: 'red', period: 4.2, offset: 0.5 },
    ],
    shards: [
      { x: 245, y: 238 },
      { x: 455, y: 220 },
      { x: 685, y: 212 },
      { x: 265, y: 378 },
      { x: 495, y: 378 },
      { x: 745, y: 346 },
    ],
    hints: [
      { x: 292, y: 174, text: 'CYAN = Boost' },
      { x: 647, y: 150, text: 'AMBER = Slow' },
      { x: 337, y: 314, text: 'RED = Wait for SAFE' },
    ],
  },
  {
    id: 3,
    name: 'Spore Maze',
    subtitle: 'Navigate branching fungal corridors, crumbling bridges, and steam vents',
    timeLimit: 95,
    theme: {
      skyTop: '#0d261f',
      skyBottom: '#1c4536',
      accent: '#6ee7b7',
      gold: '#fcd34d',
      platTop: '#4f6b5d',
      platBody: '#24362d',
      platTrim: '#d99b52',
    },
    spawn: { x: 52, y: 420 },
    goal: { x: 882, y: 118 },
    platforms: [
      // Bottom maze corridor
      { x: 15, y: 470, w: 145, h: 36 },
      { x: 350, y: 460, w: 145, h: 28 },
      { x: 755, y: 455, w: 165, h: 28 },
      // Mid-level labyrinth ledges
      { x: 115, y: 315, w: 155, h: 26 },
      { x: 420, y: 325, w: 145, h: 26 },
      { x: 645, y: 300, w: 120, h: 26 },
      // Upper canopy & exit
      { x: 220, y: 225, w: 145, h: 26 },
      { x: 805, y: 170, w: 135, h: 28 },
    ],
    movingPlatforms: [
      { x: 565, y: 230, w: 110, h: 22, ax: 525, ay: 255, bx: 605, by: 190, speed: 1.3 },
    ],
    crumblePlatforms: [
      { x: 195, y: 460, w: 80, h: 20 },
      { x: 530, y: 455, w: 80, h: 20 },
      { x: 640, y: 455, w: 80, h: 20 },
      { x: 300, y: 320, w: 85, h: 20 },
      { x: 405, y: 225, w: 90, h: 20 },
    ],
    gears: [
      { x: 420, y: 390, r: 23, speed: 1.8 },
    ],
    steamVents: [
      { x: 225, y: 460, w: 26, h: 155, period: 4.0, offset: 0.0 },
      { x: 560, y: 455, w: 26, h: 165, period: 3.8, offset: 1.2 },
      { x: 690, y: 300, w: 26, h: 145, period: 3.6, offset: 0.6 },
    ],
    pendulums: [],
    bouncePads: [
      { x: 85, y: 458, w: 56, h: 12 },
      { x: 785, y: 443, w: 56, h: 12 },
    ],
    checkpoints: [
      { x: 465, y: 307 },
    ],
    gates: [
      { x: 830, y: 80, w: 14, h: 90, openAt: 1.0 },
    ],
    barriers: [
      { x: 485, y: 245, w: 14, h: 80, type: 'red', period: 3.8, offset: 0.4 },
      { x: 190, y: 235, w: 14, h: 80, type: 'cyan', period: 4, offset: 0 },
    ],
    shards: [
      { x: 235, y: 418 },
      { x: 425, y: 418 },
      { x: 845, y: 412 },
      { x: 165, y: 274 },
      { x: 705, y: 256 },
      { x: 290, y: 184 },
    ],
    hints: [
      { x: 190, y: 205, text: 'Spore Alcove' },
      { x: 840, y: 52, text: 'Fill 100% to Open' },
    ],
  },
  {
    id: 4,
    name: 'Rapid Siphon',
    subtitle: 'Ride water springs through timed gates and rapid barrier cycles',
    timeLimit: 95,
    theme: {
      skyTop: '#121536',
      skyBottom: '#23295e',
      accent: '#a5b4fc',
      gold: '#f9d976',
      platTop: '#4c5280',
      platBody: '#25294a',
      platTrim: '#cbd5e1',
    },
    spawn: { x: 58, y: 430 },
    goal: { x: 878, y: 98 },
    platforms: [
      { x: 20, y: 480, w: 170, h: 36 },
      { x: 240, y: 470, w: 120, h: 28 },
      { x: 420, y: 300, w: 135, h: 26 },
      { x: 140, y: 180, w: 140, h: 26 },
      { x: 630, y: 370, w: 130, h: 26 },
      { x: 790, y: 150, w: 145, h: 26 },
    ],
    movingPlatforms: [
      { x: 540, y: 165, w: 110, h: 22, ax: 500, ay: 180, bx: 625, by: 160, speed: 1.4 },
    ],
    crumblePlatforms: [
      { x: 315, y: 180, w: 85, h: 20 },
    ],
    gears: [
      { x: 700, y: 270, r: 26, speed: -2.0 },
    ],
    steamVents: [],
    pendulums: [
      { pivotX: 350, pivotY: 20, length: 240, bobR: 22, maxAngle: 0.56, speed: 1.5, offset: 0 },
      { pivotX: 600, pivotY: 10, length: 225, bobR: 22, maxAngle: 0.52, speed: 1.6, offset: 1.6 },
    ],
    bouncePads: [
      { x: 268, y: 458, w: 64, h: 12 },
      { x: 663, y: 358, w: 64, h: 12 },
    ],
    checkpoints: [
      { x: 440, y: 282 },
    ],
    gates: [
      { x: 540, y: 210, w: 14, h: 90, openAt: 0.5 },
      { x: 832, y: 60, w: 14, h: 90, openAt: 1.0 },
    ],
    barriers: [
      { x: 480, y: 215, w: 14, h: 85, type: 'amber', period: 3.4, offset: 0 },
      { x: 690, y: 285, w: 14, h: 85, type: 'red', period: 3.2, offset: 1.1 },
      { x: 210, y: 95, w: 14, h: 85, type: 'cyan', period: 4, offset: 0 },
    ],
    shards: [
      { x: 300, y: 330 },
      { x: 485, y: 256 },
      { x: 210, y: 138 },
      { x: 357, y: 138 },
      { x: 695, y: 326 },
      { x: 590, y: 122 },
      { x: 840, y: 108 },
    ],
    hints: [
      { x: 547, y: 185, text: '50% Gate' },
      { x: 839, y: 34, text: '100% Gate' },
    ],
  },
  {
    id: 5,
    name: 'Mycelium Master',
    subtitle: 'Conquer every barrier, hazard, and staged gate in the final chamber',
    timeLimit: 105,
    theme: {
      skyTop: '#240f1e',
      skyBottom: '#421a2c',
      accent: '#fda4af',
      gold: '#fde047',
      platTop: '#6b3b4e',
      platBody: '#331a25',
      platTrim: '#f0c96b',
    },
    spawn: { x: 48, y: 430 },
    goal: { x: 885, y: 92 },
    platforms: [
      { x: 15, y: 480, w: 120, h: 36 },
      { x: 345, y: 445, w: 115, h: 24 },
      { x: 750, y: 430, w: 140, h: 24 },
      { x: 520, y: 285, w: 120, h: 24 },
      { x: 95, y: 230, w: 115, h: 24 },
      { x: 825, y: 144, w: 120, h: 24 },
    ],
    movingPlatforms: [
      { x: 590, y: 410, w: 100, h: 20, ax: 560, ay: 420, bx: 630, by: 360, speed: 1.5 },
      { x: 660, y: 160, w: 105, h: 20, ax: 635, ay: 185, bx: 700, by: 145, speed: 1.6 },
    ],
    crumblePlatforms: [
      { x: 165, y: 465, w: 72, h: 20 },
      { x: 255, y: 455, w: 72, h: 20 },
      { x: 255, y: 230, w: 80, h: 20 },
      { x: 380, y: 195, w: 85, h: 20 },
    ],
    gears: [
      { x: 400, y: 380, r: 24, speed: 2.1 },
      { x: 815, y: 325, r: 25, speed: -2.2 },
    ],
    steamVents: [
      { x: 210, y: 465, w: 26, h: 160, period: 3.6, offset: 0.2 },
      { x: 565, y: 285, w: 26, h: 155, period: 3.4, offset: 1.0 },
    ],
    pendulums: [
      { pivotX: 300, pivotY: 10, length: 205, bobR: 20, maxAngle: 0.52, speed: 1.7, offset: 0.4 },
      { pivotX: 520, pivotY: 10, length: 185, bobR: 20, maxAngle: 0.48, speed: 1.8, offset: 1.8 },
    ],
    bouncePads: [
      { x: 788, y: 418, w: 62, h: 12 },
    ],
    checkpoints: [
      { x: 540, y: 267 },
    ],
    gates: [
      { x: 446, y: 355, w: 14, h: 90, openAt: 0.35 },
      { x: 624, y: 195, w: 14, h: 90, openAt: 0.7 },
      { x: 838, y: 54, w: 14, h: 90, openAt: 1.0 },
    ],
    barriers: [
      { x: 395, y: 360, w: 14, h: 85, type: 'red', period: 3.1, offset: 0.2 },
      { x: 575, y: 200, w: 14, h: 85, type: 'amber', period: 3.0, offset: 0.8 },
      { x: 150, y: 145, w: 14, h: 85, type: 'cyan', period: 4, offset: 0 },
    ],
    shards: [
      { x: 200, y: 418 },
      { x: 400, y: 335 },
      { x: 645, y: 330 },
      { x: 820, y: 380 },
      { x: 575, y: 238 },
      { x: 150, y: 186 },
      { x: 420, y: 150 },
      { x: 730, y: 118 },
    ],
    hints: [
      { x: 453, y: 330, text: '35% Gate' },
      { x: 631, y: 170, text: '70% Gate' },
      { x: 845, y: 28, text: '100% Final Gate' },
    ],
  },
];
