import styles from './FilmStrip.module.css'

// Hand-built film strip for the Film card: a tilted strip of film with sprocket holes
// and four little frames in the site colours. Fills whatever box it is placed in.
const holeIndexes = Array.from({ length: 15 }, (_, i) => i)

export default function FilmStrip() {
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g transform="rotate(-8 200 150)">
        <rect
          className={styles.strip}
          x="-60"
          y="62"
          width="520"
          height="176"
          rx="8"
        />

        {/* Sprocket holes along the top and bottom edges */}
        {holeIndexes.map((i) => (
          <g key={i}>
            <rect
              className={styles.hole}
              x={-52 + i * 36}
              y="72"
              width="20"
              height="14"
              rx="3"
            />
            <rect
              className={styles.hole}
              x={-52 + i * 36}
              y="214"
              width="20"
              height="14"
              rx="3"
            />
          </g>
        ))}

        {/* Frame 1: grass */}
        <rect
          className={styles.grass}
          x="-30"
          y="98"
          width="112"
          height="104"
          rx="4"
        />

        {/* Frame 2: sky with a cloud */}
        <rect
          className={styles.sky}
          x="94"
          y="98"
          width="112"
          height="104"
          rx="4"
        />
        <g className={styles.white}>
          <circle cx="134" cy="152" r="16" />
          <circle cx="156" cy="142" r="21" />
          <circle cx="178" cy="153" r="15" />
          <rect x="122" y="150" width="68" height="18" rx="9" />
        </g>

        {/* Frame 3: red with a play button */}
        <rect
          className={styles.red}
          x="218"
          y="98"
          width="112"
          height="104"
          rx="4"
        />
        <polygon className={styles.white} points="253,124 253,176 299,150" />

        {/* Frame 4: sky with a moon */}
        <rect
          className={styles.skyDeep}
          x="342"
          y="98"
          width="112"
          height="104"
          rx="4"
        />
        <circle className={styles.white} cx="392" cy="150" r="22" />
      </g>
    </svg>
  )
}