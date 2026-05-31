'use client'
import { useState } from 'react'
import { SITE, SERVICE_OPTIONS } from '@/lib/data'
import s from '@/styles/page.module.css'
import styles from './page.module.css'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <div className={s.pageHeader}>
        <span className={s.label}>Let&apos;s Talk</span>
        <h1>Contact Us</h1>
        <p>Send us your measurements and design ideas — we&apos;ll get back to you with a free, no-obligation estimate.</p>
      </div>
      <section className={s.section}>
        <div className={s.container}>
          <div className={styles.grid}>

            {/* Info */}
            <div className={styles.info}>
              <div>
                <span className="label">Get in Touch</span>
                <h2 className={styles.h2}>We&apos;d love to hear from you</h2>
                <div className={styles.divider} />
                <p className={styles.lead}>Whether you have a clear vision or just a rough idea, we&apos;re here to help. Every project starts with a conversation.</p>
              </div>
              <div className={styles.items}>
                {[
                  { icon: '📧', title: 'Email Us', value: <a href={`mailto:${SITE.email}`}>{SITE.email}</a> },
                  { icon: '📞', title: SITE.phone.alethea.label, value: <a href={SITE.phone.alethea.href}>{SITE.phone.alethea.number}</a> },
                  { icon: '📞', title: SITE.phone.amethyst.label, value: <a href={SITE.phone.amethyst.href}>{SITE.phone.amethyst.number}</a> },
                  { icon: '📍', title: 'Studio Location', value: SITE.address },
                  { icon: '📸', title: 'Follow Our Work', value: (
                    <div className={styles.socialLinks}>
                      <a href={SITE.social.instagram} target="_blank" rel="noopener">Instagram</a>
                      <a href={SITE.social.facebook}  target="_blank" rel="noopener">Facebook</a>
                    </div>
                  )},
                ].map((item, i) => (
                  <div key={i} className={styles.contactItem}>
                    <div className={styles.contactIcon}>{item.icon}</div>
                    <div>
                      <div className={styles.contactTitle}>{item.title}</div>
                      <div className={styles.contactValue}>{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className={styles.formWrap}>
              <h3 className={styles.formTitle}>Request a Free Estimate</h3>
              {submitted ? (
                <div className={styles.success}>
                  <div className={styles.successIcon}>✅</div>
                  <h3>Thank you!</h3>
                  <p>We&apos;ve received your enquiry and will be in touch within 1–2 business days with your free estimate.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label className={styles.label} htmlFor="fname">First Name *</label>
                      <input className={styles.input} id="fname" name="fname" type="text" required placeholder="Jane" />
                    </div>
                    <div className={styles.formGroup}>
                      <label className={styles.label} htmlFor="lname">Last Name *</label>
                      <input className={styles.input} id="lname" name="lname" type="text" required placeholder="Smith" />
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label} htmlFor="email">Email Address *</label>
                    <input className={styles.input} id="email" name="email" type="email" required placeholder="jane@example.com" />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label} htmlFor="phone">Phone Number</label>
                    <input className={styles.input} id="phone" name="phone" type="tel" placeholder="04xx xxx xxx" />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label} htmlFor="service">What are you interested in? *</label>
                    <select className={styles.select} id="service" name="service" required>
                      <option value="">— Select a service —</option>
                      {SERVICE_OPTIONS.map(opt => <option key={opt}>{opt}</option>)}
                    </select>
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label} htmlFor="message">Tell us about your project *</label>
                    <textarea
                      className={styles.textarea}
                      id="message"
                      name="message"
                      required
                      placeholder="Share your measurements, design ideas, or any inspiration you have. The more detail the better!"
                    />
                  </div>
                  <button type="submit" className={`btn btnPrimary ${styles.submitBtn}`}>Send My Enquiry</button>
                  <p className={styles.formNote}>No obligation. We&apos;ll respond within 1–2 business days.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
