'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Home, Briefcase, DollarSign, Mail, Monitor } from 'lucide-react'
import styles from './Header.module.css'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('accueil')

  useEffect(() => {
    const handleScroll = () => {
      // Rétrécir après 50px de scroll
      setIsScrolled(window.scrollY > 50)

      // Détecter la section active
      const sections = ['accueil', 'services', 'process', 'portfolio', 'pricing', 'contact']
      const scrollPosition = window.scrollY + 200

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetBottom = offsetTop + element.offsetHeight

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    handleScroll() // Initial check
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const navItems = [
    { id: 'accueil', label: 'Accueil', icon: Home },
    { id: 'services', label: 'Services', icon: Briefcase },
    { id: 'portfolio', label: 'Réalisations', icon: Monitor },
    { id: 'pricing', label: 'Tarifs', icon: DollarSign },
    { id: 'contact', label: 'Contact', icon: Mail },
  ]

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        {/* Logo - disparaît quand scrollé */}
        <a 
          href="#accueil" 
          className={`${styles.logo} ${isScrolled ? styles.logoHidden : ''}`}
          onClick={(e) => {
            e.preventDefault()
            scrollToSection('accueil')
          }}
        >
          <Image 
            src="/images/logoV2.png" 
            alt="Logo Lavallee du Web" 
            width={40} 
            height={40}
            className={styles.logoImage}
          />
          <span className={styles.logoText}>Lavallee du Web</span>
        </a>

        {/* Navigation compacte style iOS */}
        <nav className={`${styles.nav} ${isScrolled ? styles.navCompact : ''}`}>
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                className={`${styles.navItem} ${activeSection === item.id ? styles.active : ''}`}
                onClick={() => scrollToSection(item.id)}
                aria-label={item.label}
              >
                <div className={styles.navIconWrapper}>
                  <Icon className={styles.navIcon} size={20} strokeWidth={2} />
                </div>
                <span className={styles.navLabel}>{item.label}</span>
              </button>
            )
          })}
        </nav>
      </div>
    </header>
  )
}