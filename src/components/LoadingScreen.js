'use client'

import { useEffect, useState } from 'react'
import styles from './LoadingScreen.module.css'

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Simuler le chargement progressif
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        // Accélération progressive
        const increment = prev < 50 ? 5 : prev < 80 ? 10 : 15
        return Math.min(prev + increment, 100)
      })
    }, 100)

    // Masquer le loader après animation
    const timeout = setTimeout(() => {
      setIsLoading(false)
    }, 1200)

    return () => {
      clearInterval(interval)
      clearTimeout(timeout)
    }
  }, [])

  if (!isLoading) return null

  return (
    <div className={styles.loadingScreen}>
      <div className={styles.content}>
        {/* Logo ou texte */}
        <div className={styles.logoContainer}>
          <h1 className={styles.logo}>Lavallee du Web</h1>
          <div className={styles.tagline}>Création digitale d'exception</div>
        </div>

        {/* Barre de progression */}
        <div className={styles.progressContainer}>
          <div className={styles.progressBar}>
            <div 
              className={styles.progressFill}
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className={styles.progressText}>{progress}%</div>
        </div>

        {/* Animation de points */}
        <div className={styles.dots}>
          <span className={styles.dot}></span>
          <span className={styles.dot}></span>
          <span className={styles.dot}></span>
        </div>
      </div>

      {/* Particules flottantes */}
      <div className={styles.particles}>
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={styles.particle}
            style={{
              left: `${(i * 5.26) % 100}%`,  // Position fixe calculée
              animationDelay: `${(i * 0.15) % 3}s`,  // Délai fixe
              animationDuration: `${3 + (i % 3)}s`  // Durée fixe
            }}
          />
        ))}
      </div>
    </div>
  )
}