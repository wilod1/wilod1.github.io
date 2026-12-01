import TileGrid from '../components/TileGrid'
import { interests } from '../config/site'

export default function Interests() {
  return (
    <section className="page">
      <h1>Interests</h1>
      <TileGrid basePath="/interests" items={interests} />
    </section>
  )
}
