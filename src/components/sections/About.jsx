import React from 'react'
import { Award, Users, Target, Heart } from 'lucide-react'
import SectionTitle from '../common/SectionTitle'
import Button from '../common/Button'
import '../../styles/about.css'

const About = () => {
  const values = [
    {
      icon: <Award size={32} />,
      title: 'Excellence',
      description: 'Nous visons l\'excellence dans chaque projet, avec un souci constant du détail.',
    },
    {
      icon: <Heart size={32} />,
      title: 'Passion',
      description: 'La créativité et la passion guident chacune de nos réalisations.',
    },
    {
      icon: <Target size={32} />,
      title: 'Innovation',
      description: 'Nous restons à la pointe des dernières tendances et technologies.',
    },
    {
      icon: <Users size={32} />,
      title: 'Collaboration',
      description: 'Votre satisfaction est notre priorité, nous travaillons en étroite collaboration.',
    },
  ]

  const stats = [
    { number: '500+', label: 'Projets réalisés' },
    { number: '200+', label: 'Clients satisfaits' },
    { number: '5+', label: 'Années d\'expérience' },
    { number: '15+', label: 'Prix remportés' },
  ]

  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <SectionTitle 
              title="À Propos de Cloud Studio"
              subtitle="Votre partenaire créatif de confiance"
              centered={false}
            />
            
            <div className="about-text">
              <p>
                Chez <strong>Cloud Studio</strong>, nous croyons que chaque image raconte une histoire. 
                Depuis plus de 5 ans, nous accompagnons les entreprises et les particuliers dans la 
                création de contenus visuels impactants et mémorables.
              </p>
              <p>
                Notre équipe de professionnels passionnés met son expertise à votre service pour 
                donner vie à vos idées, que ce soit en photographie, vidéographie, design ou branding. 
                Nous combinons créativité, technique et écoute pour vous offrir des résultats qui 
                dépassent vos attentes.
              </p>
            </div>

            <div className="about-values">
              <h3 className="values-title">Nos Valeurs</h3>
              <div className="values-grid">
                {values.map((value, index) => (
                  <div key={index} className="value-card">
                    <div className="value-icon">{value.icon}</div>
                    <h4 className="value-title">{value.title}</h4>
                    <p className="value-description">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <Button variant="primary" className="about-cta">
              En savoir plus
            </Button>
          </div>

          <div className="about-stats-wrapper">
            <div className="about-stats">
              {stats.map((stat, index) => (
                <div key={index} className="stat-card">
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
            
            <div className="about-image">
              <div className="image-placeholder">
                <span>Cloud Studio</span>
                <p>Notre équipe à votre service</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About