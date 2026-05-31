'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { WORK_SLIDES } from '@/lib/data'
import styles from './WorkSlideshow.module.css'

export default function WorkSlideshow() {
  const [current, setCurrent] = useState(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const total = WORK_SLIDES.length

  const goTo = (n: number) => {
    setCurrent(((n % total) + total) % total)
    resetTimer()
  }
  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = setInterval(() => setCurrent(c => (c + 1) % total), 5000)
  }

  useEffect(() => {
    resetTimer()
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Touch / swipe
  const startX = useRef(0)
  const handleTouchStart = (e: React.TouchEvent) => { startX.current = e.touches[0].clientX }
  const handleTouchEnd   = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - startX.current
    if (Math.abs(dx) > 40) goTo(dx < 0 ? current + 1 : current - 1)
  }

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <span className="label">Our Work</span>
            <h2 className={styles.heading}>Recent commissions</h2>
          </div>
        </div>

        <div
          className={styles.slideshow}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {WORK_SLIDES.map((slide, i) => (
            <div key={i} className={`${styles.slide} ${i === current ? styles.active : ''}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.src}
                alt={slide.alt}
                style={{ objectPosition: slide.objectPosition }}
              />
              <div className={styles.info}>
                <span className={styles.caption}>{slide.caption}</span>
                <span className={styles.counter}>{String(i + 1).padStart(2,'0')} / {String(total).padStart(2,'0')}</span>
              </div>
            </div>
          ))}

          <button className={`${styles.arrow} ${styles.prev}`} onClick={() => goTo(current - 1)} aria-label="Previous slide">←</button>
          <button className={`${styles.arrow} ${styles.next}`} onClick={() => goTo(current + 1)} aria-label="Next slide">→</button>

          <div className={styles.dots}>
            {WORK_SLIDES.map((_, i) => (
              <button
                key={i}
                className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <Link href="/portfolio" className="btn btnSecondary" style={{ marginTop: '24px', display: 'inline-block' }}>
          View Full Portfolio
        </Link>
      </div>
    </section>
  )
}
