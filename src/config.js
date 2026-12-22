// Shared constants and palette for Neon Whispers.
export const CONFIG = {
  seed: 1337,
  world: {
    block: 22,
    street: 10,
    cols: 5,
    rows: 4,
  },
  player: {
    walkSpeed: 3.4,
    runSpeed: 6.2,
    turnSpeed: 10,
    gravity: 18,
    jumpVel: 7.6,
    radius: 0.42,
    height: 0.72,
  },
  camera: {
    minDist: 4.2,
    maxDist: 12,
    minPitch: 0.18,
    maxPitch: 1.18,
    defaultPitch: 0.42,
    defaultYaw: Math.PI * 0.85,
    defaultDist: 7.2,
    shoulder: 0.65,
  },
  fog: {
    color: 0x0c2233,
    near: 28,
    far: 150,
  },
  // Colour story: amber / teal / rose / muted green / deep blue
  palette: {
    skyTop: 0x132a52,
    skyMid: 0x3a5e8a,
    skyHorizon: 0xf0a06a,
    ambient: 0x6d8fb8,
    sun: 0xffc487,
    moon: 0x8fb6ff,
    neonAmber: 0xffa85a,
    neonRose: 0xff6f9f,
    neonTeal: 0x6fe6df,
    neonViolet: 0xc59aff,
    windowWarm: 0xffc87a,
    fogNight: 0x091a28,
    fogDusk: 0x2a3f52,
  },
  cycle: {
    // minutes of real time for a full day loop
    fullCycleMinutes: 14,
    // start at evening
    startPhase: 0.72,
  },
};
