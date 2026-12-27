/** A fixed pseudo-random number from 0 to 1 for each seed, so every visit looks the same. */
export function chance(seed: number) {
  const v = Math.sin(seed * 127.1 + 311.7) * 43758.5453
  return v - Math.floor(v)
}

/** 0 below a, 1 above b, and a smooth climb between. */
export function smooth(a: number, b: number, v: number) {
  const u = Math.min(1, Math.max(0, (v - a) / (b - a)))
  return u * u * (3 - 2 * u)
}
