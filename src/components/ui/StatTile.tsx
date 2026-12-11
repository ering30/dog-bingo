import { Box, useSlotRecipe } from '@chakra-ui/react'
import { statTileRecipe } from '../../theme/recipes/stat-tile'

interface StatTileProps {
  value: number
  label: string
}

export function StatTile({ value, label }: StatTileProps) {
  const styles = useSlotRecipe({ recipe: statTileRecipe })({})
  return (
    <Box css={styles.root}>
      <Box css={styles.value}>{value}</Box>
      <Box css={styles.label}>{label}</Box>
    </Box>
  )
}
