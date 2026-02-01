import Image from 'next/image'
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Github } from 'lucide-react'
import styles from './Footer.module.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const services = [
    { name: 'Design UI/UX', href: '#services' },
    { name: 'Développement Web', href: '#services' },
    { name: 'SEO & Analytics', href: '#services' },
    { name: 'E-commerce', href: '#services' },
  ]

  const company = [
    { name: 'À propos', href: '#accueil' },
    { name: 'Nos réalisations', href: '#portfolio' },
    { name: 'Tarifs', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
  ]

  const legal = [
    { name: 'Mentions légales', href: '#' },
    { name: 'Politique de confidentialité', href: '#' },
    { name: 'CGV', href: '#' },
    { name: 'Cookies', href: '#' },
  ]

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com', color: '#1877F2' },
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com', color: '#1DA1F2' },
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com', color: '#E4405F' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com', color: '#0A66C2' },
    { name: 'GitHub', icon: Github, href: 'https://github.com', color: '#181717' },
  ]

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Section principale */}
        <div className={styles.mainContent}>
          {/* Colonne 1 : Logo + Description */}
          <div className={styles.column}>
            <div className={styles.logoSection}>
              <Image 
                src="/images/logoV2.png" 
                alt="Logo Lavallee du Web" 
                width={48} 
                height={48}
                className={styles.logoImage}
              />
              <h3 className={styles.logoText}>Lavallee du Web</h3>
            </div>
            <p className={styles.description}>
              Agence de création web spécialisée dans le développement de sites modernes et performants.
            </p>
            {/* Réseaux sociaux */}
            <div className={styles.socialLinks}>
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialLink}
                    aria-label={social.name}
                    style={{ '--hover-color': social.color }}
                  >
                    <Icon size={20} />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Colonne 2 : Services */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Services</h4>
            <ul className={styles.linkList}>
              {services.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className={styles.link}>
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 3 : Entreprise */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Entreprise</h4>
            <ul className={styles.linkList}>
              {company.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className={styles.link}>
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 4 : Contact */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Contact</h4>
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <Mail size={18} className={styles.contactIcon} />
                <a href="mailto:contact@lavallee-du-web.fr" className={styles.contactLink}>
                  lavalleeduweb@gmail.com
                </a>
              </li>
              <li className={styles.contactItem}>
                <MapPin size={18} className={styles.contactIcon} />
                <span className={styles.contactText}>
                  Saint-Brieuc, Bretagne
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Ligne de séparation */}
        <div className={styles.divider}></div>

        {/* Section inférieure */}
        <div className={styles.bottomSection}>
          <p className={styles.copyright}>
            © {currentYear} Lavallee du Web. Tous droits réservés.
          </p>
          <div className={styles.legalLinks}>
            {legal.map((item, index) => (
              <span key={item.name}>
                <a href={item.href} className={styles.legalLink}>
                  {item.name}
                </a>
                {index < legal.length - 1 && <span className={styles.separator}>•</span>}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}