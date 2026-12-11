import { CELL_COUNT, FREE_INDEX } from './lines'

export type Screen = 'home' | 'play' | 'win'

export interface GameState {
  screen: Screen
  card: string[]
  marked: boolean[]
}

export interface SavedGame extends GameState {
  version: 1
}

export const STORAGE_KEY = 'dog-bingo:v1'
const SCREENS: readonly Screen[] = ['home', 'play', 'win']

function isSavedGame(value: unknown): value is SavedGame {
  if (typeof value !== 'object' || value === null) return false
  const v = value as Record<string, unknown>
  if (v.version !== 1) return false
  if (!SCREENS.includes(v.screen as Screen)) return false
  const { card, marked } = v
  if (!Array.isArray(card) || card.length !== CELL_COUNT) return false
  if (!card.every((c) => typeof c === 'string' && c.trim().length > 0)) return false
  if (!Array.isArray(marked) || marked.length !== CELL_COUNT) return false
  if (!marked.every((m) => typeof m === 'boolean')) return false
  return marked[FREE_INDEX] === true
}

export function loadGame(storage: Storage | undefined = globalThis.localStorage): SavedGame | null {
  try {
    const raw = storage?.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    return isSavedGame(parsed) ? parsed : null
  } catch {
    return null
  }
}

export function saveGame(game: GameState, storage: Storage | undefined = globalThis.localStorage): void {
  try {
    if (game.card.length === 0) {
      storage?.removeItem(STORAGE_KEY)
      return
    }
    const saved: SavedGame = { version: 1, ...game }
    storage?.setItem(STORAGE_KEY, JSON.stringify(saved))
  } catch {
    // Private browsing, full or disabled storage: carry on without saving.
  }
}

/** No save → Home with no card. A save → its screen, with an in-progress Home mapped to Play. */
export function initialGame(saved: SavedGame | null): GameState {
  if (!saved) return { screen: 'home', card: [], marked: [] }
  return {
    screen: saved.screen === 'home' ? 'play' : saved.screen,
    card: saved.card,
    marked: saved.marked,
  }
}
