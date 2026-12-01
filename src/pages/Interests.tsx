
import HomeScene from '../components/HomeScene'
import PhotoTile from '../components/tiles/PhotoTile'
import { interests } from '../config/site'
import styles from './Interests.module.css'

// Photos live in public/images/interests/<slug>.jpg
const photoFor = (slug: string) =>
  `${import.meta.env.BASE_URL}images/interests/${slug}.jpg`

export default function Interests() {
  return (
    <section>
      {/* Same hills and sky as the home page, without the doghouse. */}
      <div className={styles.backdrop} aria-hidden="true">
        <HomeScene showDoghouse={false} />
      </div>

      <div className={styles.content}>
        {/* Not shown on screen, but screen readers and search engines still get a page heading. */}
        <h1 className={styles.visuallyHidden}>Interests</h1>
        <ul className={styles.grid}>
          {interests.map(({ slug, title }) => (
            <li key={slug}>
              <PhotoTile
                to={`/interests/${slug}`}
                title={title}
                image={photoFor(slug)}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
