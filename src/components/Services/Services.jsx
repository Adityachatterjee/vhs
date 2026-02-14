import detailsImage from '../../img/details.jpeg';
import './Services.css';

const Services = () => {
  const services = [
    {
      id: 'icu-nursing',
      icon: 'fas fa-hospital-user',
      title: 'ICU/ICU Trained Nursing Staff',
      description: 'Professional ICU-trained nurses for critical care at home with ventilator support and continuous monitoring.',
      features: [
        'Ventilator care specialists',
        'Critical care monitoring',
        'Medication administration',
        'Emergency response trained',
        '24/7 nurse availability'
      ],
      featured: true
    },
    {
      id: 'elder-care',
      icon: 'fas fa-user-friends',
      title: 'Elder Care & Baby Care Staff',
      description: 'Compassionate caregivers for senior citizens and infants with personalized care plans.',
      features: [
        'Daily assistance & companionship',
        'Medication management',
        'Personal hygiene care',
        'Feeding assistance',
        'Activity monitoring'
      ]
    },
    {
      id: 'neuro-care',
      icon: 'fas fa-brain',
      title: 'Neuro Patient Care at Home',
      description: 'Specialized care for stroke, paralysis, Parkinson’s, and other neurological conditions.',
      features: [
        'Stroke rehabilitation',
        'Paralysis care',
        'Mobility assistance',
        'Speech therapy support',
        'Cognitive exercises'
      ]
    },
    {
      id: 'tracheotomy',
      icon: 'fas fa-lungs',
      title: 'Tracheotomy Care',
      description: 'Expert care for tracheostomy patients including tube changing and suctioning.',
      features: [
        'Tracheostomy tube care',
        'Suctioning procedures',
        'Stoma site care',
        'Emergency protocol',
        'Infection prevention'
      ]
    },
    {
      id: 'attendants',
      icon: 'fas fa-users',
      title: 'Male & Female Attendants',
      description: 'Trained male and female attendants for patient care and assistance.',
      features: [
        'Personal care assistance',
        'Mobility support',
        'Household help',
        'Companionship',
        'Patient monitoring'
      ]
    },
    {
      id: 'doctor-visit',
      icon: 'fas fa-user-md',
      title: 'On-Call Doctor Visits',
      description: 'Qualified doctors available for home visits across Lucknow.',
      features: [
        'General physician visits',
        'Specialist consultations',
        'Health checkups',
        'Prescription services',
        'Follow-up care'
      ]
    }
  ];

  const additionalServices = [
    'IV Injection at Home',
    'ICU Setup at Home',
    'Medical Equipment Rental',
    'X-Ray at Home',
    'Lab Tests at Home',
    'Physiotherapy at Home',
    'Post-Operative Care',
    'Palliative Care'
  ];

  const physioServices = [
    'Lower back pain',
    'Frozen shoulder',
    'Knee pain',
    'Muscle pain',
    'Sciatica',
    'Paralysis',
    'Cerebral palsy',
    'Arthritis',
    'Post fracture rehabilitation',
    'Slip disc',
    'Joint stiffness',
    'Muscle strain',
    'Tennis elbow',
    'Brain injury',
    'Post surgery rehabilitation'
  ];

  const handleServiceInquiry = () => {
    const serviceList = services.map(service => `• ${service.title}`).join('\n');
    const additionalList = additionalServices.map(service => `• ${service}`).join('\n');
    const physioList = physioServices.map(service => `• ${service}`).join('\n');
    const message = `Hi VITALIS, I'm interested in healthcare services. Please provide details for:\n\nMAIN SERVICES:\n${serviceList}\n\nADDITIONAL SERVICES:\n${additionalList}\n\nPHYSIOTHERAPY SERVICES:\n${physioList}\n\nLocation: Lucknow`;
    const phoneNumber = "8009979128";
    window.open(`https://wa.me/91${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="services" className="section services-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">Our Services</span>
          <h2 className="section-title">Complete Home Healthcare</h2>
          <p className="section-description">
            Comprehensive medical care services delivered at your home by certified professionals
          </p>
        </div>

        {/* Director Card */}
        <div className="director-card">
          <div className="director-card-content">
            <span className="director-label">Director</span>
            <h3 className="director-name">POOJA YADAV</h3>
            <p className="director-tagline">Leading compassionate care since 2026</p>
          </div>
          <div className="director-card-pattern"></div>
        </div>

        {/* Details Image */}
        <div className="details-card">
          <div className="details-image-wrapper">
            <img 
              src={detailsImage} 
              alt="VITALIS Home Healthcare Services Details" 
              className="details-image"
              loading="lazy"
            />
          </div>
        </div>

        {/* Main Services Card */}
        <div className="services-card">
          <div className="services-card-header">
            <h3>Our Healthcare Services</h3>
            <p>Professional medical care available 24/7 at your doorstep</p>
          </div>
          
          {/* Services Grid */}
          <div className="services-grid">
            {services.map((service) => (
              <div key={service.id} className="service-card">
                <div className="service-icon">
                  <i className={service.icon}></i>
                </div>
                <div className="service-content">
                  <h4>{service.title}</h4>
                  <p>{service.description}</p>
                  <ul className="service-features">
                    {service.features.map((feature, index) => (
                      <li key={index}>
                        <i className="fas fa-check"></i>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Services */}
          <div className="additional-services">
            <div className="additional-header">
              <i className="fas fa-plus-circle"></i>
              <h4>Additional Services</h4>
            </div>
            <div className="service-tags">
              {additionalServices.map((service) => (
                <span key={service} className="service-tag">
                  {service}
                </span>
              ))}
            </div>
          </div>

          {/* Physiotherapy Services */}
          <div className="physio-services">
            <div className="physio-header">
              <i className="fas fa-bolt"></i>
              <h4>DR. SHANKARA'S PHYSIO REHABILITATION</h4>
            </div>
            <p className="physio-subheader">Specialized treatments at home for:</p>
            <div className="physio-grid">
              {physioServices.map((service) => (
                <div key={service} className="physio-item">
                  <i className="fas fa-check-circle"></i>
                  <span>{service}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Inquiry Button */}
          <div className="inquiry-section">
            <div className="inquiry-text">
              <i className="fas fa-shield-alt"></i>
              <p>All services include certified professionals, regular monitoring, and emergency support</p>
            </div>
            <button className="inquiry-button" onClick={handleServiceInquiry}>
              <i className="fab fa-whatsapp"></i>
              <span>Get Healthcare Services</span>
              <i className="fas fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;