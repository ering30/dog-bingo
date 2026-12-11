import { Box, Flex } from '@chakra-ui/react'
import { Chip } from '../ui/Chip'
import { PointerText } from './PointerText'

export function SpottedList({ labels }: { labels: readonly string[] }) {
  return (
    <Flex as="section" aria-labelledby="spotted-heading" direction="column" gap="3">
      <Box as="h2" id="spotted-heading" m={0} textStyle="eyebrow">
        Spotted so far
      </Box>
      {labels.length === 0 ? (
        <Box fontSize="16px" lineHeight="1.4" color="fg.muted">
          Nothing yet. <PointerText tap="Tap a square when you spot a dog." click="Click a square when you spot a dog." />
        </Box>
      ) : (
        <Flex as="ul" wrap="wrap" gap="2" m={0} p={0} listStyle="none">
          {labels.map((label) => (
            <Chip key={label}>{label}</Chip>
          ))}
        </Flex>
      )}
    </Flex>
  )
}
