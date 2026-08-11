import { describe, expect, it } from 'vitest'
import { createGameRegistry } from '../src/client/registry.ts'
import { registerBuiltinGames } from '../src/client/games/index.ts'
import { MINI_CATALOG } from '../src/client/games/mini/catalog.ts'

describe('mini-game catalog', () => {
  it('contains at least 100 games', () => {
    expect(MINI_CATALOG.length).toBeGreaterThanOrEqual(100)
  })

  it('every entry has a unique id', () => {
    const ids = MINI_CATALOG.map(g => g.id)
    const set = new Set(ids)
    expect(set.size).toBe(ids.length)
  })

  it('every entry has a non-empty name and Component', () => {
    for (const g of MINI_CATALOG) {
      expect(typeof g.name).toBe('string')
      expect(g.name.length).toBeGreaterThan(0)
      expect(typeof g.Component).toBe('function')
    }
  })

  it('ids only use lowercase letters, digits, and hyphens', () => {
    for (const g of MINI_CATALOG) {
      expect(g.id).toMatch(/^[a-z0-9-]+$/)
    }
  })
})

describe('registerBuiltinGames with mini catalog', () => {
  it('registers wordle + match3 + 100+ mini games (190+ total)', () => {
    const r = createGameRegistry()
    const dispose = registerBuiltinGames(r)
    try {
      const ids = r.list().map(g => g.id)
      expect(ids).toContain('wordle')
      expect(ids).toContain('match3')
      // 2 built-in (wordle + match3) plus the mini catalog.
      expect(r.list().length).toBe(MINI_CATALOG.length + 2)
    } finally {
      dispose()
    }
  })

  it('disposes all entries on teardown', () => {
    const r = createGameRegistry()
    const dispose = registerBuiltinGames(r)
    expect(r.list().length).toBeGreaterThan(100)
    dispose()
    expect(r.list().length).toBe(0)
  })

  it('does not collide with wordle / match3 ids', () => {
    const ids = MINI_CATALOG.map(g => g.id)
    expect(ids).not.toContain('wordle')
    expect(ids).not.toContain('match3')
  })
})
