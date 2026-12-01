import { NavLink } from 'react-router-dom'
import { SITE_NAME, navItems } from '../config/site'
import styles from './NavBar.module.css'

export default function NavBar() {
  return (
    <header className={styles.header}>
      <NavLink to="/" className={styles.brand}>
        {SITE_NAME}
      </NavLink>
      <nav aria-label="Main">
        <ul className={styles.list}>
          {navItems.map(({ label, path }) => (
            <li key={path}>
              <NavLink
                to={path}
                end={path === '/'}
                className={({ isActive }) =>
                  isActive ? `${styles.link} ${styles.active}` : styles.link
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
