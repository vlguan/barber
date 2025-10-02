import React from 'react';
import './About.css';

const About: React.FC = () => {
  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">About MadClippers</h2>
            <p className="section-subtitle">
              Crafting exceptional haircuts and grooming experiences since 2010
            </p>
            
            <div className="about-description">
              <p>
                At MadClippers, we believe that a great haircut is more than just cutting hair – 
                it's about creating confidence, style, and making every client feel their absolute best. 
                Our team of skilled barbers combines traditional techniques with modern trends to deliver 
                exceptional results every time.
              </p>
              
              <p>
                From classic cuts to contemporary styles, beard trims to hot towel shaves, 
                we provide a full range of services in a welcoming, professional environment. 
                Our commitment to quality and attention to detail has made us the go-to destination 
                for discerning clients who demand excellence.
              </p>
            </div>

            <div className="about-values">
              <div className="value">
                <div className="value-icon">
                  <i className="fas fa-cut"></i>
                </div>
                <div className="value-content">
                  <h4>Precision</h4>
                  <p>Every cut is executed with meticulous attention to detail</p>
                </div>
              </div>
              
              <div className="value">
                <div className="value-icon">
                  <i className="fas fa-heart"></i>
                </div>
                <div className="value-content">
                  <h4>Passion</h4>
                  <p>We're passionate about our craft and dedicated to our clients</p>
                </div>
              </div>
              
              <div className="value">
                <div className="value-icon">
                  <i className="fas fa-handshake"></i>
                </div>
                <div className="value-content">
                  <h4>Trust</h4>
                  <p>Building lasting relationships through consistent quality service</p>
                </div>
              </div>
            </div>
          </div>

          <div className="about-image">
            <div className="image-placeholder">
              <i className="fas fa-camera"></i>
              <span>Professional Barber Shop Interior</span>
            </div>
            <div className="image-overlay">
              <div className="overlay-content">
                <h3>10+ Years</h3>
                <p>of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
