import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { underConstruction } from '../config/site'

// Matching is case-insensitive and ignores a trailing slash, because the router does too.
const normalise = (path: string) =>
  path.length > 1 ? path.replace(/\/+$/, '').toLowerCase() : path

// Layout route: renders the child page, or redirects if its path is on the list.
export default function ConstructionGate() {
  const { pathname } = useLocation()

  if (underConstruction.includes(normalise(pathname))) {
    return (
      <Navigate to="/under-construction" replace state={{ from: pathname }} />
    )
  }

  return <Outlet />
}
