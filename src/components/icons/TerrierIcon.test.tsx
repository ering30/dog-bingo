import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TerrierIcon } from './TerrierIcon'

describe('TerrierIcon', () => {
  it('is decorative without a title', () => {
    const { container } = render(<TerrierIcon />)
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  it('is an image with an accessible name when titled', () => {
    render(<TerrierIcon title="Terrier dog" size={100} color="#F5B5C8" />)
    const img = screen.getByRole('img', { name: 'Terrier dog' })
    expect(img).toHaveAttribute('width', '100')
    expect(img).toHaveAttribute('stroke', '#F5B5C8')
  })
})
