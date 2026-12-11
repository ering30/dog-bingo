import { Box, Flex } from '@chakra-ui/react'
import type { Ref } from 'react'
import { BingoGrid } from '../components/game/BingoGrid'
import { ClaimArea } from '../components/game/ClaimArea'
import { PlayHeader } from '../components/game/PlayHeader'
import { ProgressSummary } from '../components/game/ProgressSummary'
import { SpottedList } from '../components/game/SpottedList'
import { Panel } from '../components/ui/Panel'
import { CELL_COUNT } from '../game/lines'
import { completedLines, spottedCount, spottedLabels, winningCells } from '../game/scoring'

interface PlayScreenProps {
  card: readonly string[]
  marked: readonly boolean[]
  onToggle: (index: number) => void
  onHome: () => void
  onReset: () => void
  onClaim: () => void
  headingRef?: Ref<HTMLHeadingElement>
}

export function PlayScreen({ card, marked, onToggle, onHome, onReset, onClaim, headingRef }: PlayScreenProps) {
  const lines = completedLines(marked).length
  const spotted = spottedCount(marked)

  return (
    <Flex
      direction="column"
      align="center"
      minH="100dvh"
      pt="env(safe-area-inset-top)"
      pb="env(safe-area-inset-bottom)"
    >
      <Box
        w="full"
        maxW={{ md: '760px', lg: 'none' }}
        px={{ base: '4', md: '10', lg: '12' }}
        pt={{ base: '6', md: '8', lg: '7' }}
        pb={{ base: '4', md: '6', lg: '7' }}
      >
        <PlayHeader onHome={onHome} onReset={onReset} headingRef={headingRef} />
      </Box>

      <Flex
        as="main"
        w="full"
        maxW={{ md: '760px', lg: '1240px' }}
        px={{ base: '4', md: '10', lg: '12' }}
        pt={{ lg: '2' }}
        pb={{ base: '6', md: '12', lg: '14' }}
        direction={{ base: 'column', lg: 'row' }}
        wrap={{ lg: 'wrap' }}
        align={{ lg: 'flex-start' }}
        justify={{ lg: 'center' }}
        gap={{ base: '4', md: '7', lg: '10' }}
      >
        <Box flex={{ lg: '1 1 480px' }} minW={0} maxW={{ lg: '680px' }}>
          <BingoGrid card={card} marked={marked} winning={winningCells(marked)} onToggle={onToggle} />
        </Box>

        <Flex direction="column" gap={{ base: '4', md: '7', lg: '5' }} flex={{ lg: '1 1 300px' }} minW={0} maxW={{ lg: '380px' }}>
          <Panel variant="surface" display="flex" flexWrap="wrap" alignItems="center" gap={{ base: '4', md: '5', lg: '3.5' }}>
            <ProgressSummary spotted={spotted} total={CELL_COUNT - 1} lines={lines} />
            <ClaimArea hasBingo={lines > 0} onClaim={onClaim} />
          </Panel>

          {/* Mobile stays focused on the grid; chips from tablet up. */}
          <Box hideBelow="md">
            <SpottedList labels={spottedLabels(card, marked)} />
          </Box>
        </Flex>
      </Flex>
    </Flex>
  )
}
