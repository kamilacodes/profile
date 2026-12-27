import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as content from './content.ts'

const text = JSON.stringify(content)

test('the Uzum analyses are told without figures', () => {
  assert.doesNotMatch(JSON.stringify(content.uzum.results), /\d/)
})

test('the page names no co-author and shows no headline figures', () => {
  assert.ok(!text.includes('Jay'), 'co-author named')
  assert.ok(!text.includes('210,000'), 'row count shown')
})

test('experience runs newest first and each entry has its own id', () => {
  const ids = content.roles.map((s) => s.id)
  assert.equal(new Set(ids).size, ids.length)
  assert.equal(content.roles[0]?.company, content.person.employer)
})

test('thesis figures stay as published', () => {
  assert.ok(content.thesis.solar.coverage > content.thesis.solar.target)
  assert.ok(content.thesis.load.after < content.thesis.load.target)
})

test('role dates run in order on the timeline', () => {
  for (const r of content.roles) assert.ok(r.from < (r.to ?? 2027), r.id)
  const starts = content.roles.map((r) => r.from)
  assert.deepEqual(starts, [...starts].sort((a, b) => b - a))
})
