import Link from 'next/link'
import { PRICING_STEPS, PRICING_INCLUDES } from '@/lib/data'
import s from '@/styles/page.module.css'
import styles from './page.module.css'

export const metadata = { title: 'First Steps to Prices — Designer Glass Melbourne' }

export default function PricingPage() {
  return (
    <>
      <div className={s.pageHeader}>
        <span className={s.label}>Transparent & Affordable</span>
        <h1>First Steps to Prices</h1>
        <p>Custom glass art at prices that might surprise you. Every piece is bespoke — here&apos;s how we make pricing simple.</p>
      </div>
      <section className={s.section}>
        <div className={s.container}>
          <div className={styles.grid}>
            {/* Left: steps */}
            <div>
              <span className="label">How Pricing Works</span>
              <h2 className={styles.h2}>Getting your free estimate</h2>
              <div className={styles.divider} />
              <p className={styles.intro}>
                Every piece is unique, so pricing depends on size, complexity, and the materials chosen. But the process to find out is simple — and there&apos;s no obligation at any stage.
              </p>
              <div className={styles.steps}>
                {PRICING_STEPS.map((step, i) => (
                  <div key={i} className={styles.step}>
                    <div className={styles.stepNum}>{step.num}</div>
                    <div>
                      <div className={styles.stepTitle}>{step.title}</div>
                      <p className={styles.stepDesc}>{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: callout + includes */}
            <div>
              <div className={styles.callout}>
                <span className={styles.badge}>Free &amp; No Obligation</span>
                <h3 className={styles.calloutTitle}>Get Your Free Cost Estimate</h3>
                <p>Ready to transform your space? We&apos;re here to help bring your vision to life — at a price that works for you.</p>
                <Link href="/contact" className={`btn btnPrimary ${styles.calloutBtn}`}>Request a Quote</Link>
              </div>

              <div className={styles.includes}>
                <h3 className={styles.includesTitle}>What&apos;s included</h3>
                {PRICING_INCLUDES.map((item, i) => (
                  <div key={i} className={styles.includeItem}>
                    <span className={styles.check}>✓</span>
                    <div>
                      <div className={styles.includeTitle}>{item.title}</div>
                      <div className={styles.includeDesc}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
