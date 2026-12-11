import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../test/render'
import { Attribution } from './Attribution'

describe('Attribution', () => {
  it('credits the terrier illustration under CC BY', () => {
    renderWithProviders(<Attribution />)
    expect(screen.getByRole('link', { name: 'vectordoodle' })).toHaveAttribute('href', 'https://vectordoodle.gumroad.com/l/FOCLd')
    expect(screen.getByRole('link', { name: 'CC BY' })).toBeInTheDocument()
  })
})
