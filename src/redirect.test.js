import assert from 'node:assert/strict'
import test from 'node:test'
import { oldRoute } from './site/redirect.js'

test('old hash links land on the new pages', () => {
  const to = (hash) => oldRoute(hash, '/s/')
  assert.equal(to('#/p/veltrix'), '/s/work/veltrix/')
  assert.equal(to('#/p/maintenance-copilot'), '/s/#more')
  assert.equal(to('#/work'), '/s/#work')
  assert.equal(to('#/about'), '/s/about/')
  assert.equal(to('#/resume'), '/s/resume-en.pdf')
  assert.equal(to('#/nothing'), '/s/')
  assert.equal(to('#/p/../x'), '/s/')
  assert.equal(to('#work'), null)
})
