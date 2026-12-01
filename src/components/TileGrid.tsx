import { Link } from 'react-router-dom'
import type { SubPageInfo } from '../config/site'
import styles from './TileGrid.module.css'

interface TileGridProps {
  basePath: string // e.g. '/interests'
  items: SubPageInfo[]
}

// Grid of tiles, each linking to basePath/slug. Used by Interests and Projects.
export default function TileGrid({ basePath, items }: TileGridProps) {
  return (
    <ul className={styles.grid}>
      {items.map(({ slug, title }) => (
        <li key={slug}>
          <Link to={`${basePath}/${slug}`} className={styles.tile}>
            {title}
          </Link>
        </li>
      ))}
    </ul>
  )
}
