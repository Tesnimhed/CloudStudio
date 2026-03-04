import React from 'react'
import { Camera, Video, Palette, Instagram, Image, PenTool } from 'lucide-react'
import SectionTitle from '../common/SectionTitle'
import Card from '../common/Card'
import '../../styles/services.css'

const Services = () => {
  const services = [
    {
      icon: <Camera size={40} />,
      title: 'Photographie',
      description: 'Portraits professionnels, shootings produits, événements et mode. Nous capturons l\'essence de vos moments les plus précieux.',
      items: ['Photographie portrait', 'Photographie produit', 'Photographie événementielle', 'Photographie mode'],
      color: '#14b8a6',
    },
    {
      icon: <Video size={40} />,
      title: 'Vidéographie',
      description: 'Vidéos promotionnelles, documentaires d\'entreprise et couverture d\'événements en direct pour un impact maximal.',
      items: ['Vidéos promotionnelles', 'Vidéos événementielles', 'Vidéos d\'entreprise', 'Montage professionnel'],
      color: '#2dd4bf',
    },
    {
      icon: <Palette size={40} />,
      title: 'Infographie & Design',
      description: 'Création de logos, chartes graphiques et supports de communication pour une identité visuelle forte et cohérente.',
      items: ['Création de logos', 'Chartes graphiques', 'Supports de communication', 'Design réseaux sociaux'],
      color: '#5eead4',
    },
    {
      icon: <PenTool size={40} />,
      title: 'Branding',
      description: 'Consultation en branding et rebranding pour donner à votre marque une identité visuelle percutante et mémorable.',
      items: ['Consultation branding', 'Définition des valeurs', 'Rebranding', 'Identité visuelle'],
      color: '#99f6e4',
    },
    {
      icon: <Instagram size={40} />,
      title: 'Gestion Réseaux Sociaux',
      description: 'Community management et stratégie de contenu pour booster votre présence en ligne et engager votre audience.',
      items: ['Community Management', 'Stratégie de contenu', 'Création de contenu', 'Analyse et reporting'],
      color: '#ccfbf1',
    },
    {
      icon: <Image size={40} />,
      title: 'Retouche & Post-production',
      description: 'Retouche photo avancée et post-production vidéo pour des visuels parfaits et professionnels.',
      items: ['Retouche photo', 'Color grading', 'Post-production vidéo', 'Optimisation web'],
      color: '#f0fdfa',
    },
  ]

  return (
    <section id="services" className="services section">
      <div className="container">
        <SectionTitle 
          title="Nos Services"
          subtitle="Découvrez notre expertise complète en création visuelle pour donner vie à vos projets"
        />

        <div className="services-grid">
          {services.map((service, index) => (
            <Card key={index} className="service-card">
              <div className="service-icon" style={{ color: service.color }}>
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-list">
                {service.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="service-item">
                    <span className="service-bullet"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services