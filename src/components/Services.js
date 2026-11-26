import AnimateOnScroll from './AnimateOnScroll'
import { Sparkles, Zap, Target, ShoppingCart, Smartphone, RefreshCw } from 'lucide-react'
import styles from './Services.module.css'

export default function Services() {
  const services = [
    {
      Icon: Sparkles,
      title: 'Design UI/UX',
      description: 'Interfaces modernes et intuitives qui captivent vos utilisateurs.',
      gradient: 'gradientPurple'
    },
    {
      Icon: Zap,
      title: 'Développement',
      description: 'Sites ultra-rapides et optimisés pour tous les appareils.',
      gradient: 'gradientYellow'
    },
    {
      Icon: Target,
      title: 'SEO & Analytics',
      description: 'Visibilité maximale sur Google et suivi de performance.',
      gradient: 'gradientBlue'
    },
    {
      Icon: ShoppingCart,
      title: 'E-commerce',
      description: 'Boutiques en ligne performantes et sécurisées.',
      gradient: 'gradientGreen'
    },
    {
      Icon: Smartphone,
      title: 'Progressive Web Apps',
      description: 'Expériences web qui ressemblent à des apps natives.',
      gradient: 'gradientIndigo'
    },
    {
      Icon: RefreshCw,
      title: 'Support continu',
      description: 'Maintenance et évolutions pour garantir la performance.',
      gradient: 'gradientRed'
    }
  ]

  return (
    <section id="services" className={styles.services}>
      <div className={styles.container}>
        <div className={styles.header}>
          <AnimateOnScroll animation="fadeUp">
            <h2 className={styles.title}>Services</h2>
          </AnimateOnScroll>
          <AnimateOnScroll animation="fadeUp" delay={100}>
            <p className={styles.subtitle}>
              Solutions complètes pour votre réussite en ligne
            </p>
          </AnimateOnScroll>
        </div>
        
        <div className={styles.grid}>
          {services.map((service, index) => {
            const Icon = service.Icon
            return (
              <AnimateOnScroll 
                key={index} 
                animation="fadeUp" 
                delay={index * 100}
                duration={0.5}
              >
                <div className={styles.card}>
                  <div className={`${styles.iconWrapper} ${styles[service.gradient]}`}>
                    <Icon className={styles.icon} size={32} strokeWidth={2} />
                  </div>
                  <h3 className={styles.cardTitle}>{service.title}</h3>
                  <p className={styles.cardDescription}>{service.description}</p>
                </div>
              </AnimateOnScroll>
            )
          })}
        </div>
      </div>
    </section>
  )
}