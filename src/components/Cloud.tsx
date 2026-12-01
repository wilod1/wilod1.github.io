
import type { CSSProperties } from 'react'
import styles from './Cloud.module.css'

export default function Cloud({
  style,
}: {
  style?: CSSProperties
}) {
  const outline = `
    M 27 82
    C 13 81 8 69 15 57
    C 20 48 29 44 42 47
    C 38 32 48 17 66 15
    C 84 11 98 24 103 40
    C 110 25 124 17 139 20
    C 157 22 169 37 167 53
    C 180 45 198 47 210 59
    C 223 71 216 91 197 94
    L 39 94
    C 30 94 23 90 27 82
    Z
  `

  return (
    <svg
      className={styles.cloud}
      style={style}
      viewBox="0 0 240 110"
      aria-hidden="true"
    >
      <path
        className={styles.roughOutline}
        d={outline}
        transform="translate(1.5 1)"
      />
      <path
        className={styles.shape}
        d={outline}
      />
    </svg>
  )
}
