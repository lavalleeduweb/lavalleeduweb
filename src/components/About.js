import AnimateOnScroll from './AnimateOnScroll'
import { Code2, Rocket, Heart } from 'lucide-react'
import styles from './About.module.css'

// ── À PERSONNALISER ──────────────────────────────────────────────────────────
const about = {
  name: 'Mathieu Lavallee',
  role: 'Développeur web & Designer',
  intro: 'Passionné par le web depuis toujours, j\'aide les entreprises bretonnes et françaises à se démarquer en ligne avec des sites modernes, rapides et qui convertissent.',
  detail: 'Chaque projet est unique. Je m\'investis personnellement dans chaque réalisation pour livrer un résultat qui dépasse vos attentes — du design jusqu\'au déploiement.',
}

const stats = [
  { value: '10+', label: 'Sites livrés', icon: Rocket },
  { value: '100%', label: 'Clients satisfaits', icon: Heart },
  { value: '3 ans', label: "d'expérience", icon: Code2 },
]
// ─────────────────────────────────────────────────────────────────────────────

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>

        <div className={styles.grid}>

          {/* Colonne texte */}
          <div className={styles.textCol}>
            <AnimateOnScroll animation="fadeLeft">
              <span className={styles.badge}>À propos</span>
            </AnimateOnScroll>

            <AnimateOnScroll animation="fadeLeft" delay={100}>
              <h2 className={styles.title}>{about.name}</h2>
              <p className={styles.role}>{about.role}</p>
            </AnimateOnScroll>

            <AnimateOnScroll animation="fadeLeft" delay={200}>
              <p className={styles.intro}>{about.intro}</p>
            </AnimateOnScroll>

            <AnimateOnScroll animation="fadeLeft" delay={300}>
              <p className={styles.detail}>{about.detail}</p>
            </AnimateOnScroll>
          </div>

          {/* Colonne stats */}
          <div className={styles.statsCol}>
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <AnimateOnScroll key={stat.label} animation="fadeRight" delay={index * 150}>
                  <div className={styles.statCard}>
                    <div className={styles.statIcon}>
                      <Icon size={22} strokeWidth={2} />
                    </div>
                    <div>
                      <div className={styles.statValue}>{stat.value}</div>
                      <div className={styles.statLabel}>{stat.label}</div>
                    </div>
                  </div>
                </AnimateOnScroll>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}
