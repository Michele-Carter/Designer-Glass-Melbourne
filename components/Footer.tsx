import Link from 'next/link'
import { SITE } from '@/lib/data'
import styles from './Footer.module.css'

const NAV_COL = [
  { href: '/',          label: 'Home' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/process',   label: 'Our Process' },
  { href: '/artists',   label: 'Meet the Artists' },
]
const SERVICES_COL = [
  { href: '/pricing',  label: 'First Steps to Prices' },
  { href: '/repair',   label: 'Repair, Replicate, Replace' },
  { href: '/contact',  label: 'Get a Quote' },
]
const MORE_COL = [
  { href: '/testimonials',  label: 'Testimonials' },
  { href: '/inspirational', label: 'Inspirational Gallery' },
  { href: '/contact',       label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>

          {/* Brand */}
          <div>
            <div className={styles.brandName}>
              Designer <span>Glass</span> Melbourne
            </div>
            <p className={styles.desc}>
              A boutique creative studio specialising in custom decorative glass art — inspired by you, crafted by local Melbourne artists.
            </p>
            <div className={styles.contact}>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              <a href={SITE.phone.alethea.href}>Alethea: {SITE.phone.alethea.number}</a>
              <a href={SITE.phone.amethyst.href}>Amethyst: {SITE.phone.amethyst.number}</a>
            </div>
            <div className={styles.social}>
              <a href={SITE.social.instagram} target="_blank" rel="noopener" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
              </a>
              <a href={SITE.social.facebook} target="_blank" rel="noopener" aria-label="Facebook">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
          </div>

          {/* Navigate */}
          <div>
            <div className={styles.colTitle}>Navigate</div>
            <ul className={styles.colLinks}>
              {NAV_COL.map(({ href, label }) => (
                <li key={href}><Link href={href}>{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <div className={styles.colTitle}>Services</div>
            <ul className={styles.colLinks}>
              {SERVICES_COL.map(({ href, label }) => (
                <li key={href}><Link href={href}>{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* More */}
          <div>
            <div className={styles.colTitle}>More</div>
            <ul className={styles.colLinks}>
              {MORE_COL.map(({ href, label }) => (
                <li key={href}><Link href={href}>{label}</Link></li>
              ))}
              <li><a href={SITE.social.instagram} target="_blank" rel="noopener">Instagram</a></li>
              <li><a href={SITE.social.facebook}  target="_blank" rel="noopener">Facebook</a></li>
            </ul>
          </div>

        </div>

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} Designer Glass Melbourne. All rights reserved.</p>
          <p>Crafted with ❤️ in Melbourne, Victoria</p>
        </div>
      </div>
    </footer>
  )
}
