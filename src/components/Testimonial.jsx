import useInView from '../hooks/useInView'
import styles from './Testimonial.module.css'
import tav1   from '../assets/tav1.jpg'
import tav2   from '../assets/tav2.jpg'
import tav3   from '../assets/tav3.jpg'
import tav4   from '../assets/tav4.jpg'
import author from '../assets/author.jpg'

const floatingAvatars = [
  { src: tav1, style: { top: '8%',  left: '2%'  } },
  { src: tav2, style: { top: '55%', left: '0%'  } },
  { src: tav3, style: { top: '8%',  right: '2%' } },
  { src: tav4, style: { top: '62%', right: '0%' } },
]

export default function Testimonial() {
  const [ref, inView] = useInView()

  return (
    <section className={styles.section}>
      <div
        ref={ref}
        className={`${styles.container} ${inView ? styles.visible : ''}`}
      >
        {floatingAvatars.map((av, i) => (
          <img
            key={i}
            src={av.src}
            alt=""
            aria-hidden="true"
            className={styles.floatAvatar}
            style={{ ...av.style, '--i': i }}
          />
        ))}

        <p className={styles.label}>What our customer<br />says <span className={styles.labelAccent}>About Us</span></p>

        <blockquote className={styles.quote}>
          <span className={styles.quoteMark}>"</span>
          Benerum will prove the most reliable and effective solution that you
          can use while doing your business. They always have 100% assurance of
          the best quality. They always have the best tools and solutions for any
          problem in the industry and can do better business to satisfy your
          needs and requirements.
          <span className={styles.quoteMark}>"</span>
        </blockquote>

        <div className={styles.authorRow}>
          <img src={author} alt="Michael Thompson" className={styles.authorImg} />
          <div>
            <p className={styles.authorName}>Michael Thompson</p>
            <p className={styles.authorRole}>CEO, TechVentures</p>
          </div>
        </div>
      </div>
    </section>
  )
}
