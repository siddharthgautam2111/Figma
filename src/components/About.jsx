import useInView from '../hooks/useInView'
import styles from './About.module.css'
import about1 from '../assets/about1.jpg'
import about2 from '../assets/about2.jpg'

function AboutBlock({ img, imgAlt, heading, body, cta, reverse }) {
  const [ref, inView] = useInView()

  return (
    <div
      ref={ref}
      className={`${styles.block} ${reverse ? styles.blockReverse : ''} ${inView ? styles.blockVisible : ''}`}
    >
      <div className={`${styles.textSide} ${inView ? styles.textVisible : ''}`}>
        <div className={styles.triangle} aria-hidden="true" />
        <h2 className={styles.heading} dangerouslySetInnerHTML={{ __html: heading }} />
        <p className={styles.body}>{body}</p>
        <a href="#" className={styles.readMore}>{cta}</a>
      </div>
      <div className={`${styles.imageSide} ${inView ? styles.imageVisible : ''}`}>
        <div className={styles.imgWrapper}>
          <img src={img} alt={imgAlt} className={styles.img} />
          <div className={styles.imgOverlay} aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section className={styles.about}>
      <div className={styles.container}>
        <AboutBlock
          img={about1}
          imgAlt="Team collaboration"
          heading='Tomorrow should<br/>be <span style="color:#f4a0a0;font-style:italic">better</span> than today'
          body="We pursue a mindset shaped around collaboration and open dialogue. Together, we help teams fully realize your vision and craft today's possible."
          cta="Read more"
        />
        <AboutBlock
          img={about2}
          imgAlt="People working"
          heading='See how we can<br/><span style="color:var(--color-accent-purple);font-style:italic">help you progress</span>'
          body="We help organisations to get to their intended goals with a high-performance creative digital team ready to support every step of your journey."
          cta="Find out"
          reverse
        />
      </div>

      <svg className={styles.wave} viewBox="0 0 400 120" fill="none" aria-hidden="true">
        <path d="M0,60 C80,10 160,110 240,60 S360,10 400,60" stroke="#f4a0a0" strokeWidth="2" fill="none"
          className={styles.wavePath}/>
      </svg>
    </section>
  )
}
