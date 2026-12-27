import { chance, smooth } from './chance.ts'

/**
 * The four Uzum analyses as one crowd of made-up applicants that rearranges itself.
 * Each scene gives an applicant's place (0 to 1 both ways), colour and opacity at a time in seconds.
 */
export type Dot = { x: number; y: number; hue: 'cobalt' | 'coral' | 'quiet' | 'ink'; alpha: number }
/** `ratio` is the stage's height over its width, so round shapes stay round. */
type Scene = (i: number, t: number, ratio: number) => Dot

export const CROWD = 150
export const GATES = [0.3, 0.52, 0.74]

/** Applicants meet three rules. The first two turn some away; the third has been dropped. */
const rules: Scene = (i, t) => {
  const u = (t * (0.085 + 0.02 * chance(i + 20)) + chance(i + 50)) % 1
  const luck = chance(i + 100)
  const stop = luck < 0.2 ? GATES[0]! : luck < 0.38 ? GATES[1]! : 2
  const y = 0.2 + 0.62 * chance(i)
  const ends = Math.min(1, u * 14, (1 - u) * 14)
  if (u > stop - 0.02) {
    const past = u - stop + 0.02
    return { x: stop - 0.02, y: y + past * 0.5, hue: 'ink', alpha: 1 - smooth(0.04, 0.2, past) }
  }
  return { x: u, y, hue: u > GATES[1]! ? 'cobalt' : 'quiet', alpha: ends }
}

/** Where the credit bureau's later record is read. */
export const BUREAU = 0.5

/**
 * Approved applicants on top, declined below, both looked up later. If the policy holds, defaults
 * are more common among the declined. Many of the declined never took another loan.
 */
const followed: Scene = (i, t) => {
  const u = (t * (0.075 + 0.015 * chance(i + 20)) + chance(i + 50)) % 1
  const wasApproved = i % 5 < 2
  const y = wasApproved ? 0.18 + 0.2 * chance(i) : 0.52 + 0.28 * chance(i)
  const luck = chance(i + 200)
  const later = wasApproved ? (luck < 0.07 ? 'coral' : 'cobalt') : luck < 0.3 ? 'coral' : luck < 0.6 ? 'cobalt' : 'quiet'
  return { x: 0.04 + 0.92 * u, y, hue: u < BUREAU - 0.04 ? 'ink' : later, alpha: Math.min(1, u * 14, (1 - u) * 14) }
}

/** Place n in an even, round cluster around 0, in shares of the stage's height. */
function spiral(n: number, step: number) {
  const r = step * Math.sqrt(n + 0.5)
  return { x: r * Math.cos(n * 2.39996), y: r * Math.sin(n * 2.39996) }
}

/** All clients sit around `CLIENTS`; the plan assumed that the ones inside `PLAN` qualify. */
export const CLIENTS = { x: 0.29, y: 0.48 }
export const PLAN = { x: 0.08, y: -0.06, r: 0.18 }
const QUALIFIED = { x: 0.76, y: 0.48 }

/** The real test finds some of those and some others. Holds each client's place in the new group, or -1. */
const rank: number[] = []
let found = 0
for (let i = 0; i < CROWD; i++) {
  const p = spiral(i, 0.026)
  const planned = Math.hypot(p.x - PLAN.x, p.y - PLAN.y) < PLAN.r
  rank.push(chance(i + 300) < (planned ? 0.72 : 0.15) ? found++ : -1)
}

/** Where a client starts, for the pale mark left behind when they move to the qualified group. */
export function origin(i: number, ratio: number) {
  const p = spiral(i, 0.026)
  return { x: CLIENTS.x + p.x * ratio, y: CLIENTS.y + p.y, leaves: rank[i]! >= 0 }
}

/** Clients who really qualify light up, inside the plan's circle and outside it, then gather. */
const eligible: Scene = (i, t, ratio) => {
  const s = t % 12
  const from = origin(i, ratio)
  const back = 1 - smooth(11, 11.9, s)
  const go = from.leaves ? smooth(0, 1.4, s - 3 - 1.8 * chance(i + 400)) * back : 0
  const p = spiral(Math.max(0, rank[i]!), 0.03)
  const arc = Math.sin(go * Math.PI) * (chance(i + 500) - 0.5) * 0.25
  return {
    x: from.x + (QUALIFIED.x + p.x * ratio - from.x) * go + 0.002 * Math.sin(t * 1.3 + i),
    y: from.y + (QUALIFIED.y + p.y - from.y) * go + arc + 0.004 * Math.cos(t * 1.1 + i * 1.7),
    hue: from.leaves && s > 2 + chance(i + 600) && back > 0.5 ? 'cobalt' : 'quiet',
    alpha: 1,
  }
}

const COLUMNS = 15
const isDouble = (i: number) => i % COLUMNS > 0 && chance(i + 500) < 0.18

/** A table of clients. The ones counted twice fold into their neighbour, and the rest close ranks. */
const doubles: Scene = (i, t) => {
  const s = t % 12
  const back = 1 - smooth(11, 11.9, s)
  const place = (n: number) => ({ x: 0.1 + (0.8 * (n % COLUMNS)) / (COLUMNS - 1), y: 0.14 + 0.066 * Math.floor(n / COLUMNS) })
  const at = place(i)
  if (isDouble(i)) {
    const fold = smooth(0, 0.9, s - 1.4 - 1.4 * chance(i + 600)) * back
    return { x: at.x + (place(i - 1).x - at.x) * fold, y: at.y, hue: 'coral', alpha: 1 - smooth(0.7, 1, fold) }
  }
  let gone = 0
  for (let n = 0; n < i; n++) if (isDouble(n)) gone++
  const close = smooth(0, 1.2, s - 4 - 0.9 * (i / CROWD)) * back
  const to = place(i - gone)
  return { x: at.x + (to.x - at.x) * close, y: at.y + (to.y - at.y) * close, hue: close > 0.5 ? 'cobalt' : 'quiet', alpha: 1 }
}

/** In the order of `uzum.results`. */
export const scenes = [rules, followed, eligible, doubles]
/** The moment of each scene to hold when motion is off. */
export const STILLS = [4.6, 4.6, 8, 1.3]
