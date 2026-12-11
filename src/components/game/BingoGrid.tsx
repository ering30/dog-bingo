import { Grid } from '@chakra-ui/react'
import { FREE_INDEX } from '../../game/lines'
import { BingoCell } from './BingoCell'

interface BingoGridProps {
  card: readonly string[]
  marked: readonly boolean[]
  winning: ReadonlySet<number>
  onToggle: (index: number) => void
}

export function BingoGrid({ card, marked, winning, onToggle }: BingoGridProps) {
  return (
    <Grid
      role="group"
      aria-label="Bingo card"
      templateColumns="repeat(5, minmax(0, 1fr))"
      gap={{ base: '6px', md: '10px' }}
      w="full"
    >
      {card.map((label, i) => (
        <BingoCell
          key={`${i}-${label}`}
          label={label}
          marked={marked[i] === true}
          winning={winning.has(i)}
          free={i === FREE_INDEX}
          onToggle={() => onToggle(i)}
        />
      ))}
    </Grid>
  )
}
