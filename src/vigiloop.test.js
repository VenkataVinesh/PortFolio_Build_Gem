import assert from 'node:assert/strict'
import test from 'node:test'
import { projects, projectDetails } from './data.js'

test('VigiLoop is featured once with the README phishing verdicts and evaluation caveats', () => {
  const featured = projects.slice(0, 3)
  assert.deepEqual(featured.map(p => p.id), ['triagemate', 'precitec', 'vigiloop'])
  assert.equal(projects.filter(p => p.id === 'vigiloop').length, 1)
  assert.deepEqual(featured[2].phishing, [
    ['Rules only', 12, 35, 3],
    ['Rules + Apertus 1.5 70B', 38, 11, 1],
    ['Rules + Gemma 4 31B', 35, 13, 2],
    ['Rules + Mistral Small 4', 35, 14, 1],
  ])
  const evaluation = projectDetails.vigiloop.evaluation.join(' ')
  assert.match(evaluation, /sealed synthetic messages/i)
  assert.match(evaluation, /False alarms on real legitimate email have not been measured/)
})
