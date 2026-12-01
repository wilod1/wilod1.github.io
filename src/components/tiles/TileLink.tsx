import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import styles from './Tiles.module.css'

// Shared shell for every Interests tile: the clickable, rounded, outlined box.
// Each tile type puts its own artwork and label inside.
export default function TileLink({
  to,
  children,
}: {
  to: string
  children: ReactNode
}) {
  return (
    <Link to={to} className={styles.tile}>
      {children}
    </Link>
  )
}