import Link from 'next/link'
import Hero from '@/components/Hero'
import WorkSlideshow from '@/components/WorkSlideshow'
import { SERVICES, INTRO_IMAGES } from '@/lib/data'
import styles from './page.module.css'

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* ─── Intro ─── */}
      <section className={styles.intro}>
        <div className={styles.container}>
          <div className={styles.introGrid}>
            <div className={styles.introImages}>
              {INTRO_IMAGES.map((img, i) => (
                <div key={i} className={`${styles.introImg} ${img.tall ? styles.introImgTall : ''}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.src} alt={img.alt} loading="lazy" />
                </div>
              ))}
            </div>
            <div className={styles.introCopy}>
              <span className="label">Welcome to the Studio</span>
              <h2 className={styles.h2}>A boutique creative studio where artistry meets innovation</h2>
              <div className={styles.divider} />
              <p>Run by the talented duo Alethea and Amethyst, we specialise in modern construction techniques that allow us to craft beautiful, bespoke pieces with a wide range of colours, textures, and glass bevels.</p>
              <p>These methods offer greater design flexibility, a smaller carbon footprint, and faster turnaround times than traditional stained glass.</p>
              <p>Commissioning a work of art at Designer Glass Melbourne is a unique and collaborative experience. Whether you&apos;re looking for a unique gift, a lasting memory, or a valuable investment — our custom-designed glass art enhances any space.</p>
              <div className={styles.introActions}>
                <Link href="/artists" className="btn btnPrimary">Meet the Artists</Link>
                <Link href="/process" className="btn btnSecondary">Our Process</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Services ─── */}
      <section className={`${styles.servicesSection} ${styles.sectionAlt}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className="label">What We Create</span>
            <h2 className={styles.h2}>Endless possibilities in glass</h2>
            <div className={`${styles.divider} ${styles.dividerCenter}`} />
          </div>
          <div className={styles.servicesGrid}>
            {SERVICES.map((s, i) => (
              <div key={i} className={styles.serviceCard}>
                <div className={styles.serviceImg}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.img} alt={s.title} loading="lazy" />
                </div>
                <div className={styles.serviceBody}>
                  <h3 className={styles.serviceTitle}>{s.title}</h3>
                  <p className={styles.serviceDesc}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Process mini ─── */}
      <section className={`${styles.processMini} ${styles.sectionDark}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className="label" style={{ color: 'var(--accent-gold)' }}>Simple to Start</span>
            <h2 className={styles.h2} style={{ color: 'white' }}>How it works</h2>
            <p className={styles.processSubtitle}>From measurements to masterpiece in three easy steps</p>
          </div>
          <div className={styles.processSteps}>
            {[
              { n: '01', t: 'Measure Your Space',     d: 'Take measurements and photos of the area where you\'d like your glass art. Note the frame type — wood or steel.' },
              { n: '02', t: 'Share Your Vision',       d: 'Send us a rough idea of the design. Screenshots from Google or Pinterest are perfect for inspiration.' },
              { n: '03', t: 'Get Your Free Estimate',  d: 'We\'ll provide a no-obligation cost estimate, then collaborate to bring your vision to life.' },
            ].map((step, i) => (
              <div key={i} className={styles.processStep}>
                <div className={styles.stepNum}>{step.n}</div>
                <div className={styles.stepTitle}>{step.t}</div>
                <p className={styles.stepDesc}>{step.d}</p>
              </div>
            ))}
          </div>
          <div className={styles.processAction}>
            <Link href="/contact" className="btn btnPrimary">Start Your Commission</Link>
          </div>
        </div>
      </section>

      {/* ─── Work Slideshow ─── */}
      <WorkSlideshow />

      {/* ─── CTA Banner ─── */}
      <section className={styles.ctaBanner}>
        <div className={styles.container}>
          <span className="label" style={{ color: 'var(--accent-gold)' }}>Ready to Begin?</span>
          <h2 className={styles.ctaH2}>Get your free cost estimate today</h2>
          <p className={styles.ctaP}>Simply send us your measurements and a rough design idea — we&apos;ll handle the rest with a free, no-obligation quote.</p>
          <div className={styles.ctaActions}>
            <Link href="/contact" className="btn btnPrimary">Get a Free Estimate</Link>
            <a href="tel:0432052354" className="btn btnWhite">📞 Call Alethea</a>
          </div>
        </div>
      </section>
    </>
  )
}
