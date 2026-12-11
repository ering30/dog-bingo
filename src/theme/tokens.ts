import { defineTokens } from '@chakra-ui/react'

const spacingScale = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 12, 14, 16, 18, 20, 24]

export const tokens = defineTokens({
  colors: {
    ink: { value: '#2A2150' },
    inkMuted: { value: '#4F4672' },
    canvas: { value: '#F1ECFB' },
    surface: { value: '#FFFFFF' },
    white: { value: '#FFFFFF' },
    transparent: { value: 'transparent' },
    lavender: {
      100: { value: '#E4DCF5' },
      200: { value: '#D6CCEE' },
      300: { value: '#B9AEDB' },
    },
    purple: { value: '#6D3FC7' },
    pink: { value: '#F5B5C8' },
    night: { 700: { value: '#3D3170' } },
  },
  fonts: {
    display: { value: "'Shantell Sans', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" },
    // System font: no download. San Francisco on Apple, Segoe UI on Windows, Roboto on Android.
    body: { value: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif" },
  },
  radii: {
    cell: { value: '12px' },
    icon: { value: '14px' },
    button: { value: '16px' },
    large: { value: '18px' },
    xlarge: { value: '20px' },
    panel: { value: '24px' },
    hero: { value: '36px' },
    heroLg: { value: '40px' },
    full: { value: '9999px' },
  },
  spacing: Object.fromEntries(spacingScale.map((n) => [String(n), { value: `${n * 0.25}rem` }])),
  sizes: {
    full: { value: '100%' },
  },
})
