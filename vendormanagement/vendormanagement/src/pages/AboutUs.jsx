import React from 'react';
import { FaHeart, FaShieldAlt, FaLightbulb, FaHandsHelping, FaLinkedin, FaMapMarkerAlt, FaEnvelope, FaPhone } from 'react-icons/fa';
import './AboutUs.css';

function AboutUs() {
  return (
    <div className="about-us-page-container">
      <div className="page-content">
        <div className="about-section">
          <h1 className="about-title">Empowering Your Vendor Relationships</h1>
          <p className="about-description">
            Our Vendor Management solution is designed to streamline and automate your entire vendor lifecycle. From seamless onboarding to efficient contract management and performance tracking, our platform helps you build stronger, more reliable, and profitable vendor partnerships. We provide you with the tools to gain complete visibility, reduce risks, and optimize your supply chain.
          </p>
        </div>
        <div className="why-choose-us-section">
          <h2 className="section-title">Why Partner With Us?</h2>
          <div className="why-grid">
            <div className="why-card">
              <FaHeart className="why-icon" />
              <h3>Relationship Focused</h3>
              <p>We are a company that believes in building long-term, trustworthy relationships. Our platform provides the tools to foster communication and collaboration, ensuring every partnership is a success.</p>
            </div>
            <div className="why-card">
              <FaShieldAlt className="why-icon" />
              <h3>Risk Reduction</h3>
              <p>Our tailored approach helps you identify and mitigate potential risks with detailed vendor assessments, compliance tracking, and automated alerts to protect your business.</p>
            </div>
            <div className="why-card">
              <FaLightbulb className="why-icon" />
              <h3>Intuitive Insights</h3>
              <p>We provide a single source of truth for all your vendor data. Our dashboard and reporting tools give you actionable insights to make smarter, data-driven decisions.</p>
            </div>
            <div className="why-card">
              <FaHandsHelping className="why-icon" />
              <h3>Dedicated Support</h3>
              <p>Our dedicated team is committed to your success. We offer personalized support to ensure you get the most out of our platform, solving your challenges every step of the way.</p>
            </div>
          </div>
        </div>
        
        <div className="testimonials-section">
          <h2 className="section-title">What Our Clients Say !!</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <h3>Mr. Amit Sharma</h3>
              <p>"Implementing this vendor management system has saved us countless hours. We now have a single, transparent view of all our contracts and can easily track vendor performance. It's a game-changer for our business."</p>
            </div>
            <div className="testimonial-card">
              <h3>Mr. Jatin Verma</h3>
              <p>"The team behind this software is truly exceptional. Not only is the platform incredibly powerful and easy to use, but their support team is also responsive and genuinely committed to helping us succeed."</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="contact-section">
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
    </div>
  );
}

export default AboutUs;