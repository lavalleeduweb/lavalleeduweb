import Header from '@/components/Header'
import Footer from '@/components/Footer'
import styles from './page.module.css'

export const metadata = {
  title: 'Mentions légales — Lavallee du Web',
  description: 'Mentions légales du site Lavallee du Web, création de sites internet à Saint-Brieuc.',
}

export default function MentionsLegales() {
  return (
    <>
      <Header />
      <main className={styles.page}>
        <div className={styles.container}>
          <h1 className={styles.title}>Mentions légales</h1>

          <section className={styles.section}>
            <h2 className={styles.heading}>1. Éditeur du site</h2>
            <p>Le site <strong>lavalléeduweb.fr</strong> est édité par :</p>
            <ul className={styles.list}>
              <li><strong>Nom :</strong> Mathieu Lavallee</li>
              <li><strong>Activité :</strong> Création de sites internet — Auto-entrepreneur</li>
              <li><strong>Adresse :</strong> Saint-Brieuc, Bretagne, France</li>
              <li><strong>Email :</strong> <a href="mailto:lavalleeduweb@gmail.com" className={styles.link}>lavalleeduweb@gmail.com</a></li>
              <li><strong>SIRET :</strong> [à compléter]</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>2. Hébergement</h2>
            <p>Le site est hébergé par :</p>
            <ul className={styles.list}>
              <li><strong>Société :</strong> Vercel Inc.</li>
              <li><strong>Adresse :</strong> 340 Pine Street, Suite 1900, San Francisco, CA 94104, États-Unis</li>
              <li><strong>Site :</strong> <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className={styles.link}>vercel.com</a></li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>3. Propriété intellectuelle</h2>
            <p>
              L'ensemble du contenu de ce site (textes, images, graphismes, logo, icônes, etc.) est la propriété exclusive de Mathieu Lavallee, sauf mentions contraires. Toute reproduction, distribution, modification ou utilisation de ces contenus sans autorisation préalable écrite est strictement interdite.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>4. Données personnelles</h2>
            <p>
              Les informations collectées via le formulaire de contact (nom, email, message) sont utilisées uniquement pour répondre aux demandes. Elles ne sont ni vendues, ni transmises à des tiers.
            </p>
            <p>
              Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d'un droit d'accès, de rectification et de suppression de vos données. Pour exercer ce droit, contactez-nous à : <a href="mailto:lavalleeduweb@gmail.com" className={styles.link}>lavalleeduweb@gmail.com</a>.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>5. Cookies</h2>
            <p>
              Ce site n'utilise pas de cookies à des fins de traçage ou publicitaires. Des cookies techniques essentiels au bon fonctionnement du site peuvent être utilisés.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>6. Responsabilité</h2>
            <p>
              Les informations fournies sur ce site sont données à titre indicatif. Mathieu Lavallee ne saurait être tenu responsable des erreurs ou omissions présentes sur le site, ni des dommages résultant de l'utilisation des informations présentées.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>7. Liens hypertextes</h2>
            <p>
              Ce site peut contenir des liens vers d'autres sites. Mathieu Lavallee n'est pas responsable du contenu de ces sites tiers et ne saurait être tenu responsable des dommages résultant de leur consultation.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>8. Droit applicable</h2>
            <p>
              Les présentes mentions légales sont soumises au droit français. Tout litige relatif à l'utilisation du site sera soumis à la compétence exclusive des tribunaux français.
            </p>
          </section>

          <p className={styles.updated}>Dernière mise à jour : décembre 2026</p>
        </div>
      </main>
      <Footer />
    </>
  )
}
