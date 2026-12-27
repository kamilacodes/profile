import { chance } from './chance.ts'

/** A made-up electricity-like series for the thesis illustration, from about -1 to 1. */
export const forecast = (k: number) => 0.4 * Math.sin(k * 0.13) + 0.16 * Math.sin(k * 0.047 + 1) + 0.1 * Math.sin(k * 0.26 + 0.6)

const SPREAD = 0.17
/** Half the band: 1.645 standard deviations, which nine outcomes in ten should fall inside. */
export const BAND = 1.645 * SPREAD

/** What happened at step k: the forecast plus normally distributed noise, capped to stay in the picture. */
export function outcome(k: number) {
  const noise = Math.sqrt(-2 * Math.log(chance(k + 0.31) + 1e-6)) * Math.cos(6.283 * chance(k + 0.77))
  return forecast(k) + SPREAD * Math.max(-2.4, Math.min(2.4, noise))
}

export const isMiss = (k: number) => Math.abs(outcome(k) - forecast(k)) > BAND
