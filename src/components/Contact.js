'use client'

import { useState, useEffect } from 'react'
import emailjs from '@emailjs/browser'
import { EMAILJS_CONFIG } from '@/config/emailjs'
import AnimateOnScroll from './AnimateOnScroll'
import { usePlan } from './PlanContext'
import styles from './Contact.module.css'

export default function Contact() {
  const { selectedPlan } = usePlan()
  
  const [formData, setFormData] = useState({
    from_name: '',
    from_email: '',
    plan: '',
    message: ''
  })
  
  const [status, setStatus] = useState({
    type: '',
    message: ''
  })

  // Mettre à jour le plan quand il est sélectionné depuis Pricing
  useEffect(() => {
    if (selectedPlan) {
      setFormData(prev => ({ ...prev, plan: selectedPlan }))
    }
  }, [selectedPlan])

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.from_name || !formData.from_email || !formData.message) {
      setStatus({
        type: 'error',
        message: 'Veuillez remplir tous les champs obligatoires'
      })
      return
    }

    setStatus({
      type: 'sending',
      message: 'Envoi en cours...'
    })

    try {
      const result = await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        {
          from_name: formData.from_name,
          from_email: formData.from_email,
          plan: formData.plan || 'Non spécifié',
          message: formData.message
        },
        EMAILJS_CONFIG.publicKey
      )

      console.log('Email envoyé avec succès:', result)
      
      setStatus({
        type: 'success',
        message: '✅ Message envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.'
      })
      
      setFormData({
        from_name: '',
        from_email: '',
        plan: '',
        message: ''
      })
      
      setTimeout(() => {
        setStatus({ type: '', message: '' })
      }, 5000)
      
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error)
      
      setStatus({
        type: 'error',
        message: '❌ Erreur lors de l\'envoi. Veuillez réessayer ou nous contacter directement.'
      })
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    
    if (status.type === 'error') {
      setStatus({ type: '', message: '' })
    }
  }

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <div className={styles.header}>
          <AnimateOnScroll animation="fadeUp">
            <h2 className={styles.title}>Démarrons ensemble</h2>
          </AnimateOnScroll>
          <AnimateOnScroll animation="fadeUp" delay={100}>
            <p className={styles.subtitle}>
              Parlons de votre projet
            </p>
          </AnimateOnScroll>
        </div>
        
        <AnimateOnScroll animation="fadeUp" delay={200}>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label htmlFor="from_name" className={styles.label}>
                Nom <span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                id="from_name"
                name="from_name"
                value={formData.from_name}
                onChange={handleChange}
                required
                className={styles.input}
                placeholder="Votre nom"
                disabled={status.type === 'sending'}
              />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="from_email" className={styles.label}>
                Email <span className={styles.required}>*</span>
              </label>
              <input
                type="email"
                id="from_email"
                name="from_email"
                value={formData.from_email}
                onChange={handleChange}
                required
                className={styles.input}
                placeholder="votre@email.com"
                disabled={status.type === 'sending'}
              />
            </div>

            {/* Nouveau champ : Plan sélectionné */}
            <div className={styles.formGroup}>
              <label htmlFor="plan" className={styles.label}>
                Offre souhaitée
              </label>
              <select
                id="plan"
                name="plan"
                value={formData.plan}
                onChange={handleChange}
                className={styles.select}
                disabled={status.type === 'sending'}
              >
                <option value="">Sélectionnez une offre (optionnel)</option>
                <option value="Starter">Starter - 499€/projet</option>
                <option value="Pro">Pro - 999€/projet</option>
                <option value="Premium">Premium - 1999€/projet</option>
                <option value="Autre">Autre / Sur mesure</option>
              </select>
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="message" className={styles.label}>
                Message <span className={styles.required}>*</span>
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                className={styles.textarea}
                placeholder="Parlez-nous de votre projet..."
                disabled={status.type === 'sending'}
              />
            </div>
            
            {status.message && (
              <div className={`${styles.statusMessage} ${styles[status.type]}`}>
                {status.message}
              </div>
            )}
            
            <button 
              type="submit" 
              className={styles.submitButton}
              disabled={status.type === 'sending'}
            >
              {status.type === 'sending' ? (
                <>
                  <span className={styles.spinner}></span>
                  Envoi en cours...
                </>
              ) : (
                'Envoyer le message'
              )}
            </button>
          </form>
        </AnimateOnScroll>

        <AnimateOnScroll animation="fadeUp" delay={300}>
          <div className={styles.contactInfo}>
            <p className={styles.contactInfoText}>
              Vous préférez nous contacter directement ?
            </p>
            <div className={styles.contactMethods}>
              <a href="mailto:contact@lavallee-du-web.fr" className={styles.contactMethod}>
                📧 lavalleeduweb@gmail.com
              </a>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}