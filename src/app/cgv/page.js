import Header from '@/components/Header'
import Footer from '@/components/Footer'
import styles from '../mentions-legales/page.module.css'

export const metadata = {
  title: 'Conditions Générales de Vente — Lavallee du Web',
  description: 'Conditions Générales de Vente de Lavallee du Web, création de sites internet à Saint-Brieuc.',
}

export default function CGV() {
  return (
    <>
      <Header />
      <main className={styles.page}>
        <div className={styles.container}>
          <h1 className={styles.title}>Conditions Générales de Vente</h1>

          <section className={styles.section}>
            <h2 className={styles.heading}>1. Parties</h2>
            <p>
              Les présentes Conditions Générales de Vente (CGV) régissent les relations entre :
            </p>
            <ul className={styles.list}>
              <li><strong>Le prestataire :</strong> Mathieu Lavallee, auto-entrepreneur exerçant sous le nom commercial Lavallee du Web, domicilié à Saint-Brieuc (22), France — <a href="mailto:lavalleeduweb@gmail.com" className={styles.link}>lavalleeduweb@gmail.com</a></li>
              <li><strong>Le client :</strong> toute personne physique ou morale passant commande d'une prestation de services.</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>2. Prestations proposées</h2>
            <p>Lavallee du Web propose les prestations suivantes :</p>
            <ul className={styles.list}>
              <li>Création de sites vitrines</li>
              <li>Création de sites e-commerce</li>
              <li>Refonte de sites existants</li>
              <li>Maintenance et mises à jour</li>
              <li>Optimisation SEO</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>3. Devis et commande</h2>
            <p>
              Toute prestation fait l'objet d'un devis gratuit, valable 30 jours à compter de sa date d'émission. La commande est ferme à réception du devis signé accompagné du versement de l'acompte prévu.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>4. Tarifs</h2>
            <p>
              Les prix indiqués sur le site et dans les devis sont exprimés en euros TTC. En tant qu'auto-entrepreneur bénéficiant de la franchise en base de TVA (article 293 B du CGI), la TVA n'est pas applicable — mention « TVA non applicable ».
            </p>
            <p>
              Les tarifs peuvent être modifiés à tout moment. Les prestations sont facturées au tarif en vigueur au moment de la signature du devis.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>5. Modalités de paiement</h2>
            <ul className={styles.list}>
              <li><strong>Acompte :</strong> 50 % à la signature du devis, avant le début des travaux.</li>
              <li><strong>Solde :</strong> 50 % à la livraison du projet, avant la mise en ligne.</li>
              <li><strong>Moyens de paiement acceptés :</strong> virement bancaire, PayPal.</li>
            </ul>
            <p>
              Tout retard de paiement entraîne l'application de pénalités au taux légal en vigueur, ainsi qu'une indemnité forfaitaire de recouvrement de 40 €.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>6. Délais de livraison</h2>
            <p>
              Les délais indicatifs sont précisés dans le devis. Ils courent à compter de la réception de l'acompte et de tous les éléments nécessaires à la réalisation (textes, images, identité graphique, accès, etc.). Tout retard imputable au client ne saurait engager la responsabilité de Lavallee du Web.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>7. Obligations du client</h2>
            <p>Le client s'engage à :</p>
            <ul className={styles.list}>
              <li>Fournir dans les délais convenus l'ensemble des contenus (textes, images, logos, documents) nécessaires à la réalisation du projet.</li>
              <li>S'assurer que les contenus fournis ne portent pas atteinte aux droits de tiers.</li>
              <li>Répondre aux demandes de validation dans un délai raisonnable.</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>8. Propriété intellectuelle</h2>
            <p>
              Le transfert de propriété des droits sur le site livré est effectif après règlement intégral de la prestation. Lavallee du Web se réserve le droit de mentionner la réalisation dans son portfolio, sauf demande contraire explicite du client.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>9. Garanties et responsabilité</h2>
            <p>
              Lavallee du Web s'engage à réaliser les prestations avec soin et professionnalisme. La responsabilité de Lavallee du Web est limitée au montant de la prestation concernée. Lavallee du Web ne saurait être tenu responsable des dommages indirects, pertes de données ou interruptions d'activité.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>10. Droit de rétractation</h2>
            <p>
              Conformément à l'article L221-28 du Code de la consommation, le droit de rétractation ne s'applique pas aux prestations de services pleinement exécutées avant la fin du délai de rétractation avec l'accord du consommateur. Pour les professionnels, aucun droit de rétractation n'est applicable.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>11. Résiliation</h2>
            <p>
              En cas d'annulation par le client après signature du devis, l'acompte versé reste acquis à Lavallee du Web en compensation du travail déjà réalisé. Si les travaux ont commencé, une facturation proportionnelle à l'avancement sera appliquée.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>12. Droit applicable — Litiges</h2>
            <p>
              Les présentes CGV sont soumises au droit français. En cas de litige, une solution amiable sera recherchée en priorité. À défaut, les tribunaux compétents du ressort de Saint-Brieuc seront saisis.
            </p>
          </section>

          <p className={styles.updated}>Dernière mise à jour : décembre 2026</p>
        </div>
      </main>
      <Footer />
    </>
  )
}
