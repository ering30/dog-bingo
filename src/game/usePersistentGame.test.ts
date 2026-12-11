import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { STORAGE_KEY, loadGame } from './storage'
import { usePersistentGame } from './usePersistentGame'

describe('usePersistentGame', () => {
  it('starts on Home with no save', () => {
    const { result } = renderHook(() => usePersistentGame())
    expect(result.current.game.screen).toBe('home')
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull()
  })

  it('saves after every change', () => {
    const { result } = renderHook(() => usePersistentGame())
    act(() => result.current.newCard())
    act(() => result.current.toggle(3))
    const saved = loadGame()
    expect(saved?.screen).toBe('play')
    expect(saved?.marked[3]).toBe(true)
  })

  it('restores the saved card on the next mount', () => {
    const first = renderHook(() => usePersistentGame())
    act(() => first.result.current.newCard())
    act(() => first.result.current.toggle(0))
    const card = first.result.current.game.card
    first.unmount()

    const second = renderHook(() => usePersistentGame())
    expect(second.result.current.game.screen).toBe('play')
    expect(second.result.current.game.card).toEqual(card)
    expect(second.result.current.game.marked[0]).toBe(true)
  })

  it('ignores toggles on the free square', () => {
    const { result } = renderHook(() => usePersistentGame())
    act(() => result.current.newCard())
    act(() => result.current.toggle(12))
    expect(result.current.game.marked[12]).toBe(true)
  })

  it('reset clears marks but keeps the card', () => {
    const { result } = renderHook(() => usePersistentGame())
    act(() => result.current.newCard())
    const card = result.current.game.card
    act(() => result.current.toggle(1))
    act(() => result.current.reset())
    expect(result.current.game.card).toEqual(card)
    expect(result.current.game.marked.filter(Boolean)).toHaveLength(1)
  })
})
