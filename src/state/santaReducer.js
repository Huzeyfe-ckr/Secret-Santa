/**
 * État global de l'application, géré avec useReducer.
 *
 * state = {
 *   screen: 'landing' | 'participants' | 'draw',
 *   participants: [{ id, name }],
 *   assignments: null | { [idOffrant]: idDestinataire },
 *   revealed: string[],  // ids des participants ayant lu leur parchemin
 *   drawId: string|null  // identifiant du tirage (change à chaque nouveau tirage)
 * }
 */
import { isValidDraw } from '../lib/draw'

export const SCREENS = /** @type {const} */ (['landing', 'participants', 'draw'])

export const initialState = {
  screen: 'landing',
  participants: [],
  assignments: null,
  revealed: [],
  drawId: null,
}

export const actions = {
  goTo: (screen) => ({ type: 'GO_TO', screen }),
  addParticipant: (name) => ({ type: 'ADD_PARTICIPANT', name, id: createId() }),
  removeParticipant: (id) => ({ type: 'REMOVE_PARTICIPANT', id }),
  clearParticipants: () => ({ type: 'CLEAR_PARTICIPANTS' }),
  // Le tirage (aléatoire) est calculé en dehors du reducer pour qu'il reste pur.
  setDraw: (assignments) => ({ type: 'SET_DRAW', assignments, drawId: createId() }),
  markRevealed: (id) => ({ type: 'MARK_REVEALED', id }),
  cancelDraw: () => ({ type: 'CANCEL_DRAW' }),
  resetAll: () => ({ type: 'RESET_ALL' }),
}

export function santaReducer(state, action) {
  switch (action.type) {
    case 'GO_TO':
      return SCREENS.includes(action.screen) ? { ...state, screen: action.screen } : state

    case 'ADD_PARTICIPANT':
      // Modifier la liste invalide un éventuel tirage existant.
      return {
        ...state,
        participants: [...state.participants, { id: action.id, name: action.name }],
        assignments: null,
        revealed: [],
        drawId: null,
      }

    case 'REMOVE_PARTICIPANT':
      return {
        ...state,
        participants: state.participants.filter((p) => p.id !== action.id),
        assignments: null,
        revealed: [],
        drawId: null,
      }

    case 'CLEAR_PARTICIPANTS':
      return { ...state, participants: [], assignments: null, revealed: [], drawId: null }

    case 'SET_DRAW':
      return { ...state, assignments: action.assignments, drawId: action.drawId, revealed: [], screen: 'draw' }

    case 'MARK_REVEALED':
      return state.revealed.includes(action.id)
        ? state
        : { ...state, revealed: [...state.revealed, action.id] }

    case 'CANCEL_DRAW':
      return { ...state, assignments: null, revealed: [], drawId: null, screen: 'participants' }

    case 'RESET_ALL':
      return { ...initialState, screen: 'participants' }

    default:
      return state
  }
}

/**
 * Nettoie un état relu depuis le localStorage : on ne fait jamais
 * confiance à des données persistées (version ancienne, édition manuelle…).
 */
export function hydrateState(saved) {
  if (!saved || typeof saved !== 'object') return initialState

  const participants = Array.isArray(saved.participants)
    ? saved.participants.filter(
        (p) => p && typeof p.id === 'string' && typeof p.name === 'string' && p.name.trim(),
      )
    : []
  const ids = participants.map((p) => p.id)
  const assignments = isValidDraw(ids, saved.assignments) ? saved.assignments : null
  const revealed = assignments && Array.isArray(saved.revealed)
    ? saved.revealed.filter((id) => ids.includes(id))
    : []

  let screen = SCREENS.includes(saved.screen) ? saved.screen : 'landing'
  if (screen === 'draw' && !assignments) screen = 'participants'

  const drawId = assignments ? String(saved.drawId ?? 'restored') : null

  return { screen, participants, assignments, revealed, drawId }
}

function createId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`
}
