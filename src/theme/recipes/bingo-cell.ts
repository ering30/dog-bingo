import { defineRecipe } from '@chakra-ui/react'

export const bingoCellRecipe = defineRecipe({
  className: 'bingo-cell',
  base: {
    aspectRatio: '1 / 1',
    minW: 0,
    p: { base: '4px', md: '6px' },
    borderWidth: '2px',
    borderStyle: 'solid',
    borderRadius: { base: 'cell', md: 'button' },
    fontFamily: 'body',
    fontSize: { base: '11px', md: '17px', lg: '16px' },
    lineHeight: '1.15',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    overflowWrap: 'anywhere',
    hyphens: 'auto',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease',
    // Very narrow phones (< 375px): drop a size so the longest prompts still fit.
    '@media (max-width: 374px)': { fontSize: '10px', p: '3px' },
  },
  variants: {
    state: {
      idle: { bg: 'surface', color: 'ink', borderColor: 'lavender.200', _hover: { borderColor: 'lavender.300' } },
      marked: { bg: 'ink', color: 'canvas', borderColor: 'ink' },
      winning: { bg: 'purple', color: 'white', borderColor: 'purple' },
      free: { bg: 'pink', color: 'ink', borderColor: 'pink', cursor: 'default' },
    },
  },
  defaultVariants: { state: 'idle' },
})
