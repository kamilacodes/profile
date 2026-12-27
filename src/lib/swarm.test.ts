import assert from 'node:assert/strict'
import { test } from 'node:test'
import { uzum } from './content.ts'
import { CROWD, scenes } from './swarm.ts'

test('every Uzum analysis has a scene', () => assert.equal(scenes.length, uzum.results.length))

test('visible applicants stay on the stage in every scene', () => {
  for (const scene of scenes)
    for (let i = 0; i < CROWD; i++)
      for (let t = 0; t < 12; t += 0.4) {
        const d = scene(i, t, 0.7)
        assert.ok(d.alpha <= 0 || (d.x >= 0 && d.x <= 1 && d.y >= 0 && d.y <= 1), `${scene.name} ${i} ${t}`)
      }
})
