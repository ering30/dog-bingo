import { defineRecipe } from '@chakra-ui/react'

export const chipRecipe = defineRecipe({
  className: 'chip',
  base: {
    display: 'inline-block',
    px: '3.5',
    py: '1.5',
    borderRadius: 'full',
    bg: 'lavender.100',
    fontSize: '16px',
    fontWeight: '500',
    lineHeight: '1.3',
  },
})
