import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../test/render'
import { SpottedList } from './SpottedList'

describe('SpottedList', () => {
  it('shows an empty message with nothing spotted', () => {
    renderWithProviders(<SpottedList labels={[]} />)
    expect(screen.getByText(/Nothing yet/)).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('lists spotted labels as chips', () => {
    renderWithProviders(<SpottedList labels={['Floof', 'Smol']} />)
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['Floof', 'Smol'])
  })
})
