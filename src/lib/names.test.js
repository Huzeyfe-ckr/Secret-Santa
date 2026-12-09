import { describe, expect, it } from 'vitest'
import { validateName } from './names'

const list = [{ name: 'Lucas' }, { name: 'Emma' }]

describe('validateName', () => {
  it('refuse un champ vide ou rempli d’espaces', () => {
    expect(validateName('', list).ok).toBe(false)
    expect(validateName('    ', list).ok).toBe(false)
  })

  it('refuse les doublons sans tenir compte de la casse', () => {
    expect(validateName('lucas', list).ok).toBe(false)
    expect(validateName('  LUCAS ', list).ok).toBe(false)
    expect(validateName('eMmA', list).ok).toBe(false)
  })

  it('accepte un nouveau prénom et le met en forme', () => {
    expect(validateName('  chloé  ', list)).toEqual({ ok: true, name: 'Chloé' })
    expect(validateName('jean   paul', list)).toEqual({ ok: true, name: 'Jean paul' })
  })

  it('refuse un prénom trop long', () => {
    expect(validateName('a'.repeat(40), list).ok).toBe(false)
  })
})
