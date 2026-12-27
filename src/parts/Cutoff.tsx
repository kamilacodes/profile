import { useState } from 'react'
import { START, across, approved, area, defaults, repay, worded } from '../lib/cutoff.ts'
import { Arrivals } from './Arrivals.tsx'

const REPAY = area(repay)
const DEFAULT = area(defaults)
const MIN = 420
const MAX = 780

/** The hero's working model: drag the cutoff and see who gets approved on either side of it. */
export function Cutoff() {
  const [cut, setCut] = useState(START)
  const x = across(cut)
  const good = worded(approved(repay, cut))
  const bad = worded(approved(defaults, cut))
  return (
    <div className="cutoff">
      <div className="plot">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="plot-curves" aria-hidden="true">
          <clipPath id="approved"><rect x={x} width={100 - x} height="100" /></clipPath>
          <path d={REPAY} className="fill-declined" />
          <path d={REPAY} className="fill-repay" clipPath="url(#approved)" />
          <path d={DEFAULT} className="fill-default-declined" />
          <path d={DEFAULT} className="fill-default" clipPath="url(#approved)" />
        </svg>
        <Arrivals cut={cut} />
        <input
          type="range"
          className="plot-input"
          style={{ left: `calc(${across(MIN)}% - 24px)`, width: `calc(${across(MAX) - across(MIN)}% + 48px)` }}
          min={MIN}
          max={MAX}
          value={cut}
          aria-label="Score cutoff"
          aria-valuetext={`${cut}: approves ${good} of borrowers who repay and ${bad} of those who default`}
          onChange={(e) => setCut(Number(e.target.value))}
        />
        <span className="plot-line" style={{ transform: `translateX(${x}%)` }} aria-hidden="true">
          <span className="plot-side plot-side-left small">Declined</span>
          <span className="plot-handle">
            <svg viewBox="0 0 8 12"><path d="M6 1 1 6l5 5" /></svg>
            {cut}
            <svg viewBox="0 0 8 12"><path d="m2 1 5 5-5 5" /></svg>
          </span>
          <span className="plot-side small">Approved</span>
        </span>
      </div>
      <div className="page cutoff-read">
        <p className="title">
          A cutoff at <b>{cut}</b> approves <b className="text-repay">{good}</b> of borrowers who repay and <b className="text-default">{bad}</b> of those who default.
        </p>
        <p className="soft">Drag the line to try another. The borrowers are made up.</p>
      </div>
    </div>
  )
}
