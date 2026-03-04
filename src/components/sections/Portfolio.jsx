import React from 'react'
import { ExternalLink } from 'lucide-react'
import SectionTitle from '../common/SectionTitle'
import Card from '../common/Card'
import Button from '../common/Button'
import '../../styles/portfolio.css'

const Portfolio = () => {
  const projects = [
    {
      title: 'Shooting Mode',
      category: 'Photographie',
      description: 'Campagne publicitaire pour une marque de vêtements',
      image: 'project-1',
    },
    {
      title: 'Vidéo Corporate',
      category: 'Vidéographie',
      description: 'Vidéo de présentation d\'entreprise',
      image: 'project-2',
    },
    {
      title: 'Identité Visuelle',
      category: 'Branding',
      description: 'Création de logo et charte graphique complète',
      image: 'project-3',
    },
    {
      title: 'Événementiel',
      category: 'Photographie',
      description: 'Couverture d\'un événement d\'entreprise',
      image: 'project-4',
    },
    {
      title: 'Documentaire',
      category: 'Vidéographie',
      description: 'Film documentaire sur l\'artisanat local',
      image: 'project-5',
    },
    {
      title: 'Campagne Social Media',
      category: 'Design',
      description: 'Contenu visuel pour réseaux sociaux',
      image: 'project-6',
    },
  ]

  const categories = ['Tous', 'Photographie', 'Vidéographie', 'Branding', 'Design']

  return (
    <section id="portfolio" className="portfolio section">
      <div className="container">
        <SectionTitle 
          title="Notre Portfolio"
          subtitle="Découvrez nos réalisations et projets récents"
        />

        <div className="portfolio-filter">
          {categories.map((category, index) => (
            <button 
              key={index} 
              className={`filter-btn ${index === 0 ? 'active' : ''}`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <Card key={index} className="portfolio-card">
              <div className="portfolio-image">
                <div className="image-placeholder-portfolio">
                  <span>{project.category}</span>
                </div>
                <div className="portfolio-overlay">
                  <Button variant="primary" className="portfolio-btn">
                    <ExternalLink size={18} /> Voir le projet
                  </Button>
                </div>
              </div>
              <div className="portfolio-content">
                <span className="portfolio-category">{project.category}</span>
                <h3 className="portfolio-title">{project.title}</h3>
                <p className="portfolio-description">{project.description}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="portfolio-cta">
          <Button variant="outline">
            Voir tous les projets
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Portfolio