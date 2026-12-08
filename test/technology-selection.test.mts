// SPDX-License-Identifier: MIT
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { selectTechnology, type TechnologyRule } from '../src/technology-selection.mts'

const rules = JSON.parse(readFileSync(new URL('../integrations/plugin/knowledge/technology-index.json', import.meta.url), 'utf8')) as TechnologyRule[]
const routes = JSON.parse(readFileSync(new URL('../integrations/plugin/role-knowledge.json', import.meta.url), 'utf8')) as Record<string, string[]>

test('Rust module does not load frontend guidance', () => {
  assert.deepEqual(selectTechnology(rules, ['src/lib.rs'], ['cargo', 'pnpm', 'nuxt']), { selected: ['rust', 'cargo'], unresolved: [] })
})
test('Nuxt UI selects framework but not pnpm when dependencies did not change', () => {
  assert.deepEqual(selectTechnology(rules, ['app/pages/index.vue'], ['pnpm', 'nuxt']), { selected: ['nuxt'], unresolved: [] })
})
test('two touched modules keep their guidance independent', () => {
  assert.deepEqual(selectTechnology(rules, ['src/lib.rs'], ['cargo']).selected, ['rust', 'cargo'])
  assert.deepEqual(selectTechnology(rules, ['nuxt.config.ts', 'pnpm-lock.yaml'], ['nuxt', 'pnpm']).selected, ['typescript', 'nuxt', 'pnpm'])
})
test('unconfirmed tools remain unresolved', () => {
  assert.deepEqual(selectTechnology(rules, ['server/api/example.ts', 'package.json'], []), { selected: ['typescript'], unresolved: ['nuxt', 'pnpm'] })
})
test('generic docs do not load any technology and the index resolves in both languages', () => {
  assert.deepEqual(selectTechnology(rules, ['docs/design.md'], ['cargo', 'nuxt', 'pnpm']).selected, [])
  assert.equal(new Set(rules.map(rule => rule.id)).size, rules.length)
  for (const rule of rules) {
    assert.ok(routes['coela-implementation-engineer']!.includes(rule.id))
    for (const lang of ['en', 'ja']) assert.ok(readFileSync(new URL(`../integrations/plugin/knowledge/${lang}/${rule.id}.md`, import.meta.url)).length)
  }
})
