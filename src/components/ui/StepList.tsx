import { Box, useSlotRecipe } from '@chakra-ui/react'
import type { ReactNode } from 'react'
import { stepListRecipe } from '../../theme/recipes/step-list'

export function StepList({ steps }: { steps: ReactNode[] }) {
  const styles = useSlotRecipe({ recipe: stepListRecipe })({})
  return (
    <Box as="ol" css={styles.root}>
      {steps.map((step, i) => (
        <Box as="li" key={i} css={styles.item}>
          <Box as="span" css={styles.marker} aria-hidden="true">
            {i + 1}
          </Box>
          <span>{step}</span>
        </Box>
      ))}
    </Box>
  )
}
