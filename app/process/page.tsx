import Link from 'next/link'
import { PROCESS_STEPS } from '@/lib/data'
import s from '@/styles/page.module.css'
import styles from './page.module.css'

export const metadata = { title: 'Our Unique Process — Designer Glass Melbourne' }

export default function ProcessPage() {
  return (
    <>
      <div className={s.pageHeader}>
        <span className={s.label}>How We Work</span>
        <h1>Our Unique Process</h1>
        <p>Modern techniques that offer greater flexibility, a smaller carbon footprint, and faster turnaround than traditional stained glass.</p>
      </div>
      <section className={s.section}>
        <div className={s.container}>
          <div className={styles.steps}>
            {PROCESS_STEPS.map((step, i) => (
              <div key={i} className={`${styles.block} ${step.reverse ? styles.reverse : ''}`}>
                <div className={styles.copy}>
                  <div className={styles.num}>{step.num}</div>
                  <span className="label">{step.label}</span>
                  <h2 className={styles.title}>{step.title}</h2>
                  <div className={styles.divider} />
                  {step.body.map((para, j) => (
                    <p key={j} dangerouslySetInnerHTML={{ __html: para }} className={styles.para} />
                  ))}
                </div>
                <div className={styles.imgWrap}>
                  <div className={styles.img}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={step.img} alt={step.imgAlt} loading="lazy" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className={s.cta}>
        <div className={s.container}>
          <h2>Ready to start your commission?</h2>
          <p>Get in touch for your free, no-obligation cost estimate.</p>
          <Link href="/contact" className="btn btnPrimary">Get a Free Quote</Link>
        </div>
      </section>
    </>
  )
}
