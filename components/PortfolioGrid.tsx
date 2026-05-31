'use client'
import { useState } from 'react'
import Lightbox from './Lightbox'
import styles from './PortfolioGrid.module.css'

interface Item {
  src: string
  alt: string
  caption: string
  large?: boolean
}

export default function PortfolioGrid({ items }: { items: Item[] }) {
  const [lightbox, setLightbox] = useState<Item | null>(null)

  return (
    <>
      <div className={styles.grid}>
        {items.map((item, i) => (
          <div
            key={i}
            className={`${styles.item} ${item.large ? styles.large : ''}`}
            onClick={() => setLightbox(item)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.src} alt={item.alt} loading="lazy" />
            <div className={styles.overlay}>
              <span className={styles.caption}>{item.caption}</span>
            </div>
          </div>
        ))}
      </div>

      {lightbox && (
        <Lightbox
          src={lightbox.src}
          alt={lightbox.alt}
          caption={lightbox.caption}
          onClose={() => setLightbox(null)}
        />
      )}
    </>
  )
}
