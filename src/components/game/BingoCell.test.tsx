import { screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '../../test/render'
import { BingoCell } from './BingoCell'

const base = { label: 'Corgi butt', marked: false, winning: false, free: false }

describe('BingoCell', () => {
  it('renders its label', () => {
    renderWithProviders(<BingoCell {...base} onToggle={() => {}} />)
    expect(screen.getByRole('button', { name: 'Corgi butt' })).toBeInTheDocument()
  })

  it('reflects marked in aria-pressed', () => {
    const { rerender } = renderWithProviders(<BingoCell {...base} onToggle={() => {}} />)
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'false')
    rerender(<BingoCell {...base} marked onToggle={() => {}} />)
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'true')
  })

  it('calls onToggle on click', async () => {
    const onToggle = vi.fn()
    const { user } = renderWithProviders(<BingoCell {...base} onToggle={onToggle} />)
    await user.click(screen.getByRole('button'))
    expect(onToggle).toHaveBeenCalledOnce()
  })

  it('shows the free square as a terrier that cannot be toggled', async () => {
    const onToggle = vi.fn()
    const { user } = renderWithProviders(<BingoCell {...base} label="Free square" free marked onToggle={onToggle} />)
    const cell = screen.getByRole('button', { name: 'Free square' })
    expect(cell).toHaveAttribute('aria-disabled', 'true')
    expect(cell.querySelector('svg')).not.toBeNull()
    await user.click(cell)
    expect(onToggle).not.toHaveBeenCalled()
  })
})
