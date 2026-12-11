import { Flex, Text } from '@chakra-ui/react'
import type { Ref } from 'react'
import { TerrierIcon } from '../components/icons/TerrierIcon'
import { AppButton } from '../components/ui/AppButton'
import { DisplayHeading } from '../components/ui/DisplayHeading'
import { StatTile } from '../components/ui/StatTile'

interface WinScreenProps {
  spotted: number
  lines: number
  onKeepPlaying: () => void
  onNewCard: () => void
  headingRef?: Ref<HTMLHeadingElement>
}

export function WinScreen({ spotted, lines, onKeepPlaying, onNewCard, headingRef }: WinScreenProps) {
  return (
    <Flex
      as="main"
      direction="column"
      align="center"
      justify={{ base: 'space-between', md: 'center' }}
      gap={{ base: '6', md: '9', lg: '8' }}
      minH="100dvh"
      px={{ base: '6', md: '10', lg: '12' }}
      pt={{ base: '14', md: '16' }}
      pb={{ base: '8', md: '16' }}
      bg="ink"
      color="canvas"
      textAlign="center"
    >
      <Flex direction="column" align="center" gap={{ base: '4', md: '9', lg: '8' }} pt={{ base: '12', md: '0' }}>
        <Flex w={{ base: '132px', md: '200px', lg: '176px' }} aspectRatio="1">
          <TerrierIcon size="100%" color="#F5B5C8" title="Terrier dog" />
        </Flex>
        <DisplayHeading ref={headingRef} as="h1" textStyle="display.xl" fontSize={{ base: '64px', md: '96px', lg: '104px' }} letterSpacing={{ md: '2px' }}>
          BINGO!
        </DisplayHeading>
        <Text m={0} textStyle="body" fontSize={{ base: '20px', md: '26px' }} maxW={{ base: '300px', md: '480px' }} textWrap="balance">
          Who's a good spotter? You are.
        </Text>
      </Flex>

      <Flex gap={{ base: '3', md: '4' }} w={{ base: 'full', md: 'auto' }} wrap={{ md: 'wrap' }} justify="center">
        <StatTile value={spotted} label="dogs spotted" />
        <StatTile value={lines} label={lines === 1 ? 'line' : 'lines'} />
      </Flex>

      <Flex direction={{ base: 'column', md: 'row' }} wrap={{ md: 'wrap' }} justify="center" gap={{ base: '3', md: '4' }} w={{ base: 'full', md: 'auto' }}>
        <AppButton variant="inverse" size="win" onClick={onKeepPlaying}>
          Keep spotting
        </AppButton>
        <AppButton variant="pink" size="win" onClick={onNewCard}>
          Play a new card
        </AppButton>
      </Flex>
    </Flex>
  )
}
