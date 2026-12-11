import { Box } from '@chakra-ui/react'
import { useEffect, useRef } from 'react'
import { completedLines, spottedCount } from './game/scoring'
import { usePersistentGame } from './game/usePersistentGame'
import { HomeScreen } from './screens/HomeScreen'
import { PlayScreen } from './screens/PlayScreen'
import { WinScreen } from './screens/WinScreen'

export function App() {
  const { game, newCard, toggle, reset, goHome, claim, keepPlaying } = usePersistentGame()
  const lines = completedLines(game.marked).length
  const headingRef = useRef<HTMLHeadingElement>(null)
  const previousScreen = useRef(game.screen)

  // Move focus to the new screen's heading when the screen changes (not on first load).
  useEffect(() => {
    if (previousScreen.current !== game.screen) {
      previousScreen.current = game.screen
      headingRef.current?.focus()
    }
  }, [game.screen])

  const announcement = game.screen === 'play' && lines > 0 ? `Bingo! ${lines} ${lines === 1 ? 'line' : 'lines'} complete` : ''

  return (
    <>
      {game.screen === 'home' && <HomeScreen onStart={newCard} headingRef={headingRef} />}
      {game.screen === 'play' && (
        <PlayScreen
          card={game.card}
          marked={game.marked}
          onToggle={toggle}
          onHome={goHome}
          onReset={reset}
          onClaim={claim}
          headingRef={headingRef}
        />
      )}
      {game.screen === 'win' && (
        <WinScreen
          spotted={spottedCount(game.marked)}
          lines={lines}
          onKeepPlaying={keepPlaying}
          onNewCard={newCard}
          headingRef={headingRef}
        />
      )}
      <Box role="status" aria-live="polite" srOnly>
        {announcement}
      </Box>
    </>
  )
}
