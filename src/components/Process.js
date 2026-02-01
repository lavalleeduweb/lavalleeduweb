'use client'

import ScrollStack, { ScrollStackItem } from './ScrollStack'
import { Search, Palette, Code, Rocket, Sparkles, Check } from 'lucide-react'
import styles from './Process.module.css'

export default function Process() {
  const steps = [
    {
      number: '01',
      title: 'Découverte',
      description: 'Nous analysons vos besoins, vos objectifs et votre audience pour créer une stratégie sur mesure.',
      Icon: Search,
      details: [
        'Entretien approfondi',
        'Analyse de la concurrence',
        'Définition des objectifs',
        'Cahier des charges'
      ]
    },
    {
      number: '02',
      title: 'Design',
      description: 'Création de maquettes interactives et validation du design avec vous avant le développement.',
      Icon: Palette,
      details: [
        'Wireframes et prototypes',
        'Design UI/UX personnalisé',
        'Révisions illimitées',
        'Validation client'
      ]
    },
    {
      number: '03',
      title: 'Développement',
      description: 'Transformation du design en site web performant avec les dernières technologies.',
      Icon: Code,
      details: [
        'Code propre et optimisé',
        'Responsive design',
        'Tests multi-navigateurs',
        'Optimisation SEO'
      ]
    },
    {
      number: '04',
      title: 'Lancement',
      description: 'Mise en ligne de votre site et accompagnement pour assurer votre succès.',
      Icon: Rocket,
      details: [
        'Déploiement sécurisé',
        'Formation complète',
        'Support technique',
        'Suivi performance'
      ]
    }
  ]

  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="process" className={styles.process}>
      <div className={styles.container}>
        {/* Header qui reste visible */}
        <div className={styles.headerSection}>
          <div className={styles.headerContent}>
            <h2 className={styles.title}>Notre Méthodologie</h2>
            <p className={styles.subtitle}>
              Scrollez pour découvrir notre processus en 4 étapes
            </p>
          </div>
        </div>

        {/* Zone de scroll stack */}
        <div className={styles.stackWrapper}>
          <ScrollStack
            itemScale={0.03}
            itemStackDistance={40}
            stackPosition="15%"
          >
            {/* Les 4 étapes */}
            {steps.map((step, index) => {
              const StepIcon = step.Icon
              return (
                <ScrollStackItem key={index}>
                  <div className={styles.card}>
                    <div className={styles.cardInner}>
                      <div className={styles.cardHeader}>
                        <div className={styles.numberBadge}>
                          {step.number}
                        </div>
                        <div className={styles.iconWrapper}>
                          <StepIcon className={styles.stepIcon} size={40} strokeWidth={2} />
                        </div>
                      </div>

                      <div className={styles.cardBody}>
                        <h3 className={styles.stepTitle}>{step.title}</h3>
                        <p className={styles.stepDescription}>{step.description}</p>
                        
                        <div className={styles.divider}></div>

                        <div className={styles.detailsSection}>
                          <h4 className={styles.detailsTitle}>Ce qui est inclus :</h4>
                          <ul className={styles.stepDetails}>
                            {step.details.map((detail, i) => (
                              <li key={i} className={styles.detail}>
                                <div className={styles.checkWrapper}>
                                  <Check className={styles.checkIcon} size={18} strokeWidth={3} />
                                </div>
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollStackItem>
              )
            })}

            {/* CTA comme 5ème carte */}
            <ScrollStackItem key="cta">
              <div className={styles.ctaCard}>
                <div className={styles.ctaCardInner}>
                  <Sparkles className={styles.ctaIcon} size={64} strokeWidth={2} />
                  <h3 className={styles.ctaTitle}>Prêt à démarrer votre projet ?</h3>
                  <p className={styles.ctaDescription}>
                    Discutons de vos objectifs et créons ensemble quelque chose d'extraordinaire
                  </p>
                  <button onClick={scrollToContact} className={styles.ctaButton}>
                    <span>Contactez-nous</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </div>
              </div>
            </ScrollStackItem>
          </ScrollStack>
        </div>
      </div>
    </section>
  )
}