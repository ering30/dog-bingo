export const GRID_SIZE = 5
export const CELL_COUNT = GRID_SIZE * GRID_SIZE
export const FREE_INDEX = 12

const range = [0, 1, 2, 3, 4] as const

/** The 12 winning index sets: 5 rows, 5 columns, 2 diagonals. */
export const LINES: readonly (readonly number[])[] = [
  ...range.map((r) => range.map((c) => r * GRID_SIZE + c)),
  ...range.map((c) => range.map((r) => r * GRID_SIZE + c)),
  range.map((i) => i * GRID_SIZE + i),
  range.map((i) => i * GRID_SIZE + (GRID_SIZE - 1 - i)),
]
