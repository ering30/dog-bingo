import { describe, expect, it } from 'vitest'
import { freshMarks } from './card'
import { completedLines, spottedCount, spottedLabels, winningCells } from './scoring'

function markAll(indices: number[]) {
  const m = freshMarks()
  for (const i of indices) m[i] = true
  return m
}

describe('scoring', () => {
  it('a fresh card has 0 lines and 0 spotted', () => {
    const m = freshMarks()
    expect(completedLines(m)).toHaveLength(0)
    expect(spottedCount(m)).toBe(0)
    expect(winningCells(m).size).toBe(0)
  })

  it('completing a row gives 1 line', () => {
    expect(completedLines(markAll([0, 1, 2, 3, 4]))).toEqual([[0, 1, 2, 3, 4]])
  })

  it('completing a column gives 1 line', () => {
    expect(completedLines(markAll([1, 6, 11, 16, 21]))).toHaveLength(1)
  })

  it('a diagonal through the free square needs only 4 marks', () => {
    expect(completedLines(markAll([0, 6, 18, 24]))).toEqual([[0, 6, 12, 18, 24]])
  })

  it('two crossing lines give 2 lines and the union of cells', () => {
    const m = markAll([10, 11, 13, 14, 2, 7, 17, 22])
    expect(completedLines(m)).toHaveLength(2)
    expect([...winningCells(m)].sort((a, b) => a - b)).toEqual([2, 7, 10, 11, 12, 13, 14, 17, 22])
  })

  it('unmarking breaks the line', () => {
    const m = markAll([0, 1, 2, 3, 4])
    m[2] = false
    expect(completedLines(m)).toHaveLength(0)
  })

  it('counts spotted squares without the free one', () => {
    expect(spottedCount(markAll([0, 5, 24]))).toBe(3)
  })

  it('lists spotted labels in card order, without the free square', () => {
    const card = Array.from({ length: 25 }, (_, i) => `L${i}`)
    expect(spottedLabels(card, markAll([7, 3]))).toEqual(['L3', 'L7'])
  })
})
