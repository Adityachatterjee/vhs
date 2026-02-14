import detailsImage from '../../img/details.jpeg'; // Import your details.png
import './EmergencyBanner.css';

const EmergencyBanner = () => {
  return (
    <div className="emergency-banner" role="alert" aria-label="Emergency services available">
      {/* Background with details.png */}
      <div 
        className="banner-background"
        style={{ backgroundImage: `url(${detailsImage})` }}
      ></div>
      
      {/* Dark overlay for better text readability */}
      <div className="banner-overlay"></div>

      <div className="container">
        <div className="emergency-content">
          {/* Left Icon */}
          <div className="emergency-icon-wrapper">
            <div className="emergency-icon-pulse">
              <i className="fas fa-ambulance"></i>
            </div>
          </div>

          {/* Center Text */}
          <div className="emergency-text-wrapper">
            <h3>ADVANCE LIFE SUPPORT (ACLS) AMBULANCE</h3>
            <p className="emergency-tagline">
              <i className="fas fa-bolt"></i> 
              ICCU ON WHEELS with Ventilator Support
            </p>
            <p className="emergency-subtitle">
              <i className="fas fa-clock"></i> 
              24/7 Emergency Response • Critical Care Transport
            </p>
          </div>

          {/* Contact Buttons */}
          <div className="emergency-actions">
            <a
              href="tel:+918009979128"
              className="emergency-call-btn"
              aria-label="Call ambulance now"
            >
              <i className="fas fa-phone-alt"></i>
              <span>Call Ambulance</span>
            </a>
            <a
              href="https://wa.me/918009979128?text=Emergency%20ambulance%20needed%20immediately"
              className="emergency-whatsapp-btn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Request ambulance via WhatsApp"
            >
              <i className="fab fa-whatsapp"></i>
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyBanner;