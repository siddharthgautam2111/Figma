import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'

const links = ['Blog', 'Help', 'Agency', 'Contact', 'FAQ']

export default function Navbar() {
  const [open, setOpen]       = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.navScrolled : ''}`}>
      <div className={styles.inner}>
        <span className={styles.logo}>Benersum</span>

        <ul className={`${styles.links} ${open ? styles.linksOpen : ''}`}>
          {links.map((l, i) => (
            <li key={l} style={{ '--i': i }}>
              <a href="#" className={styles.link}>{l}</a>
            </li>
          ))}
        </ul>

        <button
          className={styles.burger}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className={`${styles.bar} ${open ? styles.barTop : ''}`} />
          <span className={`${styles.bar} ${open ? styles.barMid : ''}`} />
          <span className={`${styles.bar} ${open ? styles.barBot : ''}`} />
        </button>
      </div>
    </nav>
  )
}
