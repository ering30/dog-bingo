import { createSystem, defaultBaseConfig, defineConfig } from '@chakra-ui/react'
import { globalCss } from './global-css'
import {
  bingoCellRecipe,
  buttonRecipe,
  chipRecipe,
  iconButtonRecipe,
  panelRecipe,
  progressRecipe,
  statTileRecipe,
  stepListRecipe,
} from './recipes'
import { semanticTokens } from './semantic-tokens'
import { textStyles } from './text-styles'
import { tokens } from './tokens'

const config = defineConfig({
  globalCss,
  theme: {
    // Mobile-first: base = phone (390 board), md = tablet (820 board), lg = desktop (1440 board).
    breakpoints: { sm: '480px', md: '768px', lg: '1024px', xl: '1280px' },
    tokens,
    semanticTokens,
    textStyles,
    recipes: {
      appButton: buttonRecipe,
      iconAppButton: iconButtonRecipe,
      bingoCell: bingoCellRecipe,
      panel: panelRecipe,
      chip: chipRecipe,
    },
    slotRecipes: {
      progress: progressRecipe,
      statTile: statTileRecipe,
      stepList: stepListRecipe,
    },
  },
})

// Built on defaultBaseConfig so Chakra's ~50 unused component recipes don't ship.
export const system = createSystem(defaultBaseConfig, config)
