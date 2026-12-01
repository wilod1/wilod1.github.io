import TileLink from './TileLink'
import styles from './Tiles.module.css'

// The whole tile is a bookshelf: wooden frame, two shelves of books, and the title on a pill.

type BookColour =
  'red' | 'redDark' | 'skyDeep' | 'sky' | 'cloud' | 'grass' | 'ink'

interface BookSpec {
  w: number // width of the spine
  h: number // height of the book
  colour: BookColour
}

// Shelf surfaces (y of the top of each plank). Books stand on these.
const TOP_SHELF = 134
const LOWER_SHELF = 262

// Put books side by side, starting at startX.
function layout(books: BookSpec[], startX: number) {
  let x = startX
  return books.map((book) => {
    const placed = { ...book, x }
    x += book.w
    return placed
  })
}

// Edit these lists to change the books: width, height and colour of each spine.
const topRow = layout(
  [
    { w: 24, h: 88, colour: 'red' },
    { w: 18, h: 100, colour: 'skyDeep' },
    { w: 28, h: 76, colour: 'cloud' },
    { w: 20, h: 96, colour: 'grass' },
    { w: 26, h: 84, colour: 'ink' },
    { w: 16, h: 102, colour: 'redDark' },
    { w: 30, h: 70, colour: 'sky' },
    { w: 22, h: 92, colour: 'red' },
    { w: 24, h: 98, colour: 'cloud' },
    { w: 20, h: 80, colour: 'skyDeep' },
    { w: 18, h: 104, colour: 'grass' },
    { w: 26, h: 74, colour: 'ink' },
    { w: 22, h: 90, colour: 'red' },
    { w: 18, h: 86, colour: 'sky' },
  ],
  24,
)

const lowerRow = layout(
  [
    { w: 26, h: 84, colour: 'skyDeep' },
    { w: 20, h: 92, colour: 'cloud' },
    { w: 16, h: 70, colour: 'red' },
    { w: 28, h: 96, colour: 'sky' },
    { w: 22, h: 78, colour: 'grass' },
    { w: 18, h: 88, colour: 'redDark' },
    { w: 24, h: 72, colour: 'cloud' },
    { w: 20, h: 90, colour: 'ink' },
  ],
  24,
)

// A short stack of books lying flat on the lower shelf.
const flatBooks = [
  { x: 228, y: 242, w: 120, h: 20, colour: 'red' },
  { x: 238, y: 224, w: 102, h: 18, colour: 'cloud' },
  { x: 232, y: 208, w: 112, h: 16, colour: 'skyDeep' },
] as const

function Book({
  x,
  w,
  h,
  colour,
  base,
}: BookSpec & { x: number; base: number }) {
  const top = base - h
  return (
    <g>
      <rect
        className={`${styles.book} ${styles[colour]}`}
        x={x}
        y={top}
        width={w}
        height={h}
        rx="2"
      />
      {/* Two lighter bands across the spine */}
      <rect className={styles.band} x={x} y={top + 10} width={w} height="4" />
      <rect className={styles.band} x={x} y={base - 16} width={w} height="4" />
    </g>
  )
}

export default function BookshelfTile({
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
        <rect className={styles.back} width="400" height="300" />

        {/* Top shelf, with the last book leaning on its neighbour */}
        {topRow.map((book) => (
          <Book key={book.x} {...book} base={TOP_SHELF} />
        ))}
        <g transform={`rotate(8 358 ${TOP_SHELF})`}>
          <Book x={340} w={18} h={92} colour="redDark" base={TOP_SHELF} />
        </g>

        {/* Lower shelf: upright books, then a flat stack */}
        {lowerRow.map((book) => (
          <Book key={book.x} {...book} base={LOWER_SHELF} />
        ))}
        {flatBooks.map((book) => (
          <rect
            key={book.y}
            className={`${styles.book} ${styles[book.colour]}`}
            x={book.x}
            y={book.y}
            width={book.w}
            height={book.h}
            rx="2"
          />
        ))}

        {/* Wooden frame and planks, drawn over the books' edges */}
        <rect className={styles.wood} x="0" y="0" width="400" height="14" />
        <rect className={styles.wood} x="0" y="0" width="16" height="300" />
        <rect className={styles.wood} x="384" y="0" width="16" height="300" />
        <rect className={styles.wood} x="0" y="134" width="400" height="16" />
        <rect className={styles.wood} x="0" y="262" width="400" height="38" />
      </svg>
      <span className={styles.label}>
        <span className={styles.pill}>{title}</span>
      </span>
    </TileLink>
  )
}