'use client'
import { useState } from 'react'
import Link from 'next/link'
import { INSPIRATIONAL_IMAGES } from '@/lib/data'
import Lightbox from '@/components/Lightbox'
import s from '@/styles/page.module.css'
import styles from './page.module.css'

export default function InspirationalPage() {
  const [lightbox, setLightbox] = useState<string | null>(null)

  return (
    <>
      <div className={s.pageHeader}>
        <span className={s.label}>Ideas &amp; Inspiration</span>
        <h1>Inspirational Gallery</h1>
        <p>Spark your imagination — a curated collection of styles, techniques, and possibilities in decorative glass art.</p>
      </div>
      <section className={s.section}>
        <div className={s.container}>
          <p className={styles.intro}>
            See something you love? Screenshot it and send it to us along with your measurements — it&apos;s the perfect starting point for your own commission.
          </p>
          <div className={styles.masonry}>
            {INSPIRATIONAL_IMAGES.map((src, i) => (
              <div key={i} className={styles.item} onClick={() => setLightbox(src)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`Inspirational glass art ${i + 1}`} loading="lazy" />
              </div>
            ))}
          </div>
          <div className={styles.action}>
            <p>Found something you love? Let&apos;s make it yours.</p>
            <Link href="/contact" className="btn btnPrimary">Start a Conversation</Link>
          </div>
        </div>
      </section>

      {lightbox && (
        <Lightbox src={lightbox} alt="Inspirational glass art" onClose={() => setLightbox(null)} />
      )}
    </>
  )
}
