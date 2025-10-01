// src/pages/Contact.jsx
import { useState } from 'react';
import { FaEnvelope, FaPhone, FaLinkedin, FaGithub, FaTwitter, FaPaperPlane, FaCalendarCheck, FaClock, FaMapMarkerAlt } from 'react-icons/fa';
import { motion as Motion } from 'framer-motion';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to a backend service
    setFormStatus('Thank you for your message! I\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
    
    // Clear status message after 5 seconds
    setTimeout(() => setFormStatus(''), 5000);
  };

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      label: "Email",
      value: "athulrajak@example.com",
      link: "mailto:athulrajak@example.com"
    },
    {
      icon: <FaPhone />,
      label: "Phone",
      value: "+1 (555) 123-4567",
      link: "tel:+15551234567"
    }
  ];

  const socialLinks = [
    {
      icon: <FaLinkedin />,
      label: "LinkedIn",
      url: "https://linkedin.com/in/athulrajak",
      color: "#0077b5"
    },
    {
      icon: <FaGithub />,
      label: "GitHub",
      url: "https://github.com/athulrajak",
      color: "#333"
    },
    {
      icon: <FaTwitter />,
      label: "Twitter",
      url: "https://twitter.com/athulrajak",
      color: "#1da1f2"
    }
  ];

  const quickFacts = [
    {
      icon: <FaCalendarCheck />,
      title: 'Calendly Slots',
      detail: 'Book a 25-minute discovery call this week.'
    },
    {
      icon: <FaClock />,
      title: 'Timezones',
      detail: 'Working comfortably across EST ↔ IST schedules.'
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'HQ',
      detail: 'Based in Kerala, collaborating worldwide.'
    }
  ];

  return (
    <div className="contact-container">
      <Motion.section 
        className="contact-hero"
        initial={{ opacity: 0, y: 60, rotateX: -8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
  <Motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
  >Get In Touch</Motion.h1>
  <Motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
  >Let's collaborate and create something amazing together!</Motion.p>
        <div className="contact-facts">
          {quickFacts.map((fact) => (
            <Motion.article
              key={fact.title}
              className="fact-card"
              whileHover={{ y: -8, scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            >
              <span className="fact-icon">{fact.icon}</span>
              <div>
                <h3>{fact.title}</h3>
                <p>{fact.detail}</p>
              </div>
            </Motion.article>
          ))}
        </div>
  </Motion.section>

      <div className="contact-content">
        {/* Contact Form */}
        <section className="contact-form-section">
          <h2>Send Me a Message</h2>
          <Motion.form 
            onSubmit={handleSubmit} 
            className="contact-form"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="subject">Subject *</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="What's this about?"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                placeholder="Tell me about your project or just say hello!"
              ></textarea>
            </div>
            
            <Motion.button 
              type="submit" 
              className="submit-btn"
              whileHover={{ y: -3, scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
            >
              <FaPaperPlane /> Send Message
            </Motion.button>
            
            {formStatus && <div className="form-status">{formStatus}</div>}
          </Motion.form>
        </section>

        {/* Contact Info */}
        <section className="contact-info-section">
          <h2>Contact Information</h2>
          
          <div className="contact-methods">
            {contactInfo.map((info) => (
              <Motion.a 
                key={info.label} 
                href={info.link} 
                className="contact-method"
                whileHover={{ x: 8 }}
                transition={{ type: 'spring', stiffness: 180, damping: 16 }}
              >
                <div className="contact-icon">{info.icon}</div>
                <div className="contact-details">
                  <span className="contact-label">{info.label}</span>
                  <span className="contact-value">{info.value}</span>
                </div>
              </Motion.a>
            ))}
          </div>

          <div className="social-section">
            <h3>Follow Me</h3>
            <div className="social-links">
              {socialLinks.map((social) => (
                <Motion.a 
                  key={social.label} 
                  href={social.url} 
                  className="social-link"
                  style={{ '--social-color': social.color }}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 8 }}
                  transition={{ type: 'spring', stiffness: 180, damping: 16 }}
                >
                  {social.icon}
                  <span>{social.label}</span>
                </Motion.a>
              ))}
            </div>
          </div>

          <div className="availability">
            <h3>Availability</h3>
            <p>
              I'm currently <span className="status available">available</span> for 
              freelance projects and full-time opportunities. Let's discuss how 
              we can work together!
            </p>
            <div className="availability-cta">
              <span className="pulse" />
              <div>
                <strong>Open for Q4 collaborations</strong>
                <p>Drop a message and I'll respond within 24 hours.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Contact;