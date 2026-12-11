import { describe, expect, it } from 'vitest'
import { FREE_INDEX, LINES } from './lines'

describe('LINES', () => {
  it('has exactly 12 lines', () => {
    expect(LINES).toHaveLength(12)
  })

  it('each line has 5 unique indices within 0–24', () => {
    for (const line of LINES) {
      expect(line).toHaveLength(5)
      expect(new Set(line).size).toBe(5)
      for (const i of line) {
        expect(i).toBeGreaterThanOrEqual(0)
        expect(i).toBeLessThanOrEqual(24)
      }
    }
  })

  it('includes both diagonals', () => {
    expect(LINES).toContainEqual([0, 6, 12, 18, 24])
    expect(LINES).toContainEqual([4, 8, 12, 16, 20])
  })

  it('has the free square in 4 lines', () => {
    expect(LINES.filter((l) => l.includes(FREE_INDEX))).toHaveLength(4)
  })

  it('has no duplicate lines', () => {
    const keys = LINES.map((l) => l.join(','))
    expect(new Set(keys).size).toBe(12)
  })
})
