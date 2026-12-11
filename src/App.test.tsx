import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { App } from './App'
import { renderWithProviders } from './test/render'

function cells() {
  return within(screen.getByRole('group', { name: 'Bingo card' })).getAllByRole('button')
}

async function markTopRow(user: ReturnType<typeof renderWithProviders>['user']) {
  for (const cell of cells().slice(0, 5)) await user.click(cell)
}

describe('App', () => {
  it('starts on Home on first visit', () => {
    renderWithProviders(<App />)
    expect(screen.getByRole('button', { name: 'Start a new card' })).toBeInTheDocument()
  })

  it('plays start → mark a row → claim → win', async () => {
    const { user } = renderWithProviders(<App />)
    await user.click(screen.getByRole('button', { name: 'Start a new card' }))
    expect(cells()).toHaveLength(25)
    await markTopRow(user)
    expect(screen.getByRole('status')).toHaveTextContent('Bingo! 1 line complete')
    await user.click(screen.getByRole('button', { name: 'BINGO! Claim it' }))
    expect(screen.getByRole('heading', { name: 'BINGO!' })).toHaveFocus()
    expect(screen.getByText('5')).toBeInTheDocument()
  })

  it('"Keep spotting" returns with marks intact', async () => {
    const { user } = renderWithProviders(<App />)
    await user.click(screen.getByRole('button', { name: 'Start a new card' }))
    await markTopRow(user)
    await user.click(screen.getByRole('button', { name: 'BINGO! Claim it' }))
    await user.click(screen.getByRole('button', { name: 'Keep spotting' }))
    expect(cells()[0]).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('5 of 24 spotted')).toBeInTheDocument()
  })

  it('"Play a new card" gives a fresh card', async () => {
    const { user } = renderWithProviders(<App />)
    await user.click(screen.getByRole('button', { name: 'Start a new card' }))
    await markTopRow(user)
    await user.click(screen.getByRole('button', { name: 'BINGO! Claim it' }))
    await user.click(screen.getByRole('button', { name: 'Play a new card' }))
    expect(screen.getByText('0 of 24 spotted')).toBeInTheDocument()
  })

  it('Reset clears marks but keeps the labels', async () => {
    const { user } = renderWithProviders(<App />)
    await user.click(screen.getByRole('button', { name: 'Start a new card' }))
    const labels = cells().map((c) => c.textContent)
    await user.click(cells()[0] as HTMLElement)
    await user.click(screen.getByRole('button', { name: 'Reset card' }))
    expect(cells().map((c) => c.textContent)).toEqual(labels)
    expect(screen.getByText('0 of 24 spotted')).toBeInTheDocument()
  })

  it('Back returns home', async () => {
    const { user } = renderWithProviders(<App />)
    await user.click(screen.getByRole('button', { name: 'Start a new card' }))
    await user.click(screen.getByRole('button', { name: 'Back to home' }))
    expect(screen.getByRole('button', { name: 'Start a new card' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: 'Dog Bingo' })).toHaveFocus()
  })

  it('mark two squares, unmount, re-render → opens on Play with the same marks', async () => {
    const first = renderWithProviders(<App />)
    await first.user.click(screen.getByRole('button', { name: 'Start a new card' }))
    await first.user.click(cells()[0] as HTMLElement)
    await first.user.click(cells()[6] as HTMLElement)
    const labels = cells().map((c) => c.textContent)
    first.unmount()

    renderWithProviders(<App />)
    expect(cells().map((c) => c.textContent)).toEqual(labels)
    expect(cells()[0]).toHaveAttribute('aria-pressed', 'true')
    expect(cells()[6]).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('2 of 24 spotted')).toBeInTheDocument()
  })

  it('claim bingo, re-render → opens on Win', async () => {
    const first = renderWithProviders(<App />)
    await first.user.click(screen.getByRole('button', { name: 'Start a new card' }))
    await markTopRow(first.user)
    await first.user.click(screen.getByRole('button', { name: 'BINGO! Claim it' }))
    first.unmount()

    renderWithProviders(<App />)
    expect(screen.getByRole('heading', { name: 'BINGO!' })).toBeInTheDocument()
  })

  it('Back mid-game then refresh → opens on Play', async () => {
    const first = renderWithProviders(<App />)
    await first.user.click(screen.getByRole('button', { name: 'Start a new card' }))
    await first.user.click(screen.getByRole('button', { name: 'Back to home' }))
    first.unmount()

    renderWithProviders(<App />)
    expect(screen.getByRole('group', { name: 'Bingo card' })).toBeInTheDocument()
  })
})
