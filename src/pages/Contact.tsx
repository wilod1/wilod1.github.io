import { useState } from 'react'
import HomeScene from '../components/HomeScene'
import GlassPanel from '../components/projects/GlassPanel'
import { contact } from '../config/contact'
import styles from './Contact.module.css'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard blocked: the address is still shown and clickable, so nothing is lost.
    }
  }

  const links = contact.links.filter((link) => link.href)

  return (
    <section>
      {/* Same hills and sky as the other pages, without the doghouse. */}
      <div className={styles.backdrop} aria-hidden="true">
        <HomeScene showDoghouse={false} />
      </div>

      <div className={styles.content}>
        <GlassPanel>
          <div className={styles.body}>
            <h1 className={`${styles.title} fontChelsea`}>Get in touch</h1>
            <p className={styles.intro}>{contact.intro}</p>

            <div className={styles.row}>
              <span className={`${styles.label} fontChelsea`}>Email</span>
              <a className={`${styles.email} fontChelsea`} href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
              <button
                type="button"
                className={`${styles.secondary} fontChelsea`}
                onClick={copyEmail}
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
              <span className={styles.visuallyHidden} aria-live="polite">
                {copied ? 'Email address copied' : ''}
              </span>
            </div>

            <div className={styles.row}>
              <span className={`${styles.label} fontChelsea`}>Resume</span>
              <a
                className={`${styles.primary} fontChelsea`}
                href={`${import.meta.env.BASE_URL}${contact.resume.href}`}
                download
              >
                {contact.resume.label}
              </a>
              <span className={`${styles.note} fontChelsea`}>{contact.resume.note}</span>
            </div>

            {links.length > 0 && (
              <div className={styles.row}>
                <span className={`${styles.label} fontChelsea`}>Elsewhere</span>
                <ul className={styles.links}>
                  {links.map((link) => (
                    <li key={link.label}>
                      <a
                        className={`${styles.secondary} fontChelsea`}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {contact.location && (
              <p className={`${styles.location} fontChelsea`}>Based in {contact.location}</p>
            )}
          </div>
        </GlassPanel>
      </div>
    </section>
  )
}