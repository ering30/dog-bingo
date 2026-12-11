import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../test/render'
import { StepList } from './StepList'

describe('StepList', () => {
  it('renders an ordered list of steps', () => {
    renderWithProviders(<StepList steps={['One', 'Two', 'Three']} />)
    const items = within(screen.getByRole('list')).getAllByRole('listitem')
    expect(items.map((li) => li.textContent)).toEqual(['1One', '2Two', '3Three'])
  })
})
