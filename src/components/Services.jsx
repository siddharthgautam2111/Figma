import { useState } from 'react'
import useInView from '../hooks/useInView'
import styles from './Services.module.css'

const services = [
  {
    title: 'Collaborative & partnership',
    desc: 'We work closely with your team to align strategy with creative execution.',
  },
  {
    title: 'We talk about our weight',
    desc: 'Transparent communication is at the core of everything we do.',
  },
  {
    title: 'Piloting digital confidence',
    desc: 'Helping you navigate the digital landscape with clarity and conviction.',
  },
]

const leftItems = [
  'Offer of unique Internet content',
  'Exchange 23.90 EUR digital opportunities',
  'Fully impact analysis and digital',
]

export default function Services() {
  const [titleRef, titleVisible] = useInView()
  const [listRef,  listVisible]  = useInView()
  const [open, setOpen] = useState(null)

  return (
    <section className={styles.services}>
      <div className={styles.container}>

        <div
          ref={titleRef}
          className={`${styles.titleRow} ${titleVisible ? styles.titleVisible : ''}`}
        >
          <h2 className={styles.heading}>
            What we <span className={styles.accent}>can</span>
            <br /><span className={styles.accentPink}>offer</span> you!
          </h2>
        </div>

        <div className={styles.grid}>
          <ul
            ref={listRef}
            className={`${styles.leftCol} ${listVisible ? styles.leftVisible : ''}`}
          >
            {leftItems.map((item, i) => (
              <li key={i} className={styles.leftItem} style={{ '--i': i }}>
                <span className={styles.dot} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <ul className={styles.rightCol}>
            {services.map((s, i) => {
              const [rowRef, rowVisible] = useInViewRow(i)
              return (
                <ServiceRow
                  key={i}
                  index={i}
                  service={s}
                  open={open === i}
                  onToggle={() => setOpen(open === i ? null : i)}
                  inView={rowVisible}
                  rowRef={rowRef}
                />
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

// small helper so we can call hooks in a stable way per row
function useInViewRow() {
  const [ref, inView] = useInView()
  return [ref, inView]
}

function ServiceRow({ service, open, onToggle, inView, rowRef }) {
  return (
    <li
      ref={rowRef}
      className={`${styles.serviceRow} ${open ? styles.serviceOpen : ''} ${inView ? styles.rowVisible : ''}`}
      onClick={onToggle}
    >
      <div className={styles.serviceText}>
        <h3 className={styles.serviceTitle}>{service.title}</h3>
        <p className={`${styles.serviceDesc} ${open ? styles.descOpen : ''}`}>
          {service.desc}
        </p>
      </div>
      <div className={`${styles.serviceIcon} ${open ? styles.iconRotate : ''}`} aria-hidden="true">
        ＋
      </div>
    </li>
  )
}
