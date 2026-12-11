import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../test/render'
import { StatTile } from './StatTile'

describe('StatTile', () => {
  it('shows the value and label', () => {
    renderWithProviders(<StatTile value={7} label="dogs spotted" />)
    expect(screen.getByText('7')).toBeInTheDocument()
    expect(screen.getByText('dogs spotted')).toBeInTheDocument()
  })
})
