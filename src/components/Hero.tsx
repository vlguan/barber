import React from 'react';
import './Hero.css';

const Hero: React.FC = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container">
        <div className="hero-content fade-in-up">
          <div className="hero-text">
            <h1 className="hero-title">
              Welcome to <span className="highlight">MadClippers</span>
            </h1>
            <p className="hero-subtitle">
              Where style meets precision. Experience the art of traditional barbering 
              with modern techniques in the heart of the city.
            </p>
            <div className="hero-features">
              <div className="feature">
                <i className="fas fa-star"></i>
                <span>Premium Cuts</span>
              </div>
              <div className="feature">
                <i className="fas fa-clock"></i>
                <span>Quick Service</span>
              </div>
              <div className="feature">
                <i className="fas fa-award"></i>
                <span>Expert Barbers</span>
              </div>
            </div>
            <div className="hero-actions">
              <button className="cta-button primary pulse" onClick={scrollToContact}>
                <i className="fas fa-calendar-check"></i>
                Book Your Cut
              </button>
              <button className="cta-button secondary" onClick={() => window.open('https://instagram.com/madclippers', '_blank')}>
                <i className="fab fa-instagram"></i>
                Follow Us
              </button>
            </div>
          </div>
          
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">500+</span>
              <span className="stat-label">Happy Clients</span>
            </div>
            <div className="stat">
              <span className="stat-number">5</span>
              <span className="stat-label">Expert Barbers</span>
            </div>
            <div className="stat">
              <span className="stat-number">10+</span>
              <span className="stat-label">Years Experience</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="scroll-arrow">
          <i className="fas fa-chevron-down"></i>
        </div>
      </div>
    </section>
  );
};

export default Hero;
