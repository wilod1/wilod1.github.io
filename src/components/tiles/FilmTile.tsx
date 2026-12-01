import TileLink from './TileLink'
import styles from './Tiles.module.css'

// The whole tile is a length of film: dark strip, sprocket holes along both edges,
// a big centre frame carrying the title, and neighbouring frames peeking in at the sides.
const holeIndexes = Array.from({ length: 11 }, (_, i) => i)

export default function FilmTile({ to, title }: { to: string; title: string }) {
  return (
    <TileLink to={to}>
      <svg
        className={styles.art}
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect className={styles.filmBody} width="400" height="300" />

        {/* Sprocket holes along the top and bottom edges */}
        {holeIndexes.map((i) => (
          <g key={i}>
            <rect
              className={styles.hole}
              x={-2 + i * 38}
              y="14"
              width="22"
              height="18"
              rx="4"
            />
            <rect
              className={styles.hole}
              x={-2 + i * 38}
              y="268"
              width="22"
              height="18"
              rx="4"
            />
          </g>
        ))}

        {/* Frames: left neighbour, centre (title), right neighbour */}
        <rect
          className={styles.frameGrass}
          x="-100"
          y="52"
          width="144"
          height="196"
          rx="6"
        />
        <rect
          className={styles.frameMain}
          x="60"
          y="52"
          width="280"
          height="196"
          rx="6"
        />
        <rect
          className={styles.frameRed}
          x="356"
          y="52"
          width="144"
          height="196"
          rx="6"
        />
      </svg>
      <span className={styles.label}>{title}</span>
    </TileLink>
  )
}