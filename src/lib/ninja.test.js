import { describe, expect, it } from 'vitest'
import { RANKS, badgeFor, initialOf, rankFor } from './ninja'

describe('identité ninja', () => {
  it('donne toujours le même badge et le même rang à un identifiant', () => {
    expect(badgeFor('abc-123')).toBe(badgeFor('abc-123'))
    expect(rankFor('abc-123')).toBe(rankFor('abc-123'))
  })

  it('distribue tous les rangs', () => {
    const ranks = new Set(Array.from({ length: 200 }, (_, i) => rankFor(`ninja-${i}`)))
    expect([...ranks].sort()).toEqual([...RANKS].sort())
  })

  it('prend l’initiale en majuscule', () => {
    expect(initialOf('  émile')).toBe('É')
    expect(initialOf('   ')).toBe('?')
  })
})
