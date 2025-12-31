// Clients.jsx
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTree, faLeaf, faChartLine, faFileAlt, faMapMarkedAlt } from '@fortawesome/free-solid-svg-icons'; // Install Font Awesome if not already
import '../styles/clients.css';

const Clients = () => {
  return (
    <div className="clients-container">
      <h2 className="section-title">Our Services</h2> {/* Adjusted to match site's casing */}
      <h3 className="section-subtitle">Our Environmental Services Include</h3>
      <div className="services-grid">
        <div className="service-item">
          <FontAwesomeIcon icon={faTree} className="service-icon" />
          <h4>Afforestation & Reforestation Projects</h4>
          <p>We design and implement large-scale tree planting initiatives to restore degraded land, improve biodiversity, and combat climate change through carbon sequestration.</p>
        </div>
        <div className="service-item">
          <FontAwesomeIcon icon={faLeaf} className="service-icon" />
          <h4>Carbon Footprint Offset Programs</h4>
          <p>Our certified offset programs allow businesses to neutralize emissions through verified carbon sequestration projects like reforestation and habitat restoration.</p>
        </div>
        <div className="service-item">
          <FontAwesomeIcon icon={faChartLine} className="service-icon" />
          <h4>Eco-Maintenance & Monitoring</h4>
          <p>Ongoing care and ecological monitoring ensure long-term health of restored environments, with data-driven insights to track vegetation growth, soil quality, and ecosystem recovery.</p>
        </div>
        <div className="service-item">
          <FontAwesomeIcon icon={faFileAlt} className="service-icon" />
          <h4>Environmental Impact Reports & Compliance</h4>
          <p>We deliver detailed environmental assessments aligned with regulatory standards, helping you navigate compliance, minimize risks, and operate sustainably.</p>
        </div>
        <div className="service-item">
          <FontAwesomeIcon icon={faMapMarkedAlt} className="service-icon" />
          <h4>Sustainable Land Use & Site Planning</h4>
          <p>Strategic planning for sustainable land development that balances ecological preservation with human needs.</p>
        </div>
      </div>

      <section className="cta-section">
        <div className="cta-box">
          <h2>
            Interested in learning how our forestry testing solutions can support your mission?
          </h2>
          <p>
            Visit our Contact Us page for more information, expert advice, or tailored support.
            Let Enviro Forest help you achieve smarter, greener forest management.
          </p>
          <a href="/contact" className="cta-btn">
            Connect Now »
          </a>
        </div>
      </section>
    </div>
  );
};

export default Clients;