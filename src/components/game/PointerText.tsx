import { Box } from '@chakra-ui/react'

const finePointer = '@media (hover: hover) and (pointer: fine)'

/** Shows "Tap …" on touch screens and "Click …" with a mouse, by input type rather than width. */
export function PointerText({ tap, click }: { tap: string; click: string }) {
  return (
    <>
      <Box as="span" css={{ [finePointer]: { display: 'none' } }}>
        {tap}
      </Box>
      <Box as="span" display="none" css={{ [finePointer]: { display: 'inline' } }}>
        {click}
      </Box>
    </>
  )
}
