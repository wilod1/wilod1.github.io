import type { CSSProperties } from 'react'
import styles from './Cloud.module.css'

// One cloud shape, drawn twice: a thick dark copy underneath gives the outline,
// the white copy on top hides the lines where the puffs overlap.
const puffs = (
  <>
    <circle cx="50" cy="62" r="34" />
    <circle cx="100" cy="42" r="44" />
    <circle cx="152" cy="56" r="38" />
    <circle cx="192" cy="70" r="28" />
    <rect x="30" y="60" width="188" height="42" rx="21" />
  </>
)

// Size and position come from the style prop (see HomeScene.tsx).
export default function Cloud({ style }: { style?: CSSProperties }) {
  return (
    <svg
      className={styles.cloud}
      style={style}
      viewBox="-4 -14 240 128"
      aria-hidden="true"
    >
      <g className={styles.outline}>{puffs}</g>
      <g className={styles.fill}>{puffs}</g>
    </svg>
  )
}