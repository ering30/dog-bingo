import { useEffect, useState } from 'react'
import { PROMPTS } from '../data/prompts'
import { buildCard, freshMarks } from './card'
import { FREE_INDEX } from './lines'
import { initialGame, loadGame, saveGame, type GameState } from './storage'

/** The game's only state. Restored from localStorage on load and saved after every change. */
export function usePersistentGame() {
  const [game, setGame] = useState<GameState>(() => initialGame(loadGame()))

  useEffect(() => {
    saveGame(game)
  }, [game])

  const newCard = () => setGame({ screen: 'play', card: buildCard(PROMPTS), marked: freshMarks() })

  return {
    game,
    newCard,
    toggle: (index: number) => {
      if (index === FREE_INDEX) return
      setGame((g) => ({ ...g, marked: g.marked.map((m, i) => (i === index ? !m : m)) }))
    },
    reset: () => setGame((g) => ({ ...g, marked: freshMarks() })),
    goHome: () => setGame((g) => ({ ...g, screen: 'home' })),
    claim: () => setGame((g) => ({ ...g, screen: 'win' })),
    keepPlaying: () => setGame((g) => ({ ...g, screen: 'play' })),
  }
}
