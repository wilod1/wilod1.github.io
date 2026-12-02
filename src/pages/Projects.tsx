import HomeScene from '../components/HomeScene'
import ProjectSection from '../components/projects/ProjectSection'
import UpcomingSection from '../components/projects/UpcomingSection'
import { projects, upcoming } from '../config/projects'
import styles from './Projects.module.css'

// One long scroll, in order: the finished projects, then the ones still to build.
export default function Projects() {
  return (
    <section>
      {/* Same hills and sky as the home page, without the doghouse. */}
      <div className={styles.backdrop} aria-hidden="true">
        <HomeScene showDoghouse={false} />
      </div>

      <div className={styles.content}>
        <h1 className={styles.visuallyHidden}>Projects</h1>
        {projects.map((project, index) => (
          <ProjectSection
            key={project.id}
            project={project}
            number={index + 1}
          />
        ))}
        {upcoming.map((project, index) => (
          <UpcomingSection
            key={project.id}
            project={project}
            number={projects.length + index + 1}
          />
        ))}
      </div>
    </section>
  )
}