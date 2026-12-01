
import { useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import styles from './UnderConstruction.module.css'

const TAPE_TEXT = 'UNDER CONSTRUCTION  •  '.repeat(12)

export default function UnderConstruction() {
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from

  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [soundError, setSoundError] = useState(false)

  async function toggleSound() {
    const audio = audioRef.current
    if (!audio) return

    if (playing) {
      audio.pause()
      setPlaying(false)
      return
    }

    try {
      await audio.play()
      setPlaying(true)
      setSoundError(false)
    } catch (error) {
      console.error('Construction audio playback failed:', error)
      setSoundError(true)
    }
  }

  return (
    <section className={styles.wrapper}>
      <div className={`${styles.tape} ${styles.tapeTop}`} aria-hidden="true">
        {TAPE_TEXT}
      </div>

      <div className={styles.content}>
        <h1>Under construction</h1>

        <p>
          {from ? (
            <>
              <code>{from}</code> isn&apos;t ready yet.
            </>
          ) : (
            'This page isn’t ready yet.'
          )}{' '}
          Hard hats are on.
        </p>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.button}
            onClick={toggleSound}
          >
            {playing ? 'Mute construction noise' : 'Enable construction noise'}
          </button>

          <Link to="/" className={styles.link}>
            Back to Home
          </Link>
        </div>

        {soundError && (
          <p role="alert" className={styles.error}>
            Couldn&apos;t play the sound file. Check that
            construction.wav exists in public/audio/.
          </p>
        )}

        <audio
          ref={audioRef}
          src={`${import.meta.env.BASE_URL}audio/construction.wav`}
          loop
          preload="auto"
          onEnded={() => setPlaying(false)}
          onPause={() => setPlaying(false)}
          onPlay={() => setPlaying(true)}
          onError={() => {
            setPlaying(false)
            setSoundError(true)
          }}
        />
      </div>

      <div className={`${styles.tape} ${styles.tapeBottom}`} aria-hidden="true">
        {TAPE_TEXT}
      </div>
    </section>
  )
}
