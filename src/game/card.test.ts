import { describe, expect, it } from 'vitest'
import { PROMPTS } from '../data/prompts'
import { FREE_LABEL, buildCard, freshMarks, shuffle } from './card'

const fixed = () => 0.42

describe('shuffle', () => {
  it('returns a permutation without mutating the input', () => {
    const input = [1, 2, 3, 4, 5]
    const out = shuffle(input, fixed)
    expect(input).toEqual([1, 2, 3, 4, 5])
    expect(out.slice().sort()).toEqual(input)
  })
})

describe('buildCard', () => {
  it('returns 25 cells with the free square at index 12', () => {
    const card = buildCard(PROMPTS)
    expect(card).toHaveLength(25)
    expect(card[12]).toBe(FREE_LABEL)
  })

  it('fills the other 24 with unique prompts', () => {
    const card = buildCard(PROMPTS)
    const others = card.filter((_, i) => i !== 12)
    expect(new Set(others).size).toBe(24)
    for (const label of others) expect(PROMPTS).toContain(label)
  })

  it('is deterministic with a fixed random function', () => {
    expect(buildCard(PROMPTS, fixed)).toEqual(buildCard(PROMPTS, fixed))
  })

  it('throws with fewer than 24 prompts', () => {
    expect(() => buildCard(PROMPTS.slice(0, 23))).toThrow(/24/)
  })
})

describe('freshMarks', () => {
  it('marks only the free square', () => {
    const marks = freshMarks()
    expect(marks).toHaveLength(25)
    expect(marks.filter(Boolean)).toHaveLength(1)
    expect(marks[12]).toBe(true)
  })
})
