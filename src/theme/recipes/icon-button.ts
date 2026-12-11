import { defineRecipe } from '@chakra-ui/react'

/** Header buttons: icon-only squares on mobile, icon + label from md. */
export const iconButtonRecipe = defineRecipe({
  className: 'icon-app-button',
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '2',
    flex: 'none',
    minW: '44px',
    h: { base: '44px', md: '52px', lg: '48px' },
    p: { base: 0, md: '0 20px 0 14px' },
    borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: 'ink',
    borderRadius: 'icon',
    bg: 'transparent',
    color: 'ink',
    fontFamily: 'display',
    fontSize: '18px',
    fontWeight: '700',
    cursor: 'pointer',
    _hover: { bg: 'lavender.100' },
    '& svg': { flex: 'none' },
  },
})
