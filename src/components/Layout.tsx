import { Outlet } from 'react-router-dom'
import NavBar from './NavBar'

// Shared shell: nav bar on top, current page below.
export default function Layout() {
  return (
    <>
      <NavBar />
      <main>
        <Outlet />
      </main>
    </>
  )
}
