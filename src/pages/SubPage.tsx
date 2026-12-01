import { Link, useParams } from 'react-router-dom'
import { interests, projects } from '../config/site'

interface SubPageProps {
  section: 'interests' | 'projects'
}

const listFor = { interests, projects }

// Generic placeholder for every sub-page (/interests/film, /projects/divvy, ...).
// To build a real page: create its component and give it its own <Route> in App.tsx
// above the generic one, e.g. path="interests/film".
export default function SubPage({ section }: SubPageProps) {
  const { slug } = useParams()
  const info = listFor[section].find((item) => item.slug === slug)

  if (!info) {
    return (
      <section className="page">
        <h1>Page not found</h1>
        <p>
          <Link to={`/${section}`}>Back to {section}</Link>
        </p>
      </section>
    )
  }

  return (
    <section className="page">
      <h1>{info.title}</h1>
      <p>Content coming soon.</p>
      <p>
        <Link to={`/${section}`}>Back to {section}</Link>
      </p>
    </section>
  )
}
