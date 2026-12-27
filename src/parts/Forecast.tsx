import { BAND, forecast, isMiss, outcome } from '../lib/forecast.ts'
import { token, useCanvas } from '../lib/useCanvas.ts'

const GAP = 13

/** A forecast rolling past: the band is the predicted range, the line is what happened. */
export function Forecast() {
  const canvas = useCanvas((ctx, width, height, time) => {
    const shift = time * 2.4
    const first = Math.floor(shift)
    const count = Math.ceil(width / GAP) + 3
    const x = (k: number) => (k - shift) * GAP
    const y = (v: number) => height * (0.5 - 0.42 * v)
    const colors = { band: token('cobalt'), line: token('ground'), miss: token('coral') }

    ctx.globalAlpha = 0.5
    ctx.fillStyle = colors.band
    ctx.beginPath()
    for (let i = -1; i < count; i++) ctx.lineTo(x(first + i), y(forecast(first + i) + BAND))
    for (let i = count - 1; i >= -1; i--) ctx.lineTo(x(first + i), y(forecast(first + i) - BAND))
    ctx.fill()
    ctx.globalAlpha = 1

    ctx.strokeStyle = colors.line
    ctx.lineWidth = 1.75
    ctx.lineJoin = 'round'
    ctx.beginPath()
    for (let i = -1; i < count; i++) ctx.lineTo(x(first + i), y(outcome(first + i)))
    ctx.stroke()

    ctx.fillStyle = colors.miss
    for (let i = -1; i < count; i++) {
      if (!isMiss(first + i)) continue
      ctx.beginPath()
      ctx.arc(x(first + i), y(outcome(first + i)), 5.5, 0, 7)
      ctx.fill()
    }
  }, 60)
  return (
    <figure className="forecast">
      <canvas ref={canvas} aria-hidden="true" />
      <figcaption className="page small soft">Illustration: the band is the forecast range, the line is what happened. Coral marks a miss.</figcaption>
    </figure>
  )
}
