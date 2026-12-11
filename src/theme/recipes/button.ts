import { defineRecipe } from '@chakra-ui/react'

export const buttonRecipe = defineRecipe({
  className: 'app-button',
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '2',
    fontFamily: 'display',
    fontWeight: '700',
    border: 0,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    userSelect: 'none',
    transition: 'transform 0.1s ease, filter 0.15s ease',
    _hover: { filter: 'brightness(1.08)' },
    _active: { transform: 'scale(0.98)' },
  },
  variants: {
    variant: {
      primary: { bg: 'purple', color: 'white' },
      bingo: { bg: 'ink', color: 'canvas', letterSpacing: '1px' },
      outline: { bg: 'transparent', color: 'ink', borderWidth: '2px', borderStyle: 'solid', borderColor: 'ink' },
      inverse: { bg: 'transparent', color: 'canvas', borderWidth: '2px', borderStyle: 'solid', borderColor: 'canvas' },
      pink: { bg: 'pink', color: 'ink' },
    },
    size: {
      // Home "Start a new card"
      hero: {
        h: { base: '56px', md: '68px', lg: '64px' },
        w: { base: 'full', md: 'auto' },
        px: { base: '6', md: '12', lg: '10' },
        borderRadius: { base: 'button', md: 'xlarge', lg: 'large' },
        fontSize: { base: '20px', md: '26px', lg: '24px' },
      },
      // "BINGO! Claim it"
      claim: {
        h: { base: '60px', md: '64px', lg: '60px' },
        w: 'full',
        px: '4',
        borderRadius: 'button',
        fontSize: '22px',
      },
      // Win screen actions
      win: {
        h: { base: '56px', md: '64px', lg: '60px' },
        w: { base: 'full', md: 'auto' },
        px: { base: '6', md: '10', lg: '9' },
        borderRadius: { base: 'button', md: 'large' },
        fontSize: { base: '20px', md: '22px' },
      },
    },
  },
  defaultVariants: { variant: 'primary', size: 'hero' },
})
