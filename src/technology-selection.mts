// SPDX-License-Identifier: MIT
export interface TechnologyRule {
  id: string
  requires?: string
  anyChanged: string[]
}

const matches = (pattern: string, relative: string) => {
  const name = relative.split('/').at(-1) ?? ''
  if (pattern.endsWith('/**')) return relative.startsWith(pattern.slice(0, -2))
  if (/^\.[a-z]+$/u.test(pattern)) return name.endsWith(pattern)
  if (pattern.includes('*')) {
    const [start, end] = pattern.split('*')
    return name.startsWith(start!) && name.endsWith(end!) && name.length >= start!.length + end!.length
  }
  return name === pattern
}

export function selectTechnology(rules: TechnologyRule[], changed: string[], confirmed: string[]) {
  const known = new Set(confirmed)
  const selected: string[] = [], unresolved: string[] = []
  for (const rule of rules) {
    if (!rule.anyChanged.some(pattern => changed.some(path => matches(pattern, path)))) continue
    if (rule.requires && !known.has(rule.requires)) unresolved.push(rule.id)
    else selected.push(rule.id)
  }
  return { selected, unresolved }
}
