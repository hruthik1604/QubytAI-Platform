import React from 'react';
import { Play } from 'lucide-react';
import HeroVisual from './HeroVisual';
import { heroData } from '../mock';

const Hero = () => {
  return (
    <section className="dark-full-container hero-section" style={{ paddingTop: '100px', paddingBottom: '80px' }}>
      <div className="dark-content-container">
        <div className="hero-split">
          <div className="hero-content">
            <h1 className="hero-headline gradient-text" style={{ marginBottom: '24px' }}>
              {heroData.headline}
            </h1>

            <p className="body-large" style={{ marginBottom: '40px', maxWidth: '540px', color: 'var(--text-secondary)' }}>
              {heroData.subheadline}
            </p>

            <div className="hero-actions">
              <button
                className="btn-primary"
                onClick={() => {
                  const contactElement = document.querySelector('#contact');
                  if (contactElement) {
                    contactElement.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                  }
                }}
              >
                Get Started Now
              </button>
              {/* TODO: replace href="#" with the demo video/page link */}
              <a
                className="btn-secondary"
                href="https://www.youtube.com/watch?v=sQCLUqSoZp4"
                aria-label="Watch Demo"
              >
                <Play size={18} />
                Watch Demo
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

