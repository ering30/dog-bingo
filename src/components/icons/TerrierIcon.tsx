import type { SVGProps } from 'react'

interface TerrierIconProps extends Omit<SVGProps<SVGSVGElement>, 'stroke'> {
  /** Rendered width and height. Defaults to 1em. */
  size?: number | string
  /** Line colour. Defaults to currentColor so it follows the text colour. */
  color?: string
  /** Thicker lines read better at small sizes (the free square, the logo). */
  weight?: 'regular' | 'bold'
  /** Accessible name. Without it the drawing is decorative. */
  title?: string
}

/**
 * The app's only illustration: "Dog terrier" by vectordoodle (SVG Repo, CC BY), recoloured.
 */
export function TerrierIcon({ size = '1em', color = 'currentColor', weight = 'regular', title, ...rest }: TerrierIconProps) {
  const a11y = title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 400 400"
      fill="none"
      stroke={color}
      strokeWidth={weight === 'bold' ? 26 : 16}
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      {...a11y}
      {...rest}
    >
      <g transform="translate(24 0)">
        <path d="M55 196.076C213.97 162.425 328.5 179.5 344.217 163.629C356.262 151.465 347.5 115.501 340.587 111.591C332.881 107.232 302.935 102.413 281 101.629M266.5 75.5C232.987 143.859 249.995 254.767 246.007 323" />
        <path d="M49 150.74C61.5 214.941 69 259.146 69 323.347" />
        <path d="M69 323C113.955 213.209 226.212 186.011 244 321.792" />
      </g>
    </svg>
  )
}
