'use client'

import { useState, useEffect } from 'react'
import styles from './Hero.module.css'

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isPhoneVisible, setIsPhoneVisible] = useState(false)
  const [heroReady, setHeroReady] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX - window.innerWidth / 2) / window.innerWidth
      const y = (e.clientY - window.innerHeight / 2) / window.innerHeight
      setMousePosition({ x, y })
    }

    if (!window.matchMedia('(hover: none)').matches) {
      window.addEventListener('mousemove', handleMouseMove)
    }

    // Déclencher les animations Hero après la fin du LoadingScreen (1200ms) + marge
    const heroTimer = setTimeout(() => setHeroReady(true), 1300)

    // iPhone apparaît un peu après
    const phoneTimer = setTimeout(() => setIsPhoneVisible(true), 2400)

    return () => {
      if (!window.matchMedia('(hover: none)').matches) {
        window.removeEventListener('mousemove', handleMouseMove)
      }
      clearTimeout(heroTimer)
      clearTimeout(phoneTimer)
    }
  }, [])

  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const hi = (delay) => ({
    className: `${styles.heroItem} ${heroReady ? styles.heroItemReady : ''}`,
    style: { transitionDelay: heroReady ? `${delay}ms` : '0ms' },
  })

  return (
    <section id="accueil" className={styles.hero}>
      <div className={styles.content}>
        <div className={styles.textContent}>
          <div {...hi(0)}>
            <div className={styles.badge}>
              Agence de Création Web
            </div>
          </div>

          <div {...hi(100)}>
            <h1 className={styles.title}>
              Créons votre
              <br />
              <span className={styles.gradient}>
                présence digitale
              </span>
            </h1>
          </div>

          <div {...hi(200)}>
            <p className={styles.description}>
              Des sites web modernes et performants qui transforment vos visiteurs en clients.
            </p>
          </div>

          <div {...hi(300)}>
            <button
              onClick={scrollToContact}
              className={styles.ctaButton}
            >
              Démarrer un projet
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>

          <div {...hi(400)}>
            <div className={styles.trustStrip}>
              <div className={styles.trustItem}>
                <span className={styles.trustCheck}>✓</span>10+ sites livrés
              </div>
              <span className={styles.trustDot} />
              <div className={styles.trustItem}>
                <span className={styles.trustCheck}>✓</span>Livraison en 3 semaines
              </div>
              <span className={styles.trustDot} />
              <div className={styles.trustItem}>
                <span className={styles.trustCheck}>✓</span>Satisfaction garantie
              </div>
            </div>
          </div>
        </div>

        {/* Mockup 3D Section */}
        <div className={styles.mockupContainer}>
          <div {...hi(500)}>
            <div
              className={styles.mockup3D}
              style={{
                transform: `
                  perspective(1000px)
                  rotateY(${mousePosition.x * 15}deg)
                  rotateX(${-mousePosition.y * 15}deg)
                  translateZ(50px)
                `
              }}
            >
              {/* MacBook */}
              <div className={styles.macbook}>
                <div className={styles.screen}>
                  <div className={styles.screenContent}>
                    <div className={styles.browserBar}>
                      <div className={styles.browserDots}>
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>
                      <div className={styles.browserUrl}>lavallee-du-web.fr</div>
                    </div>
                    <div className={styles.websitePreview}>
                      <div className={styles.previewPlaceholder}>
                        <div className={styles.previewHeader}></div>
                        <div className={styles.previewContent}>
                          <div className={styles.previewBox}></div>
                          <div className={styles.previewBox}></div>
                          <div className={styles.previewBox}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={styles.base}></div>
              </div>

              {/* iPhone avec animation APRÈS le loading */}
              <div 
                className={`${styles.iphone} ${isPhoneVisible ? styles.iphoneAnimated : ''}`}
                style={{
                  transform: `
                    translateX(${mousePosition.x * 20}px)
                    translateY(${mousePosition.y * 20}px)
                  `
                }}
              >
                <div className={styles.iphoneScreen}>
                  <div className={styles.iphoneNotch}></div>
                  <div className={styles.iphoneContent}>
                    <div className={styles.mobilePreview}>
                      <div className={styles.mobileHeader}></div>
                      <div className={styles.mobileBody}>
                        <div className={styles.mobileCard}></div>
                        <div className={styles.mobileCard}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Éléments décoratifs flottants */}
      <div className={styles.floatingElements}>
        <div 
          className={styles.floatingCircle}
          style={{
            transform: `translate(${mousePosition.x * 30}px, ${mousePosition.y * 30}px)`
          }}
        ></div>
        <div 
          className={styles.floatingCircle}
          style={{
            transform: `translate(${-mousePosition.x * 20}px, ${-mousePosition.y * 20}px)`
          }}
        ></div>
      </div>
    </section>
  )
}