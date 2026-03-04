import React from 'react'
import { ArrowRight, Camera, Video, Palette } from 'lucide-react'
import Button from '../common/Button'
import '../../styles/hero.css'

const Hero = () => {
  const features = [
    { icon: <Camera size={24} />, text: 'Photographie Professionnelle' },
    { icon: <Video size={24} />, text: 'Vidéographie Créative' },
    { icon: <Palette size={24} />, text: 'Design & Branding' },
  ]

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="hero-gradient"></div>
        <div className="hero-blobs">
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
          <div className="blob blob-3"></div>
        </div>
      </div>

      <div className="container hero-content">
        <div className="hero-text">
          <h1 className="hero-title animate-fade-in">
            Donnez vie à vos idées avec{' '}
            <span className="text-gradient">Cloud Studio</span>
          </h1>
          
          <p className="hero-subtitle animate-fade-in">
            Studio créatif spécialisé en photographie, vidéographie et design. 
            Nous transformons vos visions en réalités visuelles impactantes.
          </p>

          <div className="hero-features">
            {features.map((feature, index) => (
              <div key={index} className="hero-feature animate-fade-in">
                <span className="feature-icon">{feature.icon}</span>
                <span className="feature-text">{feature.text}</span>
              </div>
            ))}
          </div>

          <div className="hero-buttons animate-fade-in">
            <Button variant="primary">
              Découvrir nos services <ArrowRight size={20} />
            </Button>
            <Button variant="outline">
              Nous contacter
            </Button>
          </div>
        </div>

        <div className="hero-visual animate-float">
          <div className="hero-image-wrapper">
            <div className="hero-placeholder">
              <Camera size={80} />
              <p>Cloud Studio</p>
            </div>
          </div>
        </div>
      </div>

      {/* <div className="hero-scroll">
        <div className="scroll-indicator"></div>
      </div> */}
    </section>
  )
}

export default Hero