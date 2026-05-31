import Link from 'next/link'
import { REPAIR_SERVICES } from '@/lib/data'
import s from '@/styles/page.module.css'
import styles from './page.module.css'

export const metadata = { title: 'Repair, Replicate, Replace — Designer Glass Melbourne' }

export default function RepairPage() {
  return (
    <>
      <div className={s.pageHeader}>
        <span className={s.label}>Restoration Services</span>
        <h1>Repair, Replicate, Replace</h1>
        <p>Breathing new life into damaged or tired glass art — with the same craftsmanship as our original commissions.</p>
      </div>
      <section className={s.section}>
        <div className={s.container}>
          <div className={styles.grid}>
            {REPAIR_SERVICES.map((svc, i) => (
              <div key={i} className={styles.card}>
                <div className={styles.imgWrap}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={svc.img} alt={svc.title} loading="lazy" />
                </div>
                <div className={styles.body}>
                  <h2 className={styles.title}>{svc.title}</h2>
                  <p className={styles.desc}>{svc.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.heritage}>
            <span className="label">Heritage &amp; Modern</span>
            <h2 className={styles.heritageTitle}>Preserving beauty for future generations</h2>
            <p>Our modern techniques are particularly effective for heritage restorations — matching period styles while offering greater durability and building code compliance. From Art Deco homes to heritage churches, we&apos;ve worked with them all.</p>
            <Link href="/contact" className="btn btnPrimary">Discuss Your Restoration</Link>
          </div>
        </div>
      </section>
    </>
  )
}
