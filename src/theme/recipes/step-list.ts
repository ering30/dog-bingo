import { defineSlotRecipe } from '@chakra-ui/react'

export const stepListRecipe = defineSlotRecipe({
  className: 'step-list',
  slots: ['root', 'item', 'marker'],
  base: {
    root: { m: 0, p: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '3', textAlign: 'left' },
    item: { display: 'flex', gap: '3.5', alignItems: 'center', fontSize: { base: '18px', md: '20px', lg: '19px' } },
    marker: {
      flex: 'none',
      w: { base: '36px', md: '38px', lg: '36px' },
      h: { base: '36px', md: '38px', lg: '36px' },
      borderRadius: 'full',
      bg: 'ink',
      color: 'canvas',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: '700',
    },
  },
})
