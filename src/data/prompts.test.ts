import { describe, expect, it } from 'vitest'
import { PROMPTS } from './prompts'

describe('PROMPTS', () => {
  it('has at least 24 entries to fill a card', () => {
    expect(PROMPTS.length).toBeGreaterThanOrEqual(24)
  })

  it('has no blank entries or stray whitespace', () => {
    for (const prompt of PROMPTS) {
      expect(prompt.trim()).toBe(prompt)
      expect(prompt.length).toBeGreaterThan(0)
      expect(prompt).not.toMatch(/\s{2,}/)
    }
  })

  it('is unique, ignoring case', () => {
    const lower = PROMPTS.map((p) => p.toLowerCase())
    expect(new Set(lower).size).toBe(PROMPTS.length)
  })
})
