import { screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '../../test/render'
import { AppButton } from './AppButton'

describe('AppButton', () => {
  it.each(['primary', 'bingo', 'outline', 'inverse', 'pink'] as const)('renders the %s variant', (variant) => {
    renderWithProviders(<AppButton variant={variant}>Go</AppButton>)
    expect(screen.getByRole('button', { name: 'Go' })).toHaveAttribute('type', 'button')
  })

  it('forwards onClick', async () => {
    const onClick = vi.fn()
    const { user } = renderWithProviders(<AppButton onClick={onClick}>Start</AppButton>)
    await user.click(screen.getByRole('button', { name: 'Start' }))
    expect(onClick).toHaveBeenCalledOnce()
  })
})
