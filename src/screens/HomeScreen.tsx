import { Box, Flex, Text } from '@chakra-ui/react'
import type { Ref } from 'react'
import { Attribution } from '../components/game/Attribution'
import { HowToPlay } from '../components/game/HowToPlay'
import { TerrierIcon } from '../components/icons/TerrierIcon'
import { AppButton } from '../components/ui/AppButton'
import { DisplayHeading } from '../components/ui/DisplayHeading'
import { Panel } from '../components/ui/Panel'

interface HomeScreenProps {
  onStart: () => void
  headingRef?: Ref<HTMLHeadingElement>
}

export function HomeScreen({ onStart, headingRef }: HomeScreenProps) {
  return (
    <Flex direction="column" minH="100dvh" px={{ base: '6', md: '10', lg: '0' }} pt={{ base: '14', lg: '0' }} pb={{ base: '5', md: '6' }}>
      {/* Desktop top bar: small logo + wordmark */}
      <Flex hideBelow="lg" align="center" gap="3" px="12" py="7">
        <TerrierIcon size={40} weight="bold" />
        <Text as="span" textStyle="title" fontSize="24px">
          Dog Bingo
        </Text>
      </Flex>

      <Flex
        as="main"
        flex="1"
        direction={{ base: 'column', lg: 'row-reverse' }}
        align="center"
        justify="center"
        gap={{ base: '4', md: '8', lg: '14' }}
        w="full"
        maxW={{ lg: '1240px' }}
        mx="auto"
        px={{ lg: '12' }}
        pt={{ lg: '6' }}
        pb={{ base: '10', md: '4', lg: '18' }}
        textAlign={{ base: 'center', lg: 'left' }}
      >
        <Panel
          variant="hero"
          w={{ base: '268px', md: 'full' }}
          maxW={{ md: '440px', lg: '520px' }}
          flex={{ lg: '1 1 380px' }}
          minW={{ lg: 0 }}
        >
          <TerrierIcon size="72%" title="Line drawing of a terrier dog" />
        </Panel>

        <Flex
          direction="column"
          align={{ base: 'center', lg: 'flex-start' }}
          gap={{ base: '4', md: '8', lg: '7' }}
          w="full"
          flex={{ lg: '1 1 420px' }}
          minW={0}
        >
          <DisplayHeading ref={headingRef} as="h1" fontSize={{ base: '44px', md: '68px', lg: '76px' }} letterSpacing={{ md: '-1px' }}>
            Dog Bingo
          </DisplayHeading>
          <Text m={0} textStyle="body" color="fg.muted" fontSize={{ base: '18px', md: '26px' }} maxW={{ base: '280px', md: '520px' }}>
            Spot dogs on your walk, first line wins!
          </Text>
          <Box w="full" mt={{ base: '8', md: '0' }} display="flex" justifyContent={{ base: 'center', lg: 'flex-start' }}>
            <AppButton variant="primary" size="hero" onClick={onStart}>
              Start a new card
            </AppButton>
          </Box>
          <Box hideBelow="md" mt="2" maxW={{ lg: '520px' }}>
            <HowToPlay />
          </Box>
        </Flex>
      </Flex>

      <Box px={{ lg: '12' }} pb={{ lg: '6' }}>
        <Attribution />
      </Box>
    </Flex>
  )
}
