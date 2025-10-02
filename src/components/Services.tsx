import React from 'react';
import './Services.css';

const Services: React.FC = () => {
  const services = [
    {
      icon: 'fas fa-cut',
      title: 'Classic Haircuts',
      description: 'Traditional and modern cuts tailored to your style and face shape.',
      price: 'From $30',
      features: ['Consultation', 'Shampoo & Cut', 'Styling']
    },
    {
      icon: 'fas fa-user-tie',
      title: 'Beard Trimming',
      description: 'Professional beard shaping and trimming for the perfect look.',
      price: 'From $20',
      features: ['Trim & Shape', 'Hot Towel', 'Beard Oil']
    },
    {
      icon: 'fas fa-spa',
      title: 'Hot Towel Shave',
      description: 'Luxury traditional shave experience with hot towels and premium products.',
      price: 'From $40',
      features: ['Hot Towel', 'Premium Shave', 'Aftershave']
    },
    {
      icon: 'fas fa-magic',
      title: 'Hair Styling',
      description: 'Professional styling for special occasions and everyday looks.',
      price: 'From $25',
      features: ['Styling', 'Products', 'Finishing Touch']
    },
    {
      icon: 'fas fa-child',
      title: 'Kids Cuts',
      description: 'Fun and comfortable haircuts for children of all ages.',
      price: 'From $20',
      features: ['Kid-Friendly', 'Quick Service', 'Fun Experience']
    },
    {
      icon: 'fas fa-star',
      title: 'Premium Package',
      description: 'Complete grooming experience including cut, shave, and styling.',
      price: 'From $75',
      features: ['Full Service', 'Hot Towel', 'Premium Products']
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="services section">
      <div className="container">
        <h2 className="section-title">Our Services</h2>
        <p className="section-subtitle">
          Professional grooming services delivered with precision and care
        </p>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card fade-in-up">
              <div className="service-icon">
                <i className={service.icon}></i>
              </div>
              
              <div className="service-content">
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                
                <ul className="service-features">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex}>
                      <i className="fas fa-check"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <div className="service-footer">
                  <span className="service-price">{service.price}</span>
                  <button className="book-service-btn" onClick={scrollToContact}>
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="services-cta">
          <h3>Ready for a fresh new look?</h3>
          <p>Book your appointment today and experience the MadClippers difference</p>
          <button className="cta-button primary pulse" onClick={scrollToContact}>
            <i className="fas fa-calendar-check"></i>
            Schedule Appointment
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
