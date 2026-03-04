import React from 'react'
import { Instagram, Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from 'lucide-react'
import '../../styles/footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const services = [
    'Photographie',
    'Vidéographie',
    'Infographie & Design',
    'Branding',
    'Gestion Réseaux Sociaux',
  ]

  const contactInfo = [
    { icon: <Mail size={20} />, label: 'Email', value: 'contact@cloudstudio.com' },
    { icon: <Phone size={20} />, label: 'Téléphone', value: '+33 6 12 34 56 78' },
    { icon: <MapPin size={20} />, label: 'Adresse', value: 'Paris, France' },
  ]

  const socialLinks = [
    { icon: <Instagram size={20} />, href: '#', label: 'Instagram' },
    { icon: <Facebook size={20} />, href: '#', label: 'Facebook' },
    { icon: <Twitter size={20} />, href: '#', label: 'Twitter' },
    { icon: <Linkedin size={20} />, href: '#', label: 'LinkedIn' },
  ]

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Logo & Description */}
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-cloud">☁️</div>
              <span className="logo-text">Cloud Studio</span>
            </div>
            <p className="footer-description">
              Votre partenaire créatif pour la photographie, la vidéographie et le design. 
              Nous donnons vie à vos idées avec passion et professionnalisme.
            </p>
            <div className="footer-social">
              {socialLinks.map((social, index) => (
                <a 
                  key={index} 
                  href={social.href} 
                  className="social-link"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="footer-column">
            <h3 className="footer-title">Nos Services</h3>
            <ul className="footer-list">
              {services.map((service, index) => (
                <li key={index} className="footer-item">
                  <a href="#services" className="footer-link">{service}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-column">
            <h3 className="footer-title">Contact</h3>
            <ul className="footer-contact">
              {contactInfo.map((info, index) => (
                <li key={index} className="contact-item">
                  <span className="contact-icon">{info.icon}</span>
                  <div>
                    <span className="contact-label">{info.label}</span>
                    <span className="contact-value">{info.value}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>&copy; {currentYear} Cloud Studio. Tous droits réservés.</p>
          <div className="footer-links">
            <a href="#" className="footer-bottom-link">Mentions légales</a>
            <a href="#" className="footer-bottom-link">Politique de confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer