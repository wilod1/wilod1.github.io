import type { Project } from '../../config/projects'
import Figure from './Figure'
import GlassPanel from './GlassPanel'
import styles from './Glass.module.css'

export default function ProjectSection({
  project,
  number,
}: {
  project: Project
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

        <ul className={styles.tags}>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className={styles.synopsis}>
          {project.synopsis.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {project.stats && (
          <dl className={styles.stats}>
            {project.stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div
          className={
            project.mediaStyle === 'browser'
              ? styles.mediaBrowser
              : styles.mediaFigures
          }
        >
          {project.media.map((item) => (
            <Figure
              key={item.src}
              item={item}
              browser={project.mediaStyle === 'browser'}
            />
          ))}
        </div>

        {project.links.length > 0 && (
          <div className={styles.links}>
            {project.links.map((link, index) =>
              link.href ? (
                <a
                  key={link.label}
                  className={`${index === 0 ? styles.primary : styles.secondary} fontChelsea`}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label}
                </a>
              ) : (
                <span key={link.label} className={`${styles.disabled} fontChelsea`}>
                  {link.label} (link to add)
                </span>
              ),
            )}
          </div>
        )}
      </article>
    </GlassPanel>
  )
}