'use client'

import { useState } from 'react'
import AnimateOnScroll from './AnimateOnScroll'
import { Plus, Minus } from 'lucide-react'
import styles from './FAQ.module.css'

const faqs = [
  {
    question: 'Combien de temps faut-il pour créer mon site ?',
    answer: 'En général, comptez 2 à 4 semaines selon la complexité du projet. Un site vitrine simple est livré en 2 semaines, un site e-commerce ou avec des fonctionnalités avancées en 3 à 4 semaines. Je vous donne un délai précis dès notre premier échange.'
  },
  {
    question: 'Que comprend le prix affiché ?',
    answer: 'Le prix est tout inclus : analyse de vos besoins, design sur mesure, développement, optimisation SEO technique, mise en ligne et formation à l\'utilisation. Aucune mauvaise surprise.'
  },
  {
    question: 'Puis-je modifier mon site moi-même après la livraison ?',
    answer: 'Oui. Je vous livre un site avec un système de gestion simple, et je vous forme pour que vous puissiez modifier vos textes, images et prix en toute autonomie. Si vous préférez me déléguer les modifications, un forfait maintenance est disponible.'
  },
  {
    question: 'Mon site sera-t-il visible sur Google ?',
    answer: 'L\'optimisation SEO technique (vitesse, balises, structure, sitemap) est incluse dans tous les packs. Pour du référencement naturel avancé (rédaction de contenu, backlinks), c\'est une prestation complémentaire que nous pouvons aborder ensemble.'
  },
  {
    question: 'Combien de révisions sont incluses ?',
    answer: 'Les révisions sont illimitées pendant toute la phase de création. Mon objectif est que vous soyez 100% satisfait avant la mise en ligne. Aucun compteur de retours n\'est déclenché.'
  },
  {
    question: 'Que se passe-t-il si je ne suis pas satisfait du résultat ?',
    answer: 'Je m\'engage à travailler avec vous jusqu\'à ce que le résultat vous convienne pleinement. Des maquettes sont validées avant le développement pour éviter toute mauvaise surprise. Si malgré tout vous n\'êtes pas satisfait, nous trouvons ensemble une solution.'
  },
  {
    question: 'Proposez-vous l\'hébergement et le nom de domaine ?',
    answer: 'Oui, l\'hébergement est inclus la première année dans le pack Starter. Je peux également gérer l\'achat et la configuration de votre nom de domaine. À partir de la 2ème année, l\'hébergement est facturé environ 10-15€/mois selon vos besoins.'
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className={styles.faq}>
      <div className={styles.container}>

        <div className={styles.header}>
          <AnimateOnScroll animation="fadeUp">
            <h2 className={styles.title}>Questions fréquentes</h2>
          </AnimateOnScroll>
          <AnimateOnScroll animation="fadeUp" delay={100}>
            <p className={styles.subtitle}>Tout ce que vous voulez savoir avant de vous lancer</p>
          </AnimateOnScroll>
        </div>

        <div className={styles.list}>
          {faqs.map((faq, index) => (
            <AnimateOnScroll key={index} animation="fadeUp" delay={index * 60}>
              <div
                className={`${styles.item} ${openIndex === index ? styles.itemOpen : ''}`}
                onClick={() => toggle(index)}
              >
                <div className={styles.question}>
                  <span>{faq.question}</span>
                  <div className={styles.icon}>
                    {openIndex === index
                      ? <Minus size={18} strokeWidth={2.5} />
                      : <Plus size={18} strokeWidth={2.5} />
                    }
                  </div>
                </div>
                <div className={`${styles.answer} ${openIndex === index ? styles.answerOpen : ''}`}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        <AnimateOnScroll animation="fadeUp" delay={200}>
          <div className={styles.cta}>
            <p>Vous avez une autre question ?</p>
            <a href="#contact" className={styles.ctaLink}>Écrivez-moi directement →</a>
          </div>
        </AnimateOnScroll>

      </div>
    </section>
  )
}
