import useInView from '../hooks/useInView'
import styles from './Footer.module.css'

const columns = [
  { title: 'Company',           links: ['Blog', 'Press', 'Events', 'Jobs'] },
  { title: 'Agency / Partners', links: ['Main Blog', 'Media Center', 'Resellers', 'Leadership'] },
  { title: 'Products',          links: ['Insights', 'Changes', 'Careers', 'Newsroom'] },
  { title: 'Social / Address',  links: ['[City, Country]', '[Email Address]', '[Phone Number]', '[Street Address]'] },
]

export default function Footer() {
  const [ref, inView] = useInView()

  return (
    <footer className={styles.footer}>
      <div
        ref={ref}
        className={`${styles.container} ${inView ? styles.visible : ''}`}
      >
        <div className={styles.grid}>
          {columns.map((col, ci) => (
            <div key={col.title} className={styles.col} style={{ '--ci': ci }}>
              <h4 className={styles.colTitle}>{col.title}</h4>
              <ul className={styles.colLinks}>
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className={styles.colLink}>{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>© {new Date().getFullYear()} Benersum. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
