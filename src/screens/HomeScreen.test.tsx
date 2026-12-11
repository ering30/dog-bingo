import { screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '../test/render'
import { HomeScreen } from './HomeScreen'

describe('HomeScreen', () => {
  it('shows the title, tagline and terrier', () => {
    renderWithProviders(<HomeScreen onStart={() => {}} />)
    expect(screen.getByRole('heading', { level: 1, name: 'Dog Bingo' })).toBeInTheDocument()
    expect(screen.getByText('Spot dogs on your walk, first line wins!')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Line drawing of a terrier dog' })).toBeInTheDocument()
  })

  it('starts a new card', async () => {
    const onStart = vi.fn()
    const { user } = renderWithProviders(<HomeScreen onStart={onStart} />)
    await user.click(screen.getByRole('button', { name: 'Start a new card' }))
    expect(onStart).toHaveBeenCalledOnce()
  })

  it('credits the illustration', () => {
    renderWithProviders(<HomeScreen onStart={() => {}} />)
    expect(screen.getByRole('link', { name: 'CC BY' })).toBeInTheDocument()
  })
})
