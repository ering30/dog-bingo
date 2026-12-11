import { Box, chakra, type HTMLChakraProps } from '@chakra-ui/react'
import type { ReactNode } from 'react'
import { iconButtonRecipe } from '../../theme/recipes/icon-button'

const StyledIconButton = chakra('button', iconButtonRecipe)

export interface IconAppButtonProps extends Omit<HTMLChakraProps<'button'>, 'children'> {
  icon: ReactNode
  /** Required: the button is icon-only on mobile. */
  'aria-label': string
  /** Visible text from md up. */
  label?: string
}

export function IconAppButton({ icon, label, type = 'button', ...props }: IconAppButtonProps) {
  return (
    <StyledIconButton type={type} {...props}>
      {icon}
      {label ? (
        <Box as="span" hideBelow="md" aria-hidden="true">
          {label}
        </Box>
      ) : null}
    </StyledIconButton>
  )
}
