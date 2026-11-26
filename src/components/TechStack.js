import styles from './TechStack.module.css'

const techs = [
  { name: 'Next.js',     color: '#000000' },
  { name: 'React',       color: '#61DAFB' },
  { name: 'TypeScript',  color: '#3178C6' },
  { name: 'Tailwind CSS',color: '#06B6D4' },
  { name: 'Node.js',     color: '#339933' },
  { name: 'PostgreSQL',  color: '#4169E1' },
  { name: 'Vercel',      color: '#000000' },
  { name: 'Stripe',      color: '#635BFF' },
]

export default function TechStack() {
  return (
    <div className={styles.wrapper}>
      <p className={styles.label}>Technologies maîtrisées</p>
      <div className={styles.track}>
        {/* On duplique pour l'effet de défilement infini */}
        {[...techs, ...techs].map((tech, i) => (
          <div key={i} className={styles.badge}>
            <span
              className={styles.dot}
              style={{ background: tech.color === '#000000' ? '#374151' : tech.color }}
            />
            {tech.name}
          </div>
        ))}
      </div>
    </div>
  )
}
