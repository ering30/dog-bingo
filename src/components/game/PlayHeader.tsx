import { Box, Flex } from '@chakra-ui/react'
import type { Ref } from 'react'
import { BackIcon } from '../icons/BackIcon'
import { ResetIcon } from '../icons/ResetIcon'
import { DisplayHeading } from '../ui/DisplayHeading'
import { IconAppButton } from '../ui/IconAppButton'
import { PointerText } from './PointerText'

interface PlayHeaderProps {
  onHome: () => void
  onReset: () => void
  headingRef?: Ref<HTMLHeadingElement>
}

export function PlayHeader({ onHome, onReset, headingRef }: PlayHeaderProps) {
  return (
    <Flex as="header" align="center" justify="space-between" gap={{ base: '3', md: '4' }} w="full">
      <IconAppButton icon={<BackIcon />} label="Home" aria-label="Back to home" onClick={onHome} />
      <Box textAlign="center" minW={0}>
        <DisplayHeading ref={headingRef} as="h1" textStyle="title" fontSize={{ base: '22px', md: '30px' }}>
          Dog Bingo
        </DisplayHeading>
        <Box fontSize={{ base: '14px', md: '16px' }} color="fg.muted">
          <PointerText tap="Tap a square when you spot it" click="Click a square when you spot it" />
        </Box>
      </Box>
      <IconAppButton icon={<ResetIcon />} label="Reset" aria-label="Reset card" onClick={onReset} />
    </Flex>
  )
}
