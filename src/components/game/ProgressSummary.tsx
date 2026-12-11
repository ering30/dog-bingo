import { Box, Flex } from '@chakra-ui/react'
import { ProgressBar } from '../ui/ProgressBar'

interface ProgressSummaryProps {
  spotted: number
  total: number
  lines: number
}

function linesText(lines: number) {
  return lines === 1 ? '1 line' : `${lines} lines`
}

export function ProgressSummary({ spotted, total, lines }: ProgressSummaryProps) {
  return (
    <Flex direction="column" gap={{ base: '2', md: '2.5', lg: '3.5' }} flex="1 1 260px" minW={0}>
      <Flex align="baseline" justify="space-between" gap="3">
        {/* Mobile: "6 of 24 spotted" */}
        <Box as="span" hideFrom="md" fontSize="16px" fontWeight="500">
          {spotted} of {total} spotted
        </Box>
        {/* Tablet / desktop: big number */}
        <Box as="span" hideBelow="md" textStyle="display.lg" letterSpacing="0" fontSize={{ md: '36px', lg: '40px' }}>
          {spotted}
          <Box as="span" fontSize="20px" color="fg.muted">
            {' / '}
            {total}
            <Box as="span" hideFrom="lg">
              {' spotted'}
            </Box>
          </Box>
        </Box>
        <Box as="span" color="fg.muted" fontSize={{ base: '16px', md: '18px' }} fontWeight={{ base: '500', md: '600' }}>
          {linesText(lines)}
        </Box>
      </Flex>
      <Box hideBelow="lg" fontSize="16px" color="fg.muted" mt="-1">
        dogs spotted
      </Box>
      <ProgressBar value={spotted} max={total} label="Dogs spotted" />
    </Flex>
  )
}
