import type { ReactNode } from 'react'
import styles from './Glass.module.css'

// A sharp-cornered "liquid glass" square: blurred, translucent, with a bright edge.
export default function GlassPanel({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={`${styles.glass} ${className}`}>{children}</div>
}