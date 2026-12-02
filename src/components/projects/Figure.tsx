import { useState } from 'react'
import type { MediaItem } from '../../config/projects'
import styles from './Glass.module.css'

// An image with a caption. If the file is missing, a hatched placeholder shows
// the path to add, so it is obvious what is still to do.
export default function Figure({
  item,
  browser = false,
}: {
  item: MediaItem
  browser?: boolean
}) {
  const [failed, setFailed] = useState(false)

  const picture = failed ? (
    <div className={styles.placeholder}>
      <span>Add image</span>
      <code>public/{item.src}</code>
    </div>
  ) : (
    <img
      className={styles.image}
      src={`${import.meta.env.BASE_URL}${item.src}`}
      alt={item.alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )

  return (
    <figure className={styles.figure}>
      {browser ? (
        <div className={styles.browser}>
          <div className={styles.browserBar} aria-hidden="true">
            <i />
            <i />
            <i />
            <span />
          </div>
          {picture}
        </div>
      ) : (
        <div className={styles.plain}>{picture}</div>
      )}
      {item.caption && <figcaption>{item.caption}</figcaption>}
    </figure>
  )
}