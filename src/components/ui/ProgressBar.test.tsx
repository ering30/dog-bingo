import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../test/render'
import { ProgressBar } from './ProgressBar'

describe('ProgressBar', () => {
  it('exposes a progressbar with its value', () => {
    renderWithProviders(<ProgressBar value={6} max={24} label="Dogs spotted" />)
    const bar = screen.getByRole('progressbar', { name: 'Dogs spotted' })
    expect(bar).toHaveAttribute('aria-valuenow', '6')
    expect(bar).toHaveAttribute('aria-valuemax', '24')
  })
})
