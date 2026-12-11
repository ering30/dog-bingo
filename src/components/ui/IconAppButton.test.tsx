import { screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '../../test/render'
import { IconAppButton } from './IconAppButton'

describe('IconAppButton', () => {
  it('uses aria-label as its accessible name', () => {
    renderWithProviders(<IconAppButton icon={<svg />} aria-label="Back to home" label="Home" />)
    expect(screen.getByRole('button', { name: 'Back to home' })).toBeInTheDocument()
  })

  it('forwards onClick', async () => {
    const onClick = vi.fn()
    const { user } = renderWithProviders(<IconAppButton icon={<svg />} aria-label="Reset card" onClick={onClick} />)
    await user.click(screen.getByRole('button', { name: 'Reset card' }))
    expect(onClick).toHaveBeenCalledOnce()
  })
})
