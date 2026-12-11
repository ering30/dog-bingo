import { Box, useSlotRecipe } from '@chakra-ui/react'
import { progressRecipe } from '../../theme/recipes/progress'

interface ProgressBarProps {
  value: number
  max: number
  label: string
}

export function ProgressBar({ value, max, label }: ProgressBarProps) {
  const styles = useSlotRecipe({ recipe: progressRecipe })({})
  const pct = max > 0 ? Math.round((value / max) * 100) : 0
  return (
    <Box
      css={styles.track}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
    >
      <Box css={styles.range} style={{ width: `${pct}%` }} />
    </Box>
  )
}
