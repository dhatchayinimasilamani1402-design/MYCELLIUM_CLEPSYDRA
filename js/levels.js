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
    subtitle: 'Stroll across wide glowing terraces, short jumps, and gentle bridges',
    timeLimit: 95,
    theme: {
      skyTop: '#16292d',
      skyBottom: '#2d5c4e',
      accent: '#86efac',
      gold: '#fde047',
      platTop: '#5ca388',
      platBody: '#274d40',
      platTrim: '#f0abfc',
    },
    spawn: { x: 55, y: 420 },
    goal: { x: 892, y: 153 },
    platforms: [
      { x: 15, y: 470, w: 190, h: 36 },
      { x: 245, y: 410, w: 185, h: 30 },
      { x: 470, y: 350, w: 195, h: 30 },
      { x: 770, y: 205, w: 175, h: 34 },
    ],
    movingPlatforms: [
      { x: 650, y: 280, w: 130, h: 24, ax: 635, ay: 315, bx: 655, by: 240, speed: 1.1 },
    ],
    crumblePlatforms: [],
    gears: [],
    steamVents: [],
    pendulums: [],
    bouncePads: [],
    checkpoints: [
      { x: 540, y: 332 },
    ],
    gates: [
      { x: 825, y: 115, w: 14, h: 90, openAt: 1.0 },
    ],
    barriers: [
      { x: 330, y: 330, w: 14, h: 80, type: 'cyan', period: 5, offset: 0 },
      { x: 590, y: 270, w: 14, h: 80, type: 'amber', period: 4.8, offset: 0 },
    ],
    shards: [
      { x: 145, y: 428 },
      { x: 300, y: 368 },
      { x: 400, y: 368 },
      { x: 505, y: 308 },
      { x: 710, y: 215 },
    ],
    hints: [
      { x: 337, y: 304, text: 'CYAN = Boost' },
      { x: 540, y: 290, text: 'Checkpoint' },
    ],
  },
  {
    id: 4,
    name: 'Crystal Cavern',
    subtitle: 'Cross glowing crystal ledges, gentle moving bridges, and wide pathways',
    timeLimit: 95,
    theme: {
      skyTop: '#0b1838',
      skyBottom: '#1a3b6e',
      accent: '#67e8f9',
      gold: '#f9d976',
      platTop: '#5697c9',
      platBody: '#1b3859',
      platTrim: '#bae6fd',
    },
    spawn: { x: 50, y: 410 },
    goal: { x: 888, y: 143 },
    platforms: [
      { x: 15, y: 460, w: 170, h: 34 },
      { x: 225, y: 420, w: 170, h: 28 },
      { x: 440, y: 380, w: 175, h: 28 },
      { x: 660, y: 330, w: 150, h: 28 },
      { x: 200, y: 225, w: 170, h: 28 },
      { x: 765, y: 195, w: 175, h: 32 },
    ],
    movingPlatforms: [
      { x: 430, y: 265, w: 135, h: 24, ax: 415, ay: 265, bx: 530, by: 265, speed: 1.3 },
    ],
    crumblePlatforms: [],
    gears: [
      { x: 525, y: 320, r: 21, speed: -1.8 },
    ],
    steamVents: [],
    pendulums: [],
    bouncePads: [
      { x: 705, y: 318, w: 60, h: 12 },
    ],
    checkpoints: [
      { x: 465, y: 362 },
    ],
    gates: [
      { x: 822, y: 105, w: 14, h: 90, openAt: 1.0 },
    ],
    barriers: [
      { x: 285, y: 340, w: 14, h: 80, type: 'cyan', period: 5, offset: 0 },
      { x: 340, y: 145, w: 14, h: 80, type: 'red', period: 4.6, offset: 0.4 },
    ],
    shards: [
      { x: 140, y: 418 },
      { x: 345, y: 378 },
      { x: 565, y: 338 },
      { x: 745, y: 288 },
      { x: 495, y: 220 },
      { x: 255, y: 182 },
    ],
    hints: [
      { x: 735, y: 268, text: 'Spring Pad' },
      { x: 829, y: 78, text: '100% Gate' },
    ],
  },
  {
    id: 5,
    name: 'Golden Mycelium',
    subtitle: 'Ascend the glowing golden fungal sanctuary through gates and checkpoints',
    timeLimit: 110,
    theme: {
      skyTop: '#261708',
      skyBottom: '#4f2f0d',
      accent: '#fde047',
      gold: '#fef08a',
      platTop: '#b58326',
      platBody: '#4d330a',
      platTrim: '#fde68a',
    },
    spawn: { x: 48, y: 420 },
    goal: { x: 480, y: 98 },
    platforms: [
      // Lower golden wing
      { x: 15, y: 470, w: 165, h: 34 },
      { x: 230, y: 430, w: 165, h: 28 },
      { x: 445, y: 390, w: 170, h: 28 },
      { x: 665, y: 430, w: 175, h: 28 },
      // Mid sanctuary terraces
      { x: 100, y: 265, w: 165, h: 28 },
      { x: 690, y: 265, w: 170, h: 28 },
      // Crown exit platform (top center)
      { x: 375, y: 150, w: 210, h: 32 },
    ],
    movingPlatforms: [
      { x: 280, y: 245, w: 115, h: 22, ax: 270, ay: 255, bx: 315, by: 225, speed: 1.3 },
      { x: 560, y: 245, w: 115, h: 22, ax: 550, ay: 255, bx: 590, by: 225, speed: 1.3 },
    ],
    crumblePlatforms: [],
    gears: [
      { x: 530, y: 325, r: 21, speed: 1.9 },
    ],
    steamVents: [
      { x: 300, y: 430, w: 26, h: 120, period: 4.0, offset: 0.3 },
    ],
    pendulums: [],
    bouncePads: [
      { x: 755, y: 418, w: 60, h: 12 },
      { x: 115, y: 458, w: 60, h: 12 },
    ],
    checkpoints: [
      { x: 475, y: 372 },
      { x: 760, y: 247 },
    ],
    gates: [
      { x: 420, y: 60, w: 14, h: 90, openAt: 0.5 },
      { x: 526, y: 60, w: 14, h: 90, openAt: 1.0 },
    ],
    barriers: [
      { x: 185, y: 185, w: 14, h: 80, type: 'cyan', period: 5, offset: 0 },
      { x: 720, y: 350, w: 14, h: 80, type: 'amber', period: 4.2, offset: 0.6 },
      { x: 695, y: 185, w: 14, h: 80, type: 'red', period: 4.4, offset: 0.4 },
    ],
    shards: [
      { x: 110, y: 428 },
      { x: 365, y: 388 },
      { x: 565, y: 348 },
      { x: 705, y: 388 },
      { x: 145, y: 222 },
      { x: 815, y: 222 },
      { x: 480, y: 195 },
    ],
    hints: [
      { x: 427, y: 34, text: '50% Gate' },
      { x: 533, y: 34, text: '100% Gate' },
    ],
  },
];
