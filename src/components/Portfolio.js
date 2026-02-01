import AnimateOnScroll from './AnimateOnScroll'
import styles from './Portfolio.module.css'

export default function Portfolio() {
  const projects = [
    {
      title: 'E-commerce Mode',
      category: 'E-commerce',
      description: 'Boutique en ligne avec paiement sécurisé et gestion des stocks.',
      colorClass: 'blue'
    },
    {
      title: 'Restaurant Le Gourmet',
      category: 'Site Vitrine',
      description: 'Site élégant avec réservation en ligne et menu interactif.',
      colorClass: 'purple'
    },
    {
      title: 'Portfolio Artistique',
      category: 'Galerie',
      description: 'Galerie photo dynamique pour mettre en valeur les œuvres.',
      colorClass: 'orange'
    }
  ]

  return (
    <section id="portfolio" className={styles.portfolio}>
      <div className={styles.container}>
        <div className={styles.header}>
          <AnimateOnScroll animation="fadeUp">
            <h2 className={styles.title}>Réalisations</h2>
          </AnimateOnScroll>
          <AnimateOnScroll animation="fadeUp" delay={100}>
            <p className={styles.subtitle}>
              Projets qui font la différence
            </p>
          </AnimateOnScroll>
        </div>
        
        <div className={styles.grid}>
          {projects.map((project, index) => (
            <AnimateOnScroll 
              key={index} 
              animation={index % 2 === 0 ? 'fadeLeft' : 'fadeRight'}
              delay={index * 100}
            >
              <div className={styles.card}>
                <div className={`${styles.imageContainer} ${styles[project.colorClass]}`}>
                  <div className={styles.imageOverlay}></div>
                </div>
                <div className={styles.cardContent}>
                  <div className={styles.category}>
                    {project.category}
                  </div>
                  <h3 className={styles.cardTitle}>{project.title}</h3>
                  <p className={styles.cardDescription}>{project.description}</p>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}