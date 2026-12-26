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
    subtitle: 'Ride bounce pads and twin lifts through a vertical fungal tower',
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
    spawn: { x: 55, y: 420 },
    goal: { x: 882, y: 122 },
    platforms: [
      // Bottom floor pads
      { x: 20, y: 470, w: 190, h: 36 },
      { x: 290, y: 470, w: 180, h: 36 },
      { x: 640, y: 460, w: 180, h: 36 },
      // Mid-upper vertical tower ledges
      { x: 40, y: 245, w: 170, h: 28 },
      { x: 500, y: 255, w: 140, h: 28 },
      // Top-right exit ledge
      { x: 760, y: 175, w: 180, h: 32 },
    ],
    movingPlatforms: [
      // Horizontal bridge across upper canopy
      { x: 240, y: 245, w: 120, h: 22, ax: 230, ay: 245, bx: 365, by: 245, speed: 1.5 },
      // Vertical lift in center shaft
      { x: 495, y: 390, w: 115, h: 22, ax: 495, ay: 445, bx: 495, by: 285, speed: 1.4 },
    ],
    crumblePlatforms: [],
    gears: [
      { x: 380, y: 405, r: 22, speed: 2.0 },
    ],
    steamVents: [],
    pendulums: [],
    bouncePads: [
      { x: 130, y: 458, w: 62, h: 12 },
      { x: 735, y: 448, w: 62, h: 12 },
    ],
    checkpoints: [
      { x: 570, y: 237 },
    ],
    gates: [
      { x: 816, y: 15, w: 14, h: 160, openAt: 1.0 },
    ],
    barriers: [
      { x: 135, y: 165, w: 14, h: 80, type: 'red', period: 4.0, offset: 0.4 },
    ],
    shards: [
      { x: 75, y: 425 },
      { x: 315, y: 425 },
      { x: 675, y: 415 },
      { x: 90, y: 200 },
      { x: 340, y: 200 },
      { x: 705, y: 140 },
    ],
    hints: [
      { x: 160, y: 432, text: 'Bounce ↑' },
      { x: 765, y: 422, text: 'Bounce ↑' },
      { x: 823, y: 196, text: '100% Gate' },
    ],
  },
  {
    id: 4,
    name: 'Crystal Cavern',
    subtitle: 'Cross the crumbling crystal chain to unlock the 50% lift to the upper vault',
    timeLimit: 95,
    theme: {
      skyTop: '#0f172a',
      skyBottom: '#1e3a5f',
      accent: '#38bdf8',
      gold: '#e0f2fe',
      platTop: '#60a5fa',
      platBody: '#1e293b',
      platTrim: '#c4b5fd',
    },
    spawn: { x: 52, y: 400 },
    goal: { x: 105, y: 138 },
    platforms: [
      // Lower floor start & right landing
      { x: 20, y: 450, w: 150, h: 38 },
      { x: 685, y: 450, w: 255, h: 38 },
      // Upper vault (accessible only after 50% gate opens)
      { x: 460, y: 225, w: 205, h: 28 },
      { x: 245, y: 205, w: 165, h: 28 },
      { x: 30, y: 190, w: 165, h: 32 },
    ],
    movingPlatforms: [
      // Lift up to upper half behind the 50% gate
      { x: 730, y: 360, w: 120, h: 22, ax: 730, ay: 420, bx: 730, by: 250, speed: 1.5 },
    ],
    crumblePlatforms: [
      { x: 205, y: 445, w: 92, h: 20 },
      { x: 325, y: 440, w: 92, h: 20 },
      { x: 445, y: 440, w: 92, h: 20 },
      { x: 565, y: 445, w: 92, h: 20 },
    ],
    gears: [],
    steamVents: [],
    pendulums: [
      { pivotX: 310, pivotY: 20, length: 240, bobR: 20, maxAngle: 0.45, speed: 1.7, offset: 0 },
      { pivotX: 540, pivotY: 20, length: 240, bobR: 20, maxAngle: 0.45, speed: 1.7, offset: 1.5 },
    ],
    bouncePads: [],
    checkpoints: [
      { x: 880, y: 432 },
      { x: 560, y: 207 },
    ],
    gates: [
      // Blocks the only route from the lower floor to the moving lift & upper half
      { x: 695, y: 230, w: 14, h: 220, openAt: 0.5 },
    ],
    barriers: [],
    shards: [
      { x: 250, y: 400 },
      { x: 370, y: 395 },
      { x: 490, y: 395 },
      { x: 610, y: 400 },
      { x: 625, y: 180 },
      { x: 330, y: 160 },
      { x: 165, y: 145 },
    ],
    hints: [
      { x: 430, y: 350, text: 'Keep Moving!' },
      { x: 702, y: 215, text: '50% Gate' },
    ],
  },
  {
    id: 5,
    name: 'Golden Mycelium',
    subtitle: 'Ascend from bottom-left to top-right through every clockwork & fungal trial',
    timeLimit: 110,
    theme: {
      skyTop: '#261a06',
      skyBottom: '#4a310a',
      accent: '#fbbf24',
      gold: '#fef08a',
      platTop: '#f59e0b',
      platBody: '#422006',
      platTrim: '#fde68a',
    },
    spawn: { x: 48, y: 425 },
    goal: { x: 882, y: 98 },
    platforms: [
      // Bottom-left start
      { x: 16, y: 475, w: 145, h: 36 },
      { x: 375, y: 450, w: 160, h: 30 },
      // Mid-level crossing
      { x: 720, y: 390, w: 175, h: 30 },
      { x: 425, y: 270, w: 185, h: 28 },
      { x: 130, y: 240, w: 155, h: 28 },
      // Top-right finale
      { x: 760, y: 150, w: 180, h: 30 },
    ],
    movingPlatforms: [
      { x: 585, y: 415, w: 110, h: 22, ax: 560, ay: 430, bx: 610, by: 395, speed: 1.5 },
      { x: 635, y: 190, w: 105, h: 22, ax: 620, ay: 220, bx: 650, by: 165, speed: 1.6 },
    ],
    crumblePlatforms: [
      { x: 190, y: 465, w: 72, h: 20 },
      { x: 285, y: 458, w: 72, h: 20 },
    ],
    gears: [
      { x: 455, y: 380, r: 21, speed: 2.0 },
      { x: 765, y: 295, r: 21, speed: -2.1 },
    ],
    steamVents: [
      { x: 235, y: 465, w: 24, h: 145, period: 3.6, offset: 0.2 },
    ],
    pendulums: [
      { pivotX: 345, pivotY: 15, length: 175, bobR: 18, maxAngle: 0.48, speed: 1.7, offset: 0.4 },
    ],
    bouncePads: [
      { x: 810, y: 378, w: 58, h: 12 },
    ],
    checkpoints: [
      { x: 470, y: 432 },
      { x: 525, y: 252 },
    ],
    gates: [
      { x: 525, y: 300, w: 14, h: 150, openAt: 0.25 },
      { x: 816, y: 0, w: 14, h: 150, openAt: 1.0 },
    ],
    barriers: [
      { x: 115, y: 395, w: 14, h: 80, type: 'cyan', period: 5, offset: 0 },
      { x: 495, y: 190, w: 14, h: 80, type: 'amber', period: 4.0, offset: 0.3 },
      { x: 225, y: 160, w: 14, h: 80, type: 'red', period: 3.8, offset: 0.6 },
    ],
    shards: [
      { x: 225, y: 420 },
      { x: 410, y: 405 },
      { x: 630, y: 360 },
      { x: 760, y: 345 },
      { x: 560, y: 225 },
      { x: 175, y: 195 },
      { x: 355, y: 185 },
      { x: 685, y: 125 },
    ],
    hints: [
      { x: 532, y: 282, text: '25% Gate' },
      { x: 823, y: 168, text: '100% Final Gate' },
    ],
  },
];
