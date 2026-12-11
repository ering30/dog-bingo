import { Box, Link } from '@chakra-ui/react'

export function Attribution() {
  return (
    <Box as="footer" textAlign="center" fontSize={{ base: '13px', md: '14px' }} lineHeight={{ base: '1.3', md: '1.4' }} color="fg.muted">
      Dog terrier by <Link href="https://vectordoodle.gumroad.com/l/FOCLd">vectordoodle</Link> ·{' '}
      <Link href="https://www.svgrepo.com/svg/452959/dog-terrier/">SVG Repo</Link> ·{' '}
      <Link href="https://www.svgrepo.com/page/licensing/#CC%20Attribution">CC BY</Link> · recoloured
    </Box>
  )
}
