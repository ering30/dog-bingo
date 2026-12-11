import { chakra, type HTMLChakraProps, type RecipeVariantProps } from '@chakra-ui/react'
import { buttonRecipe } from '../../theme/recipes/button'

const StyledButton = chakra('button', buttonRecipe)

export type AppButtonProps = HTMLChakraProps<'button'> & RecipeVariantProps<typeof buttonRecipe>

export function AppButton({ type = 'button', ...props }: AppButtonProps) {
  return <StyledButton type={type} {...props} />
}
