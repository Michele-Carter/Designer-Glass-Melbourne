import { ARTISTS } from '@/lib/data'
import s from '@/styles/page.module.css'
import styles from './page.module.css'

export const metadata = { title: 'Meet the Artists — Designer Glass Melbourne' }

export default function ArtistsPage() {
  return (
    <>
      <div className={s.pageHeader}>
        <span className={s.label}>The People Behind the Art</span>
        <h1>Meet the Artists</h1>
        <p>Two artists with distinct yet complementary visions, united by a passion for extraordinary glass art.</p>
      </div>
      <section className={s.section}>
        <div className={s.container}>
          <div className={styles.grid}>
            {ARTISTS.map((artist, i) => (
              <div key={i} className={styles.card}>
                <div className={styles.imgWrap}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={artist.img}
                    alt={artist.name}
                    loading="lazy"
                    style={i === 1 ? { objectPosition: 'right' } : undefined}
                  />
                </div>
                <div className={styles.info}>
                  <h2 className={styles.name}>{artist.name}</h2>
                  <div className={styles.role}>{artist.role}</div>
                  {artist.bio.map((para, j) => (
                    <p key={j} className={styles.bio}>{para}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Melbourne Home Show feature */}
          <div className={styles.feature}>
            <div className={styles.featureImg}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://www.designerglassmelbourne.com/wp-content/uploads/2025/12/treble-edited-.avif"
                alt="James Treble at Melbourne Home Show"
                loading="lazy"
              />
            </div>
            <div className={styles.featureCopy}>
              <span className="label">As Seen At</span>
              <h2 className={styles.featureTitle}>The Melbourne Home Show</h2>
              <div className={styles.divider} />
              <p>
                We were honoured to connect with the fabulous{' '}
                <a href="https://www.jamestreble.com/" target="_blank" rel="noopener">James Treble</a>{' '}
                at the Melbourne Home Show. Photo taken by his equally fabulous partner{' '}
                <a href="https://www.sandronocentini.com/" target="_blank" rel="noopener">Sandro Nocentini</a>.
              </p>
              <p>Our studio regularly participates in Melbourne&apos;s design and home improvement events. Follow us on social media to stay updated on where we&apos;ll be next.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
