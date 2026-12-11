import { CELL_COUNT, FREE_INDEX } from './lines'

export const FREE_LABEL = 'Free square'

/** Fisher–Yates shuffle; returns a new array. `random` is injectable for tests. */
export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const out = items.slice()
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    const a = out[i] as T
    out[i] = out[j] as T
    out[j] = a
  }
  return out
}

/** Builds a 25-cell card: 24 random prompts with the free square at index 12. */
export function buildCard(prompts: readonly string[], random: () => number = Math.random): string[] {
  const needed = CELL_COUNT - 1
  if (prompts.length < needed) {
    throw new Error(`Need at least ${needed} prompts, got ${prompts.length}`)
  }
  const picked = shuffle(prompts, random).slice(0, needed)
  picked.splice(FREE_INDEX, 0, FREE_LABEL)
  return picked
}

/** A fresh marks array: only the free square is marked. */
export function freshMarks(): boolean[] {
  return Array.from({ length: CELL_COUNT }, (_, i) => i === FREE_INDEX)
}
