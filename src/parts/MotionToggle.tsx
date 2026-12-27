import { setMotion, useMotion } from '../lib/motion.ts'

/** Stops and starts everything that moves; the choice is remembered. */
export function MotionToggle() {
  const on = useMotion()
  const label = on ? 'Pause motion' : 'Play motion'
  return (
    <button type="button" className="motion-toggle" aria-label={label} title={label} onClick={() => setMotion(!on)}>
      <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        {on ? <path d="M4 3h2.6v10H4zM9.4 3H12v10H9.4z" /> : <path d="M4.5 2.6 13 8l-8.500 5.400z" />}
      </svg>
      <span className="motion-word" aria-hidden="true">{label}</span>
    </button>
  )
}
