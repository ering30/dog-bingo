import { defineSlotRecipe } from '@chakra-ui/react'

export const statTileRecipe = defineSlotRecipe({
  className: 'stat-tile',
  slots: ['root', 'value', 'label'],
  base: {
    root: {
      flex: { base: '1', md: 'none' },
      minW: { md: '180px' },
      borderRadius: { base: 'button', md: 'xlarge' },
      bg: 'night.700',
      p: { base: '4', md: '20px 28px' },
      textAlign: 'center',
    },
    value: { fontSize: { base: '36px', md: '48px' }, fontWeight: '700', lineHeight: '1' },
    label: { fontSize: { base: '14px', md: '16px' }, color: 'lavender.200' },
  },
})
