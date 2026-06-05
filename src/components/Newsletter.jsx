import { useState } from 'react'
import useInView from '../hooks/useInView'
import styles from './Newsletter.module.css'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [sent, setSent]   = useState(false)
  const [ref, inView]     = useInView()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email.trim()) { setSent(true); setEmail('') }
  }

  return (
    <section className={styles.section}>
      <div className={styles.blobLeft}  aria-hidden="true" />
      <div className={styles.blobRight} aria-hidden="true" />

      <div
        ref={ref}
        className={`${styles.container} ${inView ? styles.visible : ''}`}
      >
        <h2 className={styles.heading}>
          Subscribe to<br />our <span className={styles.headingAccent}>newsletter</span>
        </h2>
        <p className={styles.sub}>
          The latest news, tips, and inspiration delivered right to your inbox.
        </p>

        {sent ? (
          <p className={styles.thanks}>Thanks for subscribing! 🎉</p>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.input}
              required
              aria-label="Email address"
            />
            <button type="submit" className={styles.btn}>
              Learn More
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
