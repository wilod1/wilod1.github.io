import TileLink from './TileLink'
import styles from './Tiles.module.css'

// The whole tile is a blank piano stave (grand staff): two five-line staves joined by a
// brace, with a closing double bar. No clefs or notes. The title sits between the staves.
const staffOffsets = [0, 14, 28, 42, 56]
const TREBLE_TOP = 48
const BASS_TOP = 196
const LEFT = 62
const RIGHT = 366

export default function StaveTile({
  to,
  title,
}: {
  to: string
  title: string
}) {
  return (
    <TileLink to={to}>
      <svg
        className={styles.art}
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {/* Treble and bass staves */}
        {staffOffsets.map((offset) => (
          <g key={offset}>
            <line
              className={styles.staffLine}
              x1={LEFT}
              x2={RIGHT}
              y1={TREBLE_TOP + offset}
              y2={TREBLE_TOP + offset}
            />
            <line
              className={styles.staffLine}
              x1={LEFT}
              x2={RIGHT}
              y1={BASS_TOP + offset}
              y2={BASS_TOP + offset}
            />
          </g>
        ))}

        {/* Line joining the two staves at the left, and the brace beside it */}
        <line
          className={styles.barThin}
          x1={LEFT}
          x2={LEFT}
          y1={TREBLE_TOP}
          y2={BASS_TOP + 56}
        />
        <path
          className={styles.brace}
          d="M 54 48 C 40 50, 46 84, 44 116 C 42 134, 36 144, 28 150 C 36 156, 42 166, 44 184 C 46 216, 40 250, 54 252"
        />

        {/* Closing double bar */}
        <line
          className={styles.barThin}
          x1={RIGHT - 10}
          x2={RIGHT - 10}
          y1={TREBLE_TOP}
          y2={BASS_TOP + 56}
        />
        <line
          className={styles.barThick}
          x1={RIGHT}
          x2={RIGHT}
          y1={TREBLE_TOP}
          y2={BASS_TOP + 56}
        />
      </svg>
      <span className={styles.label}>{title}</span>
    </TileLink>
  )
}