import { FREE_INDEX, LINES } from './lines'

export function completedLines(marked: readonly boolean[]): (readonly number[])[] {
  return LINES.filter((line) => line.every((i) => marked[i] === true))
}

export function winningCells(marked: readonly boolean[]): Set<number> {
  return new Set(completedLines(marked).flat())
}

/** Squares the player has spotted, not counting the free square. */
export function spottedCount(marked: readonly boolean[]): number {
  return marked.filter((m, i) => m && i !== FREE_INDEX).length
}

export function spottedLabels(card: readonly string[], marked: readonly boolean[]): string[] {
  return card.filter((_, i) => i !== FREE_INDEX && marked[i] === true)
}
