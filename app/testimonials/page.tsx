import Link from 'next/link'
import { TESTIMONIALS } from '@/lib/data'
import s from '@/styles/page.module.css'
import styles from './page.module.css'

export const metadata = { title: 'Testimonials — Designer Glass Melbourne' }

export default function TestimonialsPage() {
  return (
    <>
      <div className={s.pageHeader}>
        <span className={s.label}>Happy Clients</span>
        <h1>Testimonials</h1>
        <p>Hear what our clients say about the experience of commissioning custom glass art.</p>
      </div>
      <section className={s.section}>
        <div className={s.container}>
          <div className={styles.grid}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className={styles.card}>
                <div className={styles.stars}>★★★★★</div>
                <p className={styles.quote}>&ldquo;{t.quote}&rdquo;</p>
                <div className={styles.author}>{t.author}</div>
                <div className={styles.location}>{t.location}</div>
              </div>
            ))}
          </div>
          <div className={styles.action}>
            <Link href="/contact" className="btn btnPrimary">Commission Your Own Piece</Link>
          </div>
        </div>
      </section>
    </>
  )
}
