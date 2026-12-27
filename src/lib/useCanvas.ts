import { useEffect, useRef } from 'react'
import { useMotion } from './motion.ts'

type Draw = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => void

/** A colour token from index.css, for use on a canvas. */
export const token = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`).trim()

/**
 * A canvas that redraws every frame while it is on screen and motion is on. Otherwise it holds
 * one still frame, redrawn when the component renders or the canvas changes size.
 * Time is in seconds and stops with the motion, so nothing jumps on play.
 */
export function useCanvas(draw: Draw, start = 0) {
  const ref = useRef<HTMLCanvasElement>(null)
  const time = useRef(start)
  const paint = useRef(() => {})
  const latest = useRef(draw)
  const on = useMotion()

  useEffect(() => {
    latest.current = draw
    if (!on) paint.current()
  })

  useEffect(() => {
    const el = ref.current
    const ctx = el?.getContext('2d')
    if (!el || !ctx) return
    let frame = 0
    let before = 0
    let width = 0
    let height = 0
    paint.current = () => {
      ctx.clearRect(0, 0, width, height)
      latest.current(ctx, width, height, time.current)
    }
    const tick = (now: number) => {
      time.current += Math.min(0.05, before ? (now - before) / 1000 : 0)
      before = now
      paint.current()
      frame = requestAnimationFrame(tick)
    }
    const size = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 2)
      width = el.clientWidth
      height = el.clientHeight
      el.width = Math.round(width * ratio)
      el.height = Math.round(height * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      paint.current()
    })
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame)
      before = 0
      if (e?.isIntersecting && on) frame = requestAnimationFrame(tick)
    })
    size.observe(el)
    seen.observe(el)
    return () => {
      size.disconnect()
      seen.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [on])

  return ref
}
