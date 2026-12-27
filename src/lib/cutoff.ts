/**
 * The toy scorecard in the hero: two made-up bell curves of credit scores, one for
 * borrowers who repay and one for those who default. No real lending data is involved.
 */
type Curve = { mean: number; sd: number; height: number }

export const SCORES = { from: 300, to: 850 }
export const repay: Curve = { mean: 645, sd: 68, height: 1 }
export const defaults: Curve = { mean: 500, sd: 62, height: 0.58 }
export const START = 575

const bell = (c: Curve, score: number) => Math.exp(-(((score - c.mean) / c.sd) ** 2) / 2)

/** Where a score sits across the chart, 0 to 100. */
export const across = (score: number) => ((score - SCORES.from) / (SCORES.to - SCORES.from)) * 100

/** The filled curve as an SVG path in a box 100 wide and 100 high. */
export function area(c: Curve) {
  let d = 'M0 100'
  for (let s = SCORES.from; s <= SCORES.to; s += 5) d += `L${across(s).toFixed(2)} ${(100 - 100 * top(c, s)).toFixed(2)}`
  return `${d}L100 100Z`
}

/** Height of the curve at a score, 0 to 1. */
export const top = (c: Curve, score: number) => 0.95 * c.height * bell(c, score)

/** Share of a group that scores at or above the cutoff, as a whole percentage. */
export function approved(c: Curve, cutoff: number) {
  let above = 0
  let all = 0
  for (let s = SCORES.from; s <= SCORES.to; s++) {
    const p = bell(c, s)
    all += p
    if (s >= cutoff) above += p
  }
  return Math.round((above / all) * 100)
}

/** A share in words. The made-up curves never quite reach none or all. */
export const worded = (share: number) => (share >= 100 ? 'over 99%' : share <= 0 ? 'under 1%' : `${share}%`)
