import { defineRecipe } from '@chakra-ui/react'

export const panelRecipe = defineRecipe({
  className: 'panel',
  variants: {
    variant: {
      // White stats panel on Play (tablet/desktop)
      surface: {
        p: { base: 0, md: '6' },
        borderRadius: { base: 0, md: 'panel' },
        bg: { base: 'transparent', md: 'surface' },
        borderWidth: { base: 0, md: '2px' },
        borderStyle: 'solid',
        borderColor: 'lavender.200',
      },
      // Lavender hero panel holding the terrier on Home
      hero: {
        bg: 'lavender.100',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        aspectRatio: '1 / 1',
        flex: 'none',
        borderRadius: { base: 'hero', md: 'heroLg' },
      },
      // Dashed hint box shown until a line is complete
      hint: {
        minH: { base: '60px', md: '64px', lg: '60px' },
        borderRadius: 'button',
        borderWidth: '2px',
        borderStyle: 'dashed',
        borderColor: 'lavender.300',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        px: '3',
        fontSize: '16px',
        color: 'fg.muted',
      },
    },
  },
  defaultVariants: { variant: 'surface' },
})
