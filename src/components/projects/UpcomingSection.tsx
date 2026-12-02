import type { UpcomingProject } from '../../config/projects'
import GlassPanel from './GlassPanel'
import styles from './Glass.module.css'

// A placeholder panel for a project that is not built yet.
// When it is ready, move its entry from `upcoming` to `projects` in config/projects.ts,
// or give it its own component (e.g. the synth) in place of this one in Projects.tsx.
export default function UpcomingSection({
  project,
  number,
}: {
  project: UpcomingProject
  number: number
}) {
  return (
    <GlassPanel>
      <article className={styles.body} aria-labelledby={project.id}>
        <header className={styles.header}>
          <span className={styles.number} aria-hidden="true">
            {String(number).padStart(2, '0')}
          </span>
          <div>
            <p className={styles.kicker}>{project.kicker}</p>
            <h2 id={project.id} className={`${styles.title} fontChelsea`}>
              {project.title}
            </h2>
          </div>
        </header>
        <div className={styles.soon}>
          <span className={styles.tape}>Coming soon</span>
          <p>{project.blurb}</p>
        </div>
      </article>
    </GlassPanel>
  )
}