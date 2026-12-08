// SPDX-License-Identifier: MIT
import { ContentError } from './content.mts'
import { parseKnowledgeJson } from './knowledge.mts'

type Read = (path: string) => Buffer
type Emit = (path: string, bytes: Uint8Array) => void
const dir = 'integrations/plugin'
const valid = (id: string) => /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/u.test(id)

export function emitRoleSkills(prefix: string, get: Read, emit: Emit) {
  const routes = parseKnowledgeJson(get(`${dir}/role-knowledge.json`)) as Record<string, string[]>
  if (!routes || Array.isArray(routes) || typeof routes !== 'object' || Object.keys(routes).length > 12) {
    throw new ContentError('invalid_role_knowledge')
  }
  const legacy = 'coela-design-review'
  if (!Object.hasOwn(routes, legacy)) throw new ContentError('missing_legacy_skill')
  for (const [role, topics] of Object.entries(routes)) {
    if (!valid(role) || !role.startsWith('coela-') || !Array.isArray(topics) || topics.length > 32
      || new Set(topics).size !== topics.length || !topics.every(topic => typeof topic === 'string' && valid(topic))) {
      throw new ContentError('invalid_role_route')
    }
    const target = `${prefix}/skills/${role}`
    if (role !== legacy) emit(`${target}/SKILL.md`, get(`${dir}/skills/${role}/SKILL.md`))
    for (const topic of topics) {
      for (const lang of ['en', 'ja']) {
        const path = `${lang}/${topic}.md`
        emit(`${target}/references/${path}`, get(`${dir}/knowledge/${path}`))
      }
    }
    if (role === 'coela-implementation-engineer') {
      for (const path of ['technology-index.json', 'technology-selection.md']) {
        emit(`${target}/references/${path}`, get(`${dir}/knowledge/${path}`))
      }
    }
  }
}
