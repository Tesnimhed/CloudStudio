import React, { useState } from 'react'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import SectionTitle from '../common/SectionTitle'
import Button from '../common/Button'
import '../../styles/contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Formulaire soumis:', formData)
    alert('Merci pour votre message ! Nous vous recontacterons bientôt.')
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: '',
    })
  }

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      title: 'Email',
      value: 'contact@cloudstudio.com',
      href: 'mailto:contact@cloudstudio.com',
    },
    {
      icon: <Phone size={24} />,
      title: 'Téléphone',
      value: '+33 6 12 34 56 78',
      href: 'tel:+33612345678',
    },
    {
      icon: <MapPin size={24} />,
      title: 'Adresse',
      value: 'Paris, France',
      href: '#',
    },
  ]

  const services = [
    'Photographie',
    'Vidéographie',
    'Infographie & Design',
    'Branding',
    'Gestion Réseaux Sociaux',
    'Autre',
  ]

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <SectionTitle 
          title="Contactez-nous"
          subtitle="Prêt à donner vie à votre projet ? Discutons-en ensemble !"
        />

        <div className="contact-grid">
          <div className="contact-info">
            <h3 className="contact-info-title">Parlons de votre projet</h3>
            <p className="contact-info-text">
              Nous sommes là pour répondre à toutes vos questions et vous accompagner 
              dans la réalisation de vos projets créatifs. N'hésitez pas à nous contacter !
            </p>

            <div className="contact-details">
              {contactInfo.map((info, index) => (
                <a key={index} href={info.href} className="contact-detail">
                  <div className="contact-detail-icon">{info.icon}</div>
                  <div className="contact-detail-content">
                    <span className="contact-detail-title">{info.title}</span>
                    <span className="contact-detail-value">{info.value}</span>
                  </div>
                </a>
              ))}
            </div>

            <div className="contact-hours">
              <h4>Horaires d'ouverture</h4>
              <p>Lundi - Vendredi: 9h00 - 18h00</p>
              <p>Samedi: Sur rendez-vous</p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Nom complet *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Votre nom"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="votre@email.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Téléphone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+33 6 12 34 56 78"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="service">Service souhaité *</label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">Sélectionnez un service</option>
                {services.map((service, index) => (
                  <option key={index} value={service}>{service}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Votre message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                placeholder="Décrivez votre projet..."
              ></textarea>
            </div>

            <Button type="submit" variant="primary" className="form-submit">
              <Send size={20} /> Envoyer le message
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact