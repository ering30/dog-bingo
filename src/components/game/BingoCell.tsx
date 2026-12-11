import { chakra } from '@chakra-ui/react'
import { bingoCellRecipe } from '../../theme/recipes/bingo-cell'
import { TerrierIcon } from '../icons/TerrierIcon'

const StyledCell = chakra('button', bingoCellRecipe)

export type CellState = 'idle' | 'marked' | 'winning' | 'free'

interface BingoCellProps {
  label: string
  marked: boolean
  winning: boolean
  free: boolean
  onToggle: () => void
}

export function BingoCell({ label, marked, winning, free, onToggle }: BingoCellProps) {
  const state: CellState = winning ? 'winning' : free ? 'free' : marked ? 'marked' : 'idle'
  return (
    <StyledCell
      type="button"
      state={state}
      aria-pressed={marked}
      aria-disabled={free || undefined}
      aria-label={free ? 'Free square' : undefined}
      onClick={free ? undefined : onToggle}
    >
      {free ? <TerrierIcon weight="bold" size="64%" /> : label}
    </StyledCell>
  )
}
