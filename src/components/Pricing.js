'use client'

import { useState } from 'react'
import AnimateOnScroll from './AnimateOnScroll'
import { Check, Sparkles, Rocket, Zap, Crown } from 'lucide-react'
import { usePlan } from './PlanContext'
import styles from './Pricing.module.css'

export default function Pricing() {
  const { setSelectedPlan } = usePlan()

  const plans = [
    {
      name: 'Starter',
      description: 'Parfait pour démarrer votre présence en ligne',
      Icon: Rocket,
      monthlyPrice: 499,
      annualPrice: 4990,
      features: [
        'Site vitrine 1-5 pages',
        'Design responsive',
        'Optimisation SEO de base',
        'Formulaire de contact',
        'Hébergement 1 an inclus',
        'Support par email'
      ],
      popular: false,
      color: 'blue'
    },
    {
      name: 'Pro',
      description: 'Pour les entreprises en croissance',
      Icon: Zap,
      monthlyPrice: 999,
      annualPrice: 9990,
      features: [
        'Site jusqu\'à 15 pages',
        'Design sur mesure',
        'SEO avancé',
        'Blog intégré',
        'Animations personnalisées',
        'Espace client',
        'Support prioritaire',
        'Maintenance 3 mois offerte'
      ],
      popular: true,
      color: 'purple'
    },
    {
      name: 'Premium',
      description: 'Solution complète pour votre succès',
      Icon: Crown,
      monthlyPrice: 1999,
      annualPrice: 19990,
      features: [
        'Site illimité',
        'E-commerce complet',
        'Application web (PWA)',
        'Intégrations API',
        'Tableau de bord analytics',
        'Formation équipe',
        'Support 24/7',
        'Maintenance 1 an offerte',
        'Stratégie marketing digitale'
      ],
      popular: false,
      color: 'gold'
    }
  ]

  const handleSelectPlan = (planName) => {
    // Définir le plan sélectionné
    setSelectedPlan(planName)
    
    // Scroller vers le formulaire de contact
    const contactElement = document.getElementById('contact')
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="pricing" className={styles.pricing}>
      <div className={styles.container}>
        <div className={styles.header}>
          <AnimateOnScroll animation="fadeUp">
            <h2 className={styles.title}>Tarifs Transparents</h2>
          </AnimateOnScroll>
          <AnimateOnScroll animation="fadeUp" delay={100}>
            <p className={styles.subtitle}>
              Choisissez l'offre qui correspond à vos besoins
            </p>
          </AnimateOnScroll>
        </div>

        <div className={styles.grid}>
          {plans.map((plan, index) => {
            const PlanIcon = plan.Icon
            return (
              <AnimateOnScroll 
                key={index}
                animation="scale"
                delay={index * 150}
                duration={0.6}
              >
                <div 
                  className={`${styles.card} ${plan.popular ? styles.popular : ''} ${styles[plan.color]}`}
                >
                  {plan.popular && (
                    <div className={styles.popularBadge}>
                      <Sparkles size={14} />
                      Plus populaire
                    </div>
                  )}
                  
                  {plan.popular && (
                    <div className={styles.particles}>
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  )}

                  <div className={styles.cardInner}>
                    <div className={styles.cardHeader}>
                      <div className={styles.iconBg}>
                        <PlanIcon className={styles.icon} size={40} strokeWidth={2} />
                      </div>
                      <h3 className={styles.planName}>{plan.name}</h3>
                      <p className={styles.planDescription}>{plan.description}</p>
                    </div>

                    <div className={styles.priceContainer}>
                      <div className={styles.priceWrapper}>
                        <span className={styles.currency}>€</span>
                        <span className={styles.price}>
                          {plan.monthlyPrice}
                        </span>
                      </div>
                      <div className={styles.priceUnit}>
                        /projet
                      </div>
                    </div>

                    <ul className={styles.features}>
                      {plan.features.map((feature, i) => (
                        <li key={i} className={styles.feature}>
                          <div className={styles.checkWrapper}>
                            <Check className={styles.checkIcon} size={16} strokeWidth={3} />
                          </div>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <button 
                      className={`${styles.ctaButton} ${plan.popular ? styles.ctaButtonPopular : ''}`}
                      onClick={() => handleSelectPlan(plan.name)}
                    >
                      Choisir {plan.name}
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                  </div>

                  <div className={styles.glow}></div>
                </div>
              </AnimateOnScroll>
            )
          })}
        </div>

        <AnimateOnScroll animation="fadeUp" delay={300}>
          <div className={styles.footer}>
            <Sparkles className={styles.footerIcon} size={32} />
            <p className={styles.footerText}>
              Tous nos tarifs incluent un accompagnement personnalisé et des révisions illimitées pendant la phase de développement
            </p>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}