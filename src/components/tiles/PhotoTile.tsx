import { useState } from 'react'
import TileLink from './TileLink'
import styles from './Tiles.module.css'

interface PhotoTileProps {
  to: string
  title: string
  image: string // photo URL, shown faded behind the title
}

// Faded photo background with the title overlaid.
// If the photo file is missing, the tile still works and shows plain white behind the title.
export default function PhotoTile({ to, title, image }: PhotoTileProps) {
  const [photoFailed, setPhotoFailed] = useState(false)

  return (
    <TileLink to={to}>
      {!photoFailed && (
        <img
          className={styles.photo}
          src={image}
          alt=""
          loading="lazy"
          onError={() => setPhotoFailed(true)}
        />
      )}
      <span className={styles.label}>{title}</span>
    </TileLink>
  )
}