import TileGrid from '../components/TileGrid'
import { projects } from '../config/site'

export default function Projects() {
  return (
    <section className="page">
      <h1>Projects</h1>
      <TileGrid basePath="/projects" items={projects} />
    </section>
  )
}
