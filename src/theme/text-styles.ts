import { defineTextStyles } from '@chakra-ui/react'

export const textStyles = defineTextStyles({
  'display.xl': {
    value: { fontFamily: 'display', fontWeight: '700', lineHeight: '1', letterSpacing: '1px' },
  },
  'display.lg': {
    value: { fontFamily: 'display', fontWeight: '700', lineHeight: '1', letterSpacing: '-0.5px' },
  },
  title: { value: { fontFamily: 'display', fontWeight: '700', lineHeight: '1.1' } },
  body: { value: { fontFamily: 'body', lineHeight: '1.35' } },
  caption: { value: { fontFamily: 'body', fontSize: '14px', lineHeight: '1.4', color: 'fg.muted' } },
  eyebrow: {
    value: {
      fontSize: '14px',
      fontWeight: '600',
      letterSpacing: '1px',
      textTransform: 'uppercase',
      color: 'fg.muted',
    },
  },
})
