import { screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '../test/render'
import { WinScreen } from './WinScreen'

describe('WinScreen', () => {
  it('shows the counts', () => {
    renderWithProviders(<WinScreen spotted={7} lines={2} onKeepPlaying={() => {}} onNewCard={() => {}} />)
    expect(screen.getByRole('heading', { name: 'BINGO!' })).toBeInTheDocument()
    expect(screen.getByText('7')).toBeInTheDocument()
    expect(screen.getByText('dogs spotted')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.getByText('lines')).toBeInTheDocument()
  })

  it('wires both buttons', async () => {
    const onKeepPlaying = vi.fn()
    const onNewCard = vi.fn()
    const { user } = renderWithProviders(
      <WinScreen spotted={5} lines={1} onKeepPlaying={onKeepPlaying} onNewCard={onNewCard} />,
    )
    await user.click(screen.getByRole('button', { name: 'Keep spotting' }))
    await user.click(screen.getByRole('button', { name: 'Play a new card' }))
    expect(onKeepPlaying).toHaveBeenCalledOnce()
    expect(onNewCard).toHaveBeenCalledOnce()
  })
})
