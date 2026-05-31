'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import styles from './Nav.module.css'

const NAV_LINKS = [
  { href: '/',              label: 'Home' },
  { href: '/portfolio',     label: 'Portfolio' },
  { href: '/process',       label: 'Our Process' },
  { href: '/artists',       label: 'Meet the Artists' },
  { href: '/pricing',       label: 'Pricing' },
]

const MORE_LINKS = [
  { href: '/repair',        label: 'Repair, Replicate, Replace' },
  { href: '/testimonials',  label: 'Testimonials' },
  { href: '/inspirational', label: 'Inspirational' },
  { href: '/contact',       label: 'Contact' },
]

export default function Nav() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <nav className={styles.nav} role="navigation" aria-label="Main navigation">
        <div className={styles.inner}>
          <Link href="/" className={styles.logo}>
            Designer <span>Glass</span> Melbourne
          </Link>

          <ul className={styles.links} role="list">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`${styles.link} ${pathname === href ? styles.active : ''}`}
                >
                  {label}
                </Link>
              </li>
            ))}

            <li className={styles.dropdown}>
              <button className={styles.link}>More ▾</button>
              <div className={styles.dropdownMenu}>
                {MORE_LINKS.map(({ href, label }) => (
                  <Link key={href} href={href} className={styles.dropdownItem}>
                    {label}
                  </Link>
                ))}
              </div>
            </li>

            <li>
              <Link href="/contact" className={styles.cta}>Get a Quote</Link>
            </li>
          </ul>

          <button
            className={styles.hamburger}
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className={styles.mobileNav} role="dialog" aria-label="Mobile navigation">
          <button
            className={styles.mobileClose}
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          >
            ✕
          </button>
          {[...NAV_LINKS, ...MORE_LINKS].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={styles.mobileLink}
              onClick={() => setMobileOpen(false)}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </>
  )
}
