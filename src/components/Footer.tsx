import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <h3>MadClippers</h3>
              <span>Barber Shop</span>
            </div>
            <p className="footer-description">
              Where style meets precision. Experience the art of traditional barbering 
              with modern techniques in the heart of the city.
            </p>
            <div className="footer-social">
              <button 
                className="social-link instagram"
                onClick={() => window.open('https://instagram.com/madclippers', '_blank')}
              >
                <i className="fab fa-instagram"></i>
              </button>
              <button 
                className="social-link facebook"
                onClick={() => window.open('https://facebook.com/madclippers', '_blank')}
              >
                <i className="fab fa-facebook"></i>
              </button>
              <button 
                className="social-link twitter"
                onClick={() => window.open('https://twitter.com/madclippers', '_blank')}
              >
                <i className="fab fa-twitter"></i>
              </button>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><button onClick={() => scrollToSection('home')}>Home</button></li>
              <li><button onClick={() => scrollToSection('about')}>About</button></li>
              <li><button onClick={() => scrollToSection('services')}>Services</button></li>
              <li><button onClick={() => scrollToSection('instagram')}>Gallery</button></li>
              <li><button onClick={() => scrollToSection('contact')}>Contact</button></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Services</h4>
            <ul className="footer-links">
              <li><span>Classic Haircuts</span></li>
              <li><span>Beard Trimming</span></li>
              <li><span>Hot Towel Shave</span></li>
              <li><span>Hair Styling</span></li>
              <li><span>Kids Cuts</span></li>
              <li><span>Premium Package</span></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-item">
              <i className="fas fa-map-marker-alt"></i>
              <span>123 Main Street<br />Downtown, City 12345</span>
            </div>
            <div className="contact-item">
              <i className="fas fa-phone"></i>
              <span>(555) 123-4567</span>
            </div>
            <div className="contact-item">
              <i className="fas fa-envelope"></i>
              <span>info@madclippers.com</span>
            </div>
            <div className="contact-item">
              <i className="fas fa-clock"></i>
              <span>Mon-Fri: 9AM-8PM<br />Sat: 8AM-6PM<br />Sun: 10AM-5PM</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2024 MadClippers. All rights reserved.</p>
            <div className="footer-bottom-links">
              <button>Privacy Policy</button>
              <button>Terms of Service</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
