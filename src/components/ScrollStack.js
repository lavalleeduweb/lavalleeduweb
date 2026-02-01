'use client'

import { useLayoutEffect, useRef, useCallback, useEffect } from 'react'
import Lenis from 'lenis'

export const ScrollStackItem = ({ children, className = '' }) => (
  <div className={`scroll-stack-card ${className}`}>
    {children}
  </div>
)

const ScrollStack = ({
  children,
  className = '',
  itemScale = 0.03,
  itemStackDistance = 40,
  stackPosition = '15%'
}) => {
  const containerRef = useRef(null)
  const cardsRef = useRef([])
  const sectionRef = useRef(null)
  const lenisRef = useRef(null)
  const rafRef = useRef(null)

  const parsePercentage = useCallback((value, total) => {
    if (typeof value === 'string' && value.includes('%')) {
      return (parseFloat(value) / 100) * total
    }
    return parseFloat(value)
  }, [])

const updateCards = useCallback(() => {
  if (!cardsRef.current.length || !sectionRef.current) return

  const section = sectionRef.current
  const sectionRect = section.getBoundingClientRect()
  const sectionTop = sectionRect.top
  const sectionBottom = sectionRect.bottom
  const sectionHeight = sectionRect.height
  const windowHeight = window.innerHeight

  // Les cartes n'apparaissent que quand le titre est déjà visible et positionné
  const titleIsVisible = sectionTop < windowHeight * 0.2
  const sectionIsActive = sectionBottom > windowHeight * 0.2

  // Zone active pour les cartes
  const isInActiveZone = titleIsVisible && sectionIsActive

  // CORRECTION : Masquer avec visibility + display au lieu de juste pointer-events
  if (!isInActiveZone) {
    cardsRef.current.forEach(card => {
      card.style.opacity = '0'
      card.style.pointerEvents = 'none'
      card.style.visibility = 'hidden'  // ← AJOUTÉ
      card.style.zIndex = '-1'           // ← AJOUTÉ - Passer en arrière-plan
    })
    return
  }

  // Progress dans la section
  const effectiveStart = sectionHeight * 0.15
  const effectiveEnd = sectionHeight * 0.90
  
  const scrollProgress = Math.max(0, Math.min(1, 
    (-sectionTop - effectiveStart) / (effectiveEnd - effectiveStart)
  ))

  cardsRef.current.forEach((card, index) => {
    const totalCards = cardsRef.current.length
    
    // Chaque carte apparaît à un moment différent
    const cardStart = index / totalCards
    const cardEnd = Math.min((index + 1.2) / totalCards, 1)
    
    // Progress pour cette carte spécifique
    let cardProgress = (scrollProgress - cardStart) / (cardEnd - cardStart)
    cardProgress = Math.max(0, Math.min(1, cardProgress))

    // Calcul du scale
    const targetScale = 1 - (index * itemScale)
    const currentScale = 1 - (cardProgress * (1 - targetScale))

    // Position Y de la carte
    const stackTop = parsePercentage(stackPosition, windowHeight)
    const cardOffset = index * itemStackDistance

    // Si la carte est active
    const isActive = scrollProgress >= cardStart && scrollProgress < cardEnd
    const isPast = scrollProgress >= cardEnd

    if (isActive) {
      // CORRECTION : Carte active - tout activer
      card.style.opacity = '1'
      card.style.transform = `translateX(-50%) scale(${currentScale})`
      card.style.top = `${stackTop + cardOffset}px`
      card.style.pointerEvents = 'auto'
      card.style.visibility = 'visible'  // ← AJOUTÉ
      card.style.zIndex = `${100 - index}` // ← AJOUTÉ - Z-index décroissant
    } else if (isPast && index === totalCards - 1) {
      // CORRECTION : Dernière carte reste visible
      card.style.opacity = '1'
      card.style.transform = `translateX(-50%) scale(${targetScale})`
      card.style.top = `${stackTop + cardOffset}px`
      card.style.pointerEvents = 'auto'
      card.style.visibility = 'visible'  // ← AJOUTÉ
      card.style.zIndex = `${100 - index}` // ← AJOUTÉ
    } else {
      // CORRECTION : Carte inactive - masquer complètement
      card.style.opacity = '0'
      card.style.transform = `translateX(-50%) scale(0.95)`
      card.style.top = `${stackTop + cardOffset}px`
      card.style.pointerEvents = 'none'
      card.style.visibility = 'hidden'  // ← AJOUTÉ - Important !
      card.style.zIndex = '-1'           // ← AJOUTÉ - Passer en arrière-plan
    }
  })
}, [stackPosition, itemScale, itemStackDistance, parsePercentage])

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2
    })

    function raf(time) {
      lenis.raf(time)
      updateCards()
      rafRef.current = requestAnimationFrame(raf)
    }

    rafRef.current = requestAnimationFrame(raf)
    lenisRef.current = lenis

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
      if (lenisRef.current) {
        lenisRef.current.destroy()
      }
    }
  }, [updateCards])

  useLayoutEffect(() => {
    const cards = document.querySelectorAll('.scroll-stack-card')
    cardsRef.current = Array.from(cards)
    sectionRef.current = document.getElementById('process')

    cards.forEach((card) => {
      card.style.position = 'fixed'
      card.style.left = '50%'
      card.style.transform = 'translateX(-50%)'
      card.style.transformOrigin = 'center top'
      card.style.willChange = 'transform, opacity'
      card.style.width = '90%'
      card.style.maxWidth = '900px'
      card.style.margin = '0'
      card.style.transition = 'opacity 0.4s ease, transform 0.4s ease'
      card.style.opacity = '0'
      card.style.visibility = 'hidden' // ← AJOUTÉ - Initialement caché
      card.style.zIndex = '-1'          // ← AJOUTÉ - Initialement en arrière-plan
    })

    updateCards()
  }, [updateCards])

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  )
}

export default ScrollStack