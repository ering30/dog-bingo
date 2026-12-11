import { defineGlobalStyles } from '@chakra-ui/react'

export const globalCss = defineGlobalStyles({
  '*, *::before, *::after': {
    boxSizing: 'border-box',
    _motionReduce: { transitionDuration: '0s !important', animationDuration: '0s !important' },
  },
  'html, body': { margin: 0 },
  body: {
    bg: 'bg',
    color: 'fg',
    fontFamily: 'body',
  },
  'button, a': { fontFamily: 'inherit' },
  ':focus-visible': { outline: '3px solid {colors.purple}', outlineOffset: '3px' },
  a: { color: 'inherit' },
})
