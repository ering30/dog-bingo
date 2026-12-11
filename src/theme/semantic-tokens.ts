import { defineSemanticTokens } from '@chakra-ui/react'

export const semanticTokens = defineSemanticTokens({
  colors: {
    bg: { value: '{colors.canvas}' },
    fg: { value: '{colors.ink}' },
    'fg.muted': { value: '{colors.inkMuted}' },
    border: { value: '{colors.lavender.200}' },
    accent: { value: '{colors.purple}' },
  },
})
