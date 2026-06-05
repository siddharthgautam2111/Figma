import { useEffect, useRef } from 'react'
import styles from './Hero.module.css'

import hero1 from '../assets/hero1.jpg'
import hero2 from '../assets/hero2.jpg'
import hero3 from '../assets/hero3.jpg'
import hero4 from '../assets/hero4.jpg'
import hero5 from '../assets/hero5.jpg'

const avatars = [hero1, hero2, hero3, hero4, hero5]

export default function Hero() {
  const blobRef = useRef(null)

  // subtle parallax on blobs
  useEffect(() => {
    const onMove = (e) => {
      if (!blobRef.current) return
      const x = (e.clientX / window.innerWidth  - 0.5) * 30
      const y = (e.clientY / window.innerHeight - 0.5) * 30
      blobRef.current.style.transform = `translate(${x}px, ${y}px)`
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section className={styles.hero}>
      <div className={styles.blobPurple} ref={blobRef} aria-hidden="true" />
      <div className={styles.blobPink} aria-hidden="true" />
      <div className={styles.blobGreen} aria-hidden="true" />

      <div className={styles.container}>
        <p className={styles.eyebrow}>Welcome to Benersum</p>

        <h1 className={styles.heading}>
          The thinkers and doers were{' '}
          <span className={styles.highlight}>changing</span>
          <br />the <span className={styles.highlightPink}>status</span> Quo with
        </h1>

        <p className={styles.sub}>
          We combine strategic vision with creative execution to help you build
          websites that perform, inspire, and truly stand out.
        </p>

        <div className={styles.avatarRow}>
          {avatars.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`team member ${i + 1}`}
              className={styles.avatar}
              style={{ '--i': i }}
            />
          ))}
          <span className={styles.avatarLabel}>50+ happy clients</span>
        </div>
      </div>
    </section>
  )
}
