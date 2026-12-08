'use client'

import { useRef, useState, useEffect } from 'react'
import AnimateOnScroll from './AnimateOnScroll'
import styles from './Portfolio.module.css'

// ─── AJOUTER UN PROJET ICI ───────────────────────────────────────────────────
const projects = [
  {
    title: 'Val André Immobilier',
    category: 'Site Vitrine',
    description: 'Site immobilier moderne avec listings de propriétés et formulaire de contact.',
    url: 'https://val-andre-immobilier.vercel.app',
    image: null,
    tags: ['Next.js', 'Tailwind'],
    accent: 'blue',
  },
  {
    title: 'Lavallee du Web',
    category: 'Site Vitrine',
    description: 'Site vitrine freelance moderne avec animations fluides, carousel de réalisations et formulaire de contact.',
    url: 'https://xn--lavalleduweb-geb.fr',
    image: null,
    tags: ['Next.js', 'Tailwind', 'EmailJS'],
    accent: 'indigo',
  },
]
// ─────────────────────────────────────────────────────────────────────────────

const ACCENTS = {
  blue:   'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
  purple: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
  orange: 'linear-gradient(135deg, #f97316 0%, #ef4444 100%)',
  green:  'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
  pink:   'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
  indigo: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
}

export default function Portfolio() {
  const trackRef = useRef(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  const updateArrows = () => {
    const el = trackRef.current
    if (!el) return
    setCanPrev(el.scrollLeft > 8)
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 8)
  }

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    updateArrows()
    el.addEventListener('scroll', updateArrows, { passive: true })
    window.addEventListener('resize', updateArrows)
    return () => {
      el.removeEventListener('scroll', updateArrows)
      window.removeEventListener('resize', updateArrows)
    }
  }, [])

  const scroll = (dir) => {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector('[class*="card"]')
    const amount = card ? card.offsetWidth + 24 : 360
    el.scrollBy({ left: dir * amount, behavior: 'smooth' })
  }

  const showArrows = projects.length > 1

  return (
    <section id="portfolio" className={styles.portfolio}>
      <div className={styles.container}>

        <div className={styles.header}>
          <AnimateOnScroll animation="fadeUp">
            <h2 className={styles.title}>Réalisations</h2>
          </AnimateOnScroll>
          <AnimateOnScroll animation="fadeUp" delay={100}>
            <p className={styles.subtitle}>Des projets qui font la différence</p>
          </AnimateOnScroll>
        </div>

        <AnimateOnScroll animation="fadeUp" delay={150}>
          <div className={styles.carouselWrapper}>

            {showArrows && (
              <button
                className={`${styles.arrow} ${styles.arrowLeft} ${!canPrev ? styles.arrowHidden : ''}`}
                onClick={() => scroll(-1)}
                aria-label="Précédent"
              >
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}

            <div className={styles.track} ref={trackRef}>
              {projects.map((project) => (
                <div key={project.title} className={styles.card}>

                  <div
                    className={styles.imageArea}
                    style={project.image
                      ? { backgroundImage: `url(${project.image})`, backgroundSize: 'cover', backgroundPosition: 'center top' }
                      : { background: ACCENTS[project.accent] ?? ACCENTS.indigo }
                    }
                  >
                    <div className={styles.overlay}>
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.visitBtn}
                        >
                          Voir le site
                          <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>

                  <div className={styles.cardBody}>
                    <span className={styles.category}>{project.category}</span>
                    <h3 className={styles.cardTitle}>{project.title}</h3>
                    <p className={styles.cardDesc}>{project.description}</p>
                    {project.tags?.length > 0 && (
                      <div className={styles.tags}>
                        {project.tags.map(tag => (
                          <span key={tag} className={styles.tag}>{tag}</span>
                        ))}
                      </div>
                    )}
                  </div>

                </div>
              ))}
            </div>

            {showArrows && (
              <button
                className={`${styles.arrow} ${styles.arrowRight} ${!canNext ? styles.arrowHidden : ''}`}
                onClick={() => scroll(1)}
                aria-label="Suivant"
              >
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}

          </div>
        </AnimateOnScroll>

      </div>
    </section>
  )
}
