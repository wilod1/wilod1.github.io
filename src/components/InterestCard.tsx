import { useState } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import styles from './InterestCard.module.css'

interface InterestCardProps {
  to: string // where the card links, e.g. /interests/film
  title: string // label under the image
  image?: string // photo URL; ignored if children are given
  children?: ReactNode // a hand-built illustration (e.g. <FilmStrip />) instead of a photo
}

// Image card: picture on top, label underneath.
// If the photo file is missing, the card still works and shows plain sky blue.
export default function InterestCard({
  to,
  title,
  image,
  children,
}: InterestCardProps) {
  const [photoFailed, setPhotoFailed] = useState(false)

  return (
    <Link to={to} className={styles.card}>
      <div className={styles.art}>
        {children ??
          (image && !photoFailed && (
            <img
              className={styles.photo}
              src={image}
              alt=""
              loading="lazy"
              onError={() => setPhotoFailed(true)}
            />
          ))}
      </div>
      <span className={styles.label}>{title}</span>
    </Link>
  )
}