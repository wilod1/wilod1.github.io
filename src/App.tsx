import { Route, Routes } from 'react-router-dom'
import ConstructionGate from './components/ConstructionGate'
import Layout from './components/Layout'
import Blog from './pages/Blog'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Interests from './pages/Interests'
import NotFound from './pages/NotFound'
import Projects from './pages/Projects'
import SubPage from './pages/SubPage'
import UnderConstruction from './pages/UnderConstruction'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Outside the gate, so the redirect target is never itself redirected. */}
        <Route path="under-construction" element={<UnderConstruction />} />

        {/* Everything inside the gate redirects when its path is in underConstruction. */}
        <Route element={<ConstructionGate />}>
          <Route index element={<Home />} />
          <Route path="interests" element={<Interests />} />
          {/* Give a finished sub-page its own <Route> above the generic one, e.g. path="interests/film". */}
          <Route
            path="interests/:slug"
            element={<SubPage section="interests" />}
          />
          <Route path="projects" element={<Projects />} />
          <Route
            path="projects/:slug"
            element={<SubPage section="projects" />}
          />
          <Route path="contact" element={<Contact />} />
          <Route path="blog" element={<Blog />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>
    </Routes>
  )
}
