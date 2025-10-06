import React from 'react';
import { FaLinkedin, FaMapMarkerAlt, FaEnvelope, FaPhone } from 'react-icons/fa';
import './Footer.css'; // Import the new CSS file

function Footer() {
  return (
    // We are renaming the class from 'contact-section' to 'footer' for clarity
    <div className="footer">
      <div className="contact-container">
        <h2 className="contact-title">Contact Us</h2>
        <div className="contact-info-row">
          <div className="contact-item">
            <FaMapMarkerAlt className="contact-icon" />
            <p>201, A-18, Mangal Bhairav, Nanded, Pune 41106, IN</p>
          </div>
          <div className="contact-item">
            <FaPhone className="contact-icon" />
            <a href="tel:+919172309785">+91 91723 09785</a>
          </div>
          <div className="contact-item">
            <FaEnvelope className="contact-icon" />
            <a href="mailto:nilsonitservices@gmail.com">nilsonitservices@gmail.com</a>
          </div>
          <div className="social-media">
            <a href="https://www.linkedin.com/in/nilson-it-services-a05702356/" target="_blank" rel="noopener noreferrer">
              <FaLinkedin className="social-icon" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;