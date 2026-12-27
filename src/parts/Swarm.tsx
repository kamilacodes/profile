import { useEffect, useRef } from 'react'
import { smooth } from '../lib/chance.ts'
import { motionOn } from '../lib/motion.ts'
import { BUREAU, CLIENTS, CROWD, GATES, PLAN, STILLS, origin, scenes } from '../lib/swarm.ts'
import type { Dot } from '../lib/swarm.ts'
import { token, useCanvas } from '../lib/useCanvas.ts'

/** Words on the stage, placed in percent; a `key` puts a colour swatch in front. */
type Label = { text: string; x: number; y: number; key?: Dot['hue'] }
const LABELS: Label[][] = [
  [{ text: 'Kept', x: 30, y: 8 }, { text: 'Kept', x: 52, y: 8 }, { text: 'Dropped', x: 74, y: 8 }],
  [
    { text: 'Approved', x: 14, y: 9 }, { text: 'Declined', x: 14, y: 45 }, { text: 'Bureau data', x: 50, y: 9 },
    { text: 'Repaid', x: 14, y: 92, key: 'cobalt' }, { text: 'Defaulted', x: 43, y: 92, key: 'coral' }, { text: 'No new loan', x: 78, y: 92, key: 'quiet' },
  ],
  [{ text: 'Circle: the plan’s assumption', x: 40, y: 8 }, { text: 'All clients', x: 29, y: 92 }, { text: 'Actually eligible', x: 76, y: 92 }],
  [{ text: 'Counted twice', x: 27, y: 92, key: 'coral' }, { text: 'Counted once', x: 73, y: 92, key: 'cobalt' }],
]
/** How long the crowd takes to walk from one scene to the next, in seconds. */
const WALK = 1.5
export function Swarm({ scene }: { scene: number }) {
  const walk = useRef({ from: scene, to: scene, start: 0, before: 0, now: 0 })

  useEffect(() => {
    const w = walk.current
    if (w.to === scene) return
    Object.assign(w, { from: w.to, to: scene, before: w.start, start: w.now })
  }, [scene])

  const canvas = useCanvas((ctx, width, height, time) => {
    const w = walk.current
    w.now = time
    const still = !motionOn()
    const ratio = height / width
    const colors = { cobalt: token('cobalt'), coral: token('coral'), quiet: token('quiet'), ink: token('ink') }
    const radius = Math.max(3, Math.min(5.5, width / 110))
    const next = scenes[still ? scene : w.to]!
    const last = scenes[w.from]!
    const since = still ? STILLS[scene]! : time - w.start

    // How much of a scene's fixed drawing shows while the crowd walks in or out.
    const shown = (n: number) => (still ? Number(scene === n) : w.to === n ? (w.from === n ? 1 : smooth(0.4, 1.2, since)) : w.from === n ? 1 - smooth(0, 0.4, since) : 0)
    ctx.lineWidth = 2
    ctx.strokeStyle = colors.ink
    const upright = (x: number, alpha: number, dash: number[]) => {
      if (alpha <= 0) return
      ctx.globalAlpha = alpha
      ctx.setLineDash(dash)
      ctx.beginPath()
      ctx.moveTo(x * width, height * 0.14)
      ctx.lineTo(x * width, height * 0.86)
      ctx.stroke()
    }
    GATES.forEach((x, i) => upright(x, shown(0) * (i === 2 ? 0.35 : 1), i === 2 ? [3, 7] : []))
    upright(BUREAU, shown(1), [])
    ctx.setLineDash([])

    const dot = (x: number, y: number, color: string, alpha: number) => {
      if (alpha <= 0) return
      ctx.globalAlpha = alpha
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.arc(x * width, y * height, radius, 0, 7)
      ctx.fill()
    }
    // Marks where the eligible clients came from, so "All clients" stays whole.
    if (shown(2) > 0)
      for (let i = 0; i < CROWD; i++) {
        const o = origin(i, ratio)
        if (o.leaves) dot(o.x, o.y, colors.quiet, 0.35 * shown(2))
      }
    for (let i = 0; i < CROWD; i++) {
      const b = next(i, since, ratio)
      const u = still ? 1 : smooth(0, 1, (since - 0.45 * (i / CROWD)) / (WALK - 0.45))
      if (u >= 1 || w.from === w.to) {
        dot(b.x, b.y, colors[b.hue], b.alpha)
        continue
      }
      const a = last(i, time - w.before, ratio)
      const x = a.x + (b.x - a.x) * u
      const y = a.y + (b.y - a.y) * u
      dot(x, y, colors[a.hue], a.alpha * (1 - u))
      dot(x, y, colors[b.hue], b.alpha * u)
    }
    // The plan's circle goes over the crowd, or small screens would hide it.
    if (shown(2) > 0) {
      ctx.globalAlpha = shown(2)
      ctx.setLineDash([6, 6])
      ctx.strokeStyle = colors.ink
      ctx.beginPath()
      ctx.arc((CLIENTS.x + PLAN.x * ratio) * width, (CLIENTS.y + PLAN.y) * height, PLAN.r * height, 0, 7)
      ctx.stroke()
      ctx.setLineDash([])
    }
    ctx.globalAlpha = 1
  })

  return (
    <div className="stage" aria-hidden="true">
      <canvas ref={canvas} />
      {LABELS.map((set, i) => (
        <div key={i} className="stage-labels small" data-on={i === scene || undefined}>
          {set.map((l) => <span key={l.text + l.x} data-key={l.key} style={{ left: `${l.x}%`, top: `${l.y}%` }}>{l.text}</span>)}
        </div>
      ))}
    </div>
  )
}
