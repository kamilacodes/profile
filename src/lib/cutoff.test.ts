import assert from 'node:assert/strict'
import { test } from 'node:test'
import { SCORES, START, across, approved, defaults, repay } from './cutoff.ts'

test('a stricter cutoff approves fewer of both groups', () => {
  for (let s = 350; s < 800; s += 50) {
    assert.ok(approved(repay, s + 50) <= approved(repay, s))
    assert.ok(approved(defaults, s + 50) <= approved(defaults, s))
  }
})

test('the starting cutoff separates the groups', () => {
  assert.ok(approved(repay, START) > 80)
  assert.ok(approved(defaults, START) < 20)
})

test('scores span the chart', () => {
  assert.equal(across(SCORES.from), 0)
  assert.equal(across(SCORES.to), 100)
})
