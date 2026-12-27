import assert from 'node:assert/strict'
import { test } from 'node:test'
import { isMiss, outcome } from './forecast.ts'

test('the illustrated 90% band misses about one outcome in ten', () => {
  let misses = 0
  for (let k = 0; k < 4000; k++) if (isMiss(k)) misses++
  assert.ok(misses / 4000 > 0.07 && misses / 4000 < 0.13, String(misses / 4000))
})

test('the series stays in the picture', () => {
  for (let k = 0; k < 4000; k++) assert.ok(Math.abs(outcome(k)) < 1.12)
})
