import { useSyncExternalStore } from 'react'

/**
 * One switch for all motion: <html data-motion="on|off">. index.html sets it before first
 * paint from the visitor's last choice, else prefers-reduced-motion; the pause button flips it.
 */
const listeners = new Set<() => void>()
export const motionOn = () => document.documentElement.dataset.motion !== 'off'

export function setMotion(on: boolean) {
  document.documentElement.dataset.motion = on ? 'on' : 'off'
  // Remembered across visits; index.html reads it before first paint.
  try { localStorage.setItem('motion', on ? 'on' : 'off') } catch { /* private mode */ }
  listeners.forEach((fn) => fn())
}

function subscribe(fn: () => void) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

/** The prerendered page assumes motion is on; the client corrects it after hydration. */
export const useMotion = () => useSyncExternalStore(subscribe, motionOn, () => true)
