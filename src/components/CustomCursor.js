'use client'

import { useEffect, useState } from 'react'

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Masquer sur mobile
    if ('ontouchstart' in window) {
      return
    }

    setIsVisible(true)

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    document.addEventListener('mousemove', handleMouseMove)

    // Masquer le cursor par défaut
    document.body.style.cursor = 'none'
    document.querySelectorAll('a, button').forEach(el => {
      el.style.cursor = 'none'
    })

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.body.style.cursor = 'auto'
    }
  }, [])

  if (!isVisible) return null

  return (
    <>
      {/* Cercle principal */}
      <div 
        style={{
          position: 'fixed',
          width: '40px',
          height: '40px',
          border: '2px solid #111827',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: 'translate(-50%, -50%)',
          transition: 'transform 0.15s ease-out',
          mixBlendMode: 'difference'
        }}
      />
      
      {/* Point central */}
      <div 
        style={{
          position: 'fixed',
          width: '6px',
          height: '6px',
          background: '#111827',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 10000,
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: 'translate(-50%, -50%)',
          mixBlendMode: 'difference'
        }}
      />
    </>
  )
}