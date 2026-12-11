import { defineSlotRecipe } from '@chakra-ui/react'

export const progressRecipe = defineSlotRecipe({
  className: 'progress',
  slots: ['track', 'range'],
  base: {
    track: { h: '12px', borderRadius: 'full', overflow: 'hidden' },
    range: { h: 'full', borderRadius: 'full', bg: 'purple', transition: 'width 0.25s ease' },
  },
  variants: {
    tone: {
      // Mobile sits on the page background; in the white panel the track is lighter.
      page: { track: { bg: { base: 'lavender.200', md: 'lavender.100' } } },
    },
  },
  defaultVariants: { tone: 'page' },
})
