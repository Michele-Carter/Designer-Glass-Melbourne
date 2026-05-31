import Link from 'next/link'
import PortfolioGrid from '@/components/PortfolioGrid'
import { PORTFOLIO_ITEMS } from '@/lib/data'
import s from '@/styles/page.module.css'

export const metadata = { title: 'Portfolio — Designer Glass Melbourne' }

export default function PortfolioPage() {
  return (
    <>
      <div className={s.pageHeader}>
        <span className={s.label}>Our Work</span>
        <h1>Portfolio</h1>
        <p>Explore our collection of custom commissioned glass art — each piece uniquely crafted for its home.</p>
      </div>
      <section className={s.section}>
        <div className={s.container}>
          <PortfolioGrid items={PORTFOLIO_ITEMS} />
        </div>
      </section>
      <section className={s.cta}>
        <div className={s.container}>
          <h2>Love what you see?</h2>
          <p>Commission your own unique piece — get a free estimate today.</p>
          <Link href="/contact" className="btn btnPrimary">Get a Free Quote</Link>
        </div>
      </section>
    </>
  )
}
