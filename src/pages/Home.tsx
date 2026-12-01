
import HomeScene from '../components/HomeScene'
import { SITE_NAME } from '../config/site'
import styles from './Home.module.css'

export default function Home() {
  return (
    <section className={styles.home}>
      <h1 className={`${styles.title} ${styles.fontChelsea}`}>
        Welcome to {SITE_NAME}
      </h1>

      <div className={styles.art}>
        <HomeScene />
      </div>
    </section>
  )
}
