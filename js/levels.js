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
    name: 'Fungal Garden',
    subtitle: 'Stroll across wide glowing terraces in a lively subterranean garden',
    timeLimit: 90,
    theme: {
      skyTop: '#0b2e26',
      skyBottom: '#1d5444',
      accent: '#34d399',
      gold: '#fde047',
      platTop: '#4ade80',
      platBody: '#164234',
      platTrim: '#f9a8d4',
    },
    spawn: { x: 55, y: 390 },
    goal: { x: 882, y: 196 },
    platforms: [
      { x: 20, y: 440, w: 185, h: 40 },
      { x: 235, y: 390, w: 175, h: 34 },
      { x: 645, y: 295, w: 160, h: 32 },
      { x: 775, y: 248, w: 165, h: 36 },
    ],
    movingPlatforms: [
      { x: 445, y: 340, w: 165, h: 26, ax: 430, ay: 345, bx: 465, by: 330, speed: 1.3 },
    ],
    crumblePlatforms: [],
    gears: [
      { x: 605, y: 255, r: 21, speed: 1.9 },
    ],
    steamVents: [],
    pendulums: [],
    bouncePads: [],
    checkpoints: [
      { x: 320, y: 372 },
    ],
    gates: [
      { x: 822, y: 158, w: 14, h: 90, openAt: 1.0 },
    ],
    barriers: [
      { x: 325, y: 310, w: 14, h: 80, type: 'cyan', period: 5, offset: 0 },
      { x: 715, y: 215, w: 14, h: 80, type: 'amber', period: 4.4, offset: 0 },
      { x: 525, y: 255, w: 14, h: 80, type: 'red', period: 4.2, offset: 0.5 },
    ],
    shards: [
      { x: 150, y: 396 },
      { x: 290, y: 346 },
      { x: 490, y: 296 },
      { x: 600, y: 296 },
      { x: 760, y: 252 },
    ],
    hints: [
      { x: 332, y: 282, text: 'CYAN = Boost' },
      { x: 830, y: 132, text: 'Fill 100% to Open' },
    ],
  },
  {
    id: 4,
    name: 'Crystal Cavern',
    subtitle: 'Leap across glowing crystal ledges and time your path past moving hazards',
    timeLimit: 90,
    theme: {
      skyTop: '#0f172a',
      skyBottom: '#1e3a5f',
      accent: '#38bdf8',
      gold: '#e0f2fe',
      platTop: '#60a5fa',
      platBody: '#1e293b',
      platTrim: '#c4b5fd',
    },
    spawn: { x: 55, y: 400 },
    goal: { x: 882, y: 146 },
    platforms: [
      { x: 20, y: 450, w: 185, h: 38 },
      { x: 245, y: 400, w: 165, h: 30 },
      { x: 590, y: 375, w: 180, h: 30 },
      { x: 430, y: 255, w: 195, h: 28 },
      { x: 180, y: 235, w: 185, h: 28 },
      { x: 775, y: 198, w: 165, h: 32 },
    ],
    movingPlatforms: [
      { x: 440, y: 390, w: 120, h: 22, ax: 430, ay: 395, bx: 465, by: 375, speed: 1.6 },
    ],
    crumblePlatforms: [],
    gears: [
      { x: 330, y: 330, r: 21, speed: 2.0 },
      { x: 560, y: 185, r: 20, speed: -2.0 },
    ],
    steamVents: [],
    pendulums: [
      { pivotX: 395, pivotY: 10, length: 160, bobR: 18, maxAngle: 0.45, speed: 1.6, offset: 0.3 },
    ],
    bouncePads: [
      { x: 675, y: 363, w: 62, h: 12 },
    ],
    checkpoints: [
      { x: 625, y: 357 },
      { x: 515, y: 237 },
    ],
    gates: [
      { x: 822, y: 108, w: 14, h: 90, openAt: 1.0 },
    ],
    barriers: [
      { x: 275, y: 155, w: 14, h: 80, type: 'cyan', period: 5, offset: 0 },
      { x: 635, y: 295, w: 14, h: 80, type: 'red', period: 3.8, offset: 0.4 },
      { x: 485, y: 175, w: 14, h: 80, type: 'amber', period: 4.0, offset: 0.8 },
    ],
    shards: [
      { x: 140, y: 406 },
      { x: 385, y: 356 },
      { x: 745, y: 330 },
      { x: 565, y: 210 },
      { x: 225, y: 190 },
      { x: 720, y: 158 },
    ],
    hints: [
      { x: 706, y: 342, text: 'Spring Pad ↑' },
      { x: 830, y: 82, text: '100% Crystal Gate' },
    ],
  },
  {
    id: 5,
    name: 'Golden Mycelium',
    subtitle: 'Ascend the glowing golden sanctuary through staged gates and checkpoints',
    timeLimit: 100,
    theme: {
      skyTop: '#261a06',
      skyBottom: '#4a310a',
      accent: '#fbbf24',
      gold: '#fef08a',
      platTop: '#f59e0b',
      platBody: '#422006',
      platTrim: '#fde68a',
    },
    spawn: { x: 52, y: 410 },
    goal: { x: 882, y: 108 },
    platforms: [
      { x: 18, y: 460, w: 165, h: 38 },
      { x: 225, y: 415, w: 175, h: 30 },
      { x: 445, y: 375, w: 180, h: 30 },
      { x: 675, y: 335, w: 175, h: 30 },
      { x: 450, y: 235, w: 185, h: 28 },
      { x: 180, y: 215, w: 175, h: 28 },
      { x: 775, y: 160, w: 165, h: 30 },
    ],
    movingPlatforms: [
      { x: 645, y: 195, w: 115, h: 22, ax: 635, ay: 220, bx: 660, by: 175, speed: 1.7 },
    ],
    crumblePlatforms: [
      { x: 375, y: 225, w: 60, h: 20 },
    ],
    gears: [
      { x: 315, y: 345, r: 22, speed: 2.1 },
      { x: 705, y: 265, r: 21, speed: -2.2 },
    ],
    steamVents: [
      { x: 245, y: 415, w: 24, h: 145, period: 3.6, offset: 0.4 },
    ],
    pendulums: [
      { pivotX: 540, pivotY: 10, length: 145, bobR: 18, maxAngle: 0.5, speed: 1.7, offset: 0 },
    ],
    bouncePads: [
      { x: 745, y: 323, w: 62, h: 12 },
    ],
    checkpoints: [
      { x: 530, y: 357 },
      { x: 485, y: 217 },
    ],
    gates: [
      { x: 590, y: 285, w: 14, h: 90, openAt: 0.5 },
      { x: 822, y: 70, w: 14, h: 90, openAt: 1.0 },
    ],
    barriers: [
      { x: 265, y: 335, w: 14, h: 80, type: 'cyan', period: 5, offset: 0 },
      { x: 495, y: 295, w: 14, h: 80, type: 'amber', period: 4.0, offset: 0 },
      { x: 280, y: 135, w: 14, h: 80, type: 'red', period: 3.8, offset: 0.5 },
    ],
    shards: [
      { x: 135, y: 416 },
      { x: 355, y: 370 },
      { x: 550, y: 330 },
      { x: 710, y: 290 },
      { x: 560, y: 190 },
      { x: 225, y: 170 },
      { x: 705, y: 130 },
    ],
    hints: [
      { x: 597, y: 260, text: '50% Gate' },
      { x: 830, y: 44, text: '100% Final Gate' },
    ],
  },
];
