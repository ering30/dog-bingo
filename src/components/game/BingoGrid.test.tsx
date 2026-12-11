import { screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { PROMPTS } from '../../data/prompts'
import { buildCard, freshMarks } from '../../game/card'
import { renderWithProviders } from '../../test/render'
import { BingoGrid } from './BingoGrid'

const card = buildCard(PROMPTS, () => 0.5)

describe('BingoGrid', () => {
  it('renders 25 buttons', () => {
    renderWithProviders(<BingoGrid card={card} marked={freshMarks()} winning={new Set()} onToggle={() => {}} />)
    expect(screen.getAllByRole('button')).toHaveLength(25)
  })

  it('toggles the clicked index', async () => {
    const onToggle = vi.fn()
    const { user } = renderWithProviders(
      <BingoGrid card={card} marked={freshMarks()} winning={new Set()} onToggle={onToggle} />,
    )
    await user.click(screen.getByRole('button', { name: card[7] }))
    expect(onToggle).toHaveBeenCalledWith(7)
  })
})
