'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { HERO_SLIDES } from '@/lib/data'
import styles from './Hero.module.css'

export default function Hero() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % HERO_SLIDES.length), 4000)
    return () => clearInterval(t)
  }, [])

  return (
    <section className={styles.hero} aria-label="Hero section">
      <div className={styles.content}>
        <div className={styles.eyebrow}>Melbourne&apos;s Custom Glass Artists</div>
        <h1 className={styles.title}>
          Transforming<br />spaces,<br /><em>improving</em> views
        </h1>
        <p className={styles.subtitle}>
          Glass art created by local artists — inspired by you. Custom decorative glass for homes, businesses, and places of worship.
        </p>
        <div className={styles.actions}>
          <Link href="/contact" className="btn btnPrimary">Get a Free Quote</Link>
          <Link href="/portfolio" className="btn btnWhite">View Portfolio</Link>
        </div>
        <div className={styles.trust}>
          <div><div className={styles.statNum}>10yr</div><div className={styles.statLabel}>Limited warranty</div></div>
          <div><div className={styles.statNum}>4+</div><div className={styles.statLabel}>Years of custom work</div></div>
          <div><div className={styles.statNum}>100%</div><div className={styles.statLabel}>Bespoke designs</div></div>
        </div>
      </div>

      <div className={styles.gallery} aria-hidden="true">
        {HERO_SLIDES.map((slide, i) => (
          <div key={i} className={`${styles.slide} ${i === current ? styles.slideActive : ''}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={slide.src} alt={slide.alt} />
            <div className={styles.slideOverlay} />
          </div>
        ))}
      </div>
    </section>
  )
}
