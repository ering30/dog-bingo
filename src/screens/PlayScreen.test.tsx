import { screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { PROMPTS } from '../data/prompts'
import { buildCard, freshMarks } from '../game/card'
import { renderWithProviders } from '../test/render'
import { PlayScreen } from './PlayScreen'

const card = buildCard(PROMPTS, () => 0.5)
const noop = () => {}
const handlers = { onToggle: noop, onHome: noop, onReset: noop, onClaim: noop }

function marks(indices: number[]) {
  const m = freshMarks()
  for (const i of indices) m[i] = true
  return m
}

describe('PlayScreen', () => {
  it('shows progress and the hint before any line', () => {
    renderWithProviders(<PlayScreen card={card} marked={marks([0, 1])} {...handlers} />)
    expect(screen.getByText('2 of 24 spotted')).toBeInTheDocument()
    expect(screen.getByText('0 lines')).toBeInTheDocument()
    expect(screen.getByText('Complete a row, column or diagonal')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'BINGO! Claim it' })).not.toBeInTheDocument()
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '2')
  })

  it('offers the claim button once a line is complete', async () => {
    const onClaim = vi.fn()
    const { user } = renderWithProviders(
      <PlayScreen card={card} marked={marks([0, 1, 2, 3, 4])} {...handlers} onClaim={onClaim} />,
    )
    expect(screen.getByText('1 line')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'BINGO! Claim it' }))
    expect(onClaim).toHaveBeenCalledOnce()
  })

  it('wires the header buttons', async () => {
    const onHome = vi.fn()
    const onReset = vi.fn()
    const { user } = renderWithProviders(
      <PlayScreen card={card} marked={freshMarks()} {...handlers} onHome={onHome} onReset={onReset} />,
    )
    await user.click(screen.getByRole('button', { name: 'Back to home' }))
    await user.click(screen.getByRole('button', { name: 'Reset card' }))
    expect(onHome).toHaveBeenCalledOnce()
    expect(onReset).toHaveBeenCalledOnce()
  })

  it('lists spotted dogs', () => {
    renderWithProviders(<PlayScreen card={card} marked={marks([3])} {...handlers} />)
    expect(screen.getByRole('region', { name: 'Spotted so far' })).toHaveTextContent(card[3] as string)
  })
})
