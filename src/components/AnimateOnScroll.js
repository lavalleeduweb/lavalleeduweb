'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './AnimateOnScroll.module.css'

export default function AnimateOnScroll({ 
  children, 
  animation = 'fadeUp', // fadeUp, fadeDown, fadeLeft, fadeRight, scale, rotate
  delay = 0,
  duration = 0.6,
  threshold = 0.1,
  className = ''
}) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      {
        threshold: threshold,
      }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [threshold])

  return (
    <div
      ref={ref}
      className={`${styles.animate} ${styles[animation]} ${isVisible ? styles.visible : ''} ${className}`}
      style={{
        transitionDelay: isVisible ? `${delay}ms` : '0ms',
        transitionDuration: `${duration}s`
      }}
    >
      {children}
    </div>
  )
}