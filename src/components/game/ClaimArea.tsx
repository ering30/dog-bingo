import { Box } from '@chakra-ui/react'
import { AppButton } from '../ui/AppButton'
import { Panel } from '../ui/Panel'

export function ClaimArea({ hasBingo, onClaim }: { hasBingo: boolean; onClaim: () => void }) {
  return (
    <Box flex="1 1 240px" minW={0}>
      {hasBingo ? (
        <AppButton variant="bingo" size="claim" onClick={onClaim}>
          BINGO! Claim it
        </AppButton>
      ) : (
        <Panel variant="hint">Complete a row, column or diagonal</Panel>
      )}
    </Box>
  )
}
