import { describe, expect, it } from 'vitest'
import { drawAssignments, isValidDraw, shuffle } from './draw'

const ids = (n) => Array.from({ length: n }, (_, i) => `p${i}`)

describe('shuffle', () => {
  it('conserve tous les éléments sans muter l’original', () => {
    const input = ids(10)
    const output = shuffle(input)
    expect(output).toHaveLength(10)
    expect([...output].sort()).toEqual([...input].sort())
    expect(input).toEqual(ids(10))
  })
})

describe('drawAssignments', () => {
  it('refuse moins de 3 participants', () => {
    expect(() => drawAssignments(ids(2))).toThrow()
  })

  it('refuse les identifiants en double', () => {
    expect(() => drawAssignments(['a', 'b', 'a'])).toThrow()
  })

  it('ne produit jamais d’auto-attribution (1000 tirages, 3 à 30 joueurs)', () => {
    for (let run = 0; run < 1000; run++) {
      const list = ids(3 + (run % 28))
      const result = drawAssignments(list)
      expect(isValidDraw(list, result)).toBe(true)
      for (const giver of list) expect(result[giver]).not.toBe(giver)
    }
  })

  it('forme une boucle unique qui passe par tout le monde', () => {
    const list = ids(8)
    const result = drawAssignments(list)
    const seen = new Set()
    let current = list[0]
    while (!seen.has(current)) {
      seen.add(current)
      current = result[current]
    }
    expect(seen.size).toBe(list.length)
  })
})

describe('isValidDraw', () => {
  it('détecte une auto-attribution', () => {
    expect(isValidDraw(['a', 'b', 'c'], { a: 'a', b: 'c', c: 'b' })).toBe(false)
  })
  it('détecte un destinataire en double', () => {
    expect(isValidDraw(['a', 'b', 'c'], { a: 'b', b: 'a', c: 'a' })).toBe(false)
  })
  it('détecte un participant manquant', () => {
    expect(isValidDraw(['a', 'b', 'c'], { a: 'b', b: 'a' })).toBe(false)
  })
})
