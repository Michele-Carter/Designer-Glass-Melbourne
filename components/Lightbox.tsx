'use client'
import { useEffect } from 'react'
import styles from './Lightbox.module.css'

interface Props {
  src: string
  alt: string
  caption?: string
  onClose: () => void
}

export default function Lightbox({ src, alt, caption, onClose }: Props) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handler)
    }
  }, [onClose])

  return (
    <div className={styles.overlay} onClick={onClose}>
      <button className={styles.close} onClick={onClose} aria-label="Close">✕</button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={styles.img}
        src={src}
        alt={alt}
        onClick={e => e.stopPropagation()}
      />
      {caption && <p className={styles.caption}>{caption}</p>}
    </div>
  )
}
