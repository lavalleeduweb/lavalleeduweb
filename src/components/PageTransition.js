'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import styles from './PageTransition.module.css'

export default function PageTransition({ children }) {
  const pathname = usePathname()
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    setIsTransitioning(true)
    
    const timeout = setTimeout(() => {
      setIsTransitioning(false)
    }, 600)

    return () => clearTimeout(timeout)
  }, [pathname])

  return (
    <>
      {/* Overlay de transition */}
      <div className={`${styles.transitionOverlay} ${isTransitioning ? styles.active : ''}`}>
        <div className={styles.transitionContent}>
          <div className={styles.loader}>
            <div className={styles.loaderBar}></div>
            <div className={styles.loaderBar}></div>
            <div className={styles.loaderBar}></div>
          </div>
        </div>
      </div>

      {/* Contenu de la page */}
      <div className={styles.pageContent}>
        {children}
      </div>
    </>
  )
}