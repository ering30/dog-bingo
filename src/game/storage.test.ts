import { beforeEach, describe, expect, it, vi } from 'vitest'
import { PROMPTS } from '../data/prompts'
import { buildCard, freshMarks } from './card'
import { STORAGE_KEY, initialGame, loadGame, saveGame, type GameState, type SavedGame } from './storage'

const card = buildCard(PROMPTS, () => 0.3)
const game: GameState = { screen: 'play', card, marked: freshMarks() }
const saved = (over: Partial<SavedGame> = {}): SavedGame => ({ version: 1, ...game, ...over })

beforeEach(() => localStorage.clear())

describe('saveGame / loadGame', () => {
  it('round-trips a game', () => {
    saveGame(game)
    expect(loadGame()).toEqual(saved())
  })

  it('returns null when nothing is saved', () => {
    expect(loadGame()).toBeNull()
  })

  it('returns null for corrupt JSON', () => {
    localStorage.setItem(STORAGE_KEY, '{not json')
    expect(loadGame()).toBeNull()
  })

  it.each([
    ['wrong version', { ...saved(), version: 2 }],
    ['unknown screen', { ...saved(), screen: 'menu' }],
    ['short card', { ...saved(), card: card.slice(1) }],
    ['blank label', { ...saved(), card: card.map((c, i) => (i === 3 ? ' ' : c)) }],
    ['short marks', { ...saved(), marked: freshMarks().slice(1) }],
    ['non-boolean marks', { ...saved(), marked: freshMarks().map(Number) }],
    ['free square unmarked', { ...saved(), marked: freshMarks().map(() => false) }],
    ['not an object', 42],
  ])('returns null for %s', (_name, value) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
    expect(loadGame()).toBeNull()
  })

  it('does not crash when storage throws', () => {
    const broken = {
      getItem: vi.fn(() => {
        throw new Error('denied')
      }),
      setItem: vi.fn(() => {
        throw new Error('full')
      }),
      removeItem: vi.fn(),
    } as unknown as Storage
    expect(loadGame(broken)).toBeNull()
    expect(() => saveGame(game, broken)).not.toThrow()
  })

  it('clears the save when there is no card', () => {
    saveGame(game)
    saveGame({ screen: 'home', card: [], marked: [] })
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull()
  })
})

describe('initialGame', () => {
  it('starts on Home with no save', () => {
    expect(initialGame(null)).toEqual({ screen: 'home', card: [], marked: [] })
  })

  it.each([
    ['play', 'play'],
    ['win', 'win'],
    ['home', 'play'],
  ] as const)('a save on %s opens %s', (from, to) => {
    const g = initialGame(saved({ screen: from }))
    expect(g.screen).toBe(to)
    expect(g.card).toEqual(card)
  })
})
