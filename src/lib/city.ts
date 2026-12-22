// Skyline and star generator, adapted from nightshift-astro-template (MIT, see licenses/).

/** Deterministic random: every build draws the same city and the same sky. */
export function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export const CITY_W = 1200;
export const CITY_H = 360;
export const WIN_W = 9;
export const WIN_H = 12;

function buildCity() {
  const rand = seeded(42);
  const buildings: { x: number; w: number; h: number; step: number }[] = [];
  const windows: { x: number; y: number; threshold: number }[] = [];
  let x = -10;
  while (x < CITY_W) {
    const w = 64 + Math.round(rand() * 70);
    const h = 120 + Math.round(rand() * 200);
    buildings.push({ x, w, h, step: rand() > 0.6 ? 14 + Math.round(rand() * 18) : 0 });
    const cols = Math.floor((w - 18) / 20);
    const rows = Math.floor((h - 34) / 26);
    const offset = (w - cols * 20 + 20 - WIN_W) / 2;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        windows.push({ x: x + offset + c * 20, y: CITY_H - h + 24 + r * 26, threshold: rand() });
      }
    }
    x += w + 6;
  }
  // One window near the centre of the frame never goes dark.
  const target = buildings[Math.floor(buildings.length * 0.58)];
  const awake = windows.filter((win) => win.x > target.x && win.x < target.x + target.w).sort((a, b) => a.y - b.y)[2];
  return { buildings, windows, awake };
}

export const CITY = buildCity();

/** Position of the lit window inside the skyline box, in percent. */
export const AWAKE_POS = {
  left: ((CITY.awake.x + WIN_W / 2) / CITY_W) * 100,
  top: ((CITY.awake.y + WIN_H / 2) / CITY_H) * 100,
};
