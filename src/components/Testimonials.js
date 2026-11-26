import AnimateOnScroll from './AnimateOnScroll'
import { Star } from 'lucide-react'
import styles from './Testimonials.module.css'

// ── AJOUTER UN AVIS ICI ──────────────────────────────────────────────────────
const testimonials = [
  {
    name: 'Sophie Bernard',
    role: 'Gérante',
    company: 'La Petite Boulangerie',
    text: 'Mathieu a su parfaitement retranscrire l\'identité de ma boulangerie. Le site est magnifique et mes clients le trouvent facilement sur Google.',
    rating: 5,
    initials: 'SB',
    color: 'purple',
  },
  {
    name: 'Thomas Guérin',
    role: 'Directeur commercial',
    company: 'Guérin Immobilier',
    text: 'Un travail sérieux, rapide et professionnel. Notre site vitrine a été livré en 10 jours, avec un résultat qui dépasse nos attentes.',
    rating: 5,
    initials: 'TG',
    color: 'blue',
  },
  {
    name: 'Émilie Rousseau',
    role: 'Fondatrice',
    company: 'Studio ÉR Design',
    text: 'Je recommande sans hésiter. Mathieu est à l\'écoute, force de proposition et livre un travail de qualité. Mon portfolio est exactement ce que je voulais.',
    rating: 5,
    initials: 'ER',
    color: 'pink',
  },
]
// ─────────────────────────────────────────────────────────────────────────────

const AVATAR_COLORS = {
  purple: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
  blue:   'linear-gradient(135deg, #3b82f6, #06b6d4)',
  pink:   'linear-gradient(135deg, #ec4899, #f97316)',
  green:  'linear-gradient(135deg, #10b981, #06b6d4)',
  indigo: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
}

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.testimonials}>
      <div className={styles.container}>

        <div className={styles.header}>
          <AnimateOnScroll animation="fadeUp">
            <h2 className={styles.title}>Ce qu'ils disent</h2>
          </AnimateOnScroll>
          <AnimateOnScroll animation="fadeUp" delay={100}>
            <p className={styles.subtitle}>Des clients qui nous font confiance</p>
          </AnimateOnScroll>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t, index) => (
            <AnimateOnScroll key={t.name} animation="fadeUp" delay={index * 120}>
              <div className={styles.card}>

                <div className={styles.stars}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={16} className={styles.star} />
                  ))}
                </div>

                <p className={styles.quote}>"{t.text}"</p>

                <div className={styles.author}>
                  <div
                    className={styles.avatar}
                    style={{ background: AVATAR_COLORS[t.color] ?? AVATAR_COLORS.purple }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className={styles.authorName}>{t.name}</div>
                    <div className={styles.authorRole}>{t.role} · {t.company}</div>
                  </div>
                </div>

              </div>
            </AnimateOnScroll>
          ))}
        </div>

      </div>
    </section>
  )
}
