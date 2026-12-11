import { Heading, type HeadingProps } from '@chakra-ui/react'
import { forwardRef } from 'react'

/** Display-font heading. Focusable by script so focus can move to it on screen change. */
export const DisplayHeading = forwardRef<HTMLHeadingElement, HeadingProps>(function DisplayHeading(props, ref) {
  return <Heading ref={ref} tabIndex={-1} m={0} textStyle="display.lg" outline="none" {...props} />
})
