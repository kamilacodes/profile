import { chance } from '../lib/chance.ts'
import { SCORES, across, defaults, repay, top } from '../lib/cutoff.ts'
import { token, useCanvas } from '../lib/useCanvas.ts'

const COUNT = 130
/** How far above the plot applicants appear; matches `.arrivals` in index.css. */
const ABOVE = 80

/** Applicants landing on the hero chart: each falls onto its own score, and sinks in if approved. */
export function Arrivals({ cut }: { cut: number }) {
  const canvas = useCanvas((ctx, width, height, time) => {
    const plot = height - ABOVE
    const colors = { ground: token('ground'), ink: token('ink'), cobalt: token('cobalt'), coral: token('coral'), soft: token('soft') }
    const radius = width < 600 ? 2.6 : 3.4
    for (let i = 0; i < COUNT; i++) {
      const beat = time / (3.6 + 2 * chance(i)) + chance(i + 40)
      const run = Math.floor(beat)
      const u = beat - run
      const seed = i * 13.7 + run * 7.3
      const isBad = chance(seed) < 0.36
      const group = isBad ? defaults : repay
      const spread = Math.sqrt(-2 * Math.log(chance(seed + 1) + 1e-4)) * Math.cos(6.283 * chance(seed + 2))
      const score = group.mean + group.sd * spread
      if (score < SCORES.from + 8 || score > SCORES.to - 8) continue
      const surface = height - plot * top(group, score)
      const start = surface - ABOVE + 8
      const y = start + (height - start) * u * u * (3 - 2 * u)
      const through = score >= cut
      const inside = y > surface
      ctx.globalAlpha = Math.min(1, u * 5) * Math.min(1, (1 - u) * (through ? 12 : 3))
      ctx.fillStyle = through && inside ? (isBad ? colors.ink : colors.ground) : isBad ? colors.coral : through ? colors.cobalt : colors.soft
      ctx.beginPath()
      ctx.arc((across(score) / 100) * width, y, radius, 0, 7)
      ctx.fill()
    }
    ctx.globalAlpha = 1
  }, 40)
  return <canvas ref={canvas} className="arrivals" aria-hidden="true" />
}
