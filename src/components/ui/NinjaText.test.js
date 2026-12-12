import { describe, expect, it } from 'vitest'
import { toNinjaParts } from './NinjaText'

describe('toNinjaParts (police Ninja Naruto, ASCII seul)', () => {
  it('laisse tel quel un texte déjà affichable', () => {
    expect(toNinjaParts('Qui rejoint le clan ?')).toBeNull()
    expect(toNinjaParts('Lucas')).toBeNull()
  })

  it('sépare les lettres accentuées en lettre de base + accent', () => {
    expect(toNinjaParts('Léa')).toEqual(['L', { base: 'e', mark: 'acute' }, 'a'])
    expect(toNinjaParts('À')).toEqual([{ base: 'A', mark: 'grave' }])
    expect(toNinjaParts('Noël ça prêt')).toEqual([
      'No',
      { base: 'e', mark: 'uml' },
      'l ',
      { base: 'c', mark: 'cedil' },
      'a pr',
      { base: 'e', mark: 'circ' },
      't',
    ])
  })

  it('remplace la ponctuation absente de la police', () => {
    expect(toNinjaParts('C’est tiré…')).toEqual(["C'est tir", { base: 'e', mark: 'acute' }, '...'])
    expect(toNinjaParts('Œuvre — fin')).toEqual(['OEuvre - fin'])
  })
})
