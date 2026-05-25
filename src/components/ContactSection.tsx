'use client';

import React, { useState } from 'react';
import styles from './ContactSection.module.css';
import { personalInfo } from '@/data/personal';

const linkedInSocial = personalInfo.socials.find(s => s.name === 'LinkedIn');
const linkedInUrl = linkedInSocial?.url ?? 'https://linkedin.com/in/shoukath777';
const mediumSocial = personalInfo.socials.find(s => s.name === 'Medium');
const mediumUrl = mediumSocial?.url ?? 'https://medium.com/@heyshoukath';
const githubSocial = personalInfo.socials.find(s => s.name === 'GitHub');
const githubUrl = githubSocial?.url ?? 'https://github.com/shoukath-ali';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Using Formspree for form submission
    try {
      const response = await fetch('https://formspree.io/f/mldrkyyw', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitted(false), 3000);
      }
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  return (
    <div className={`${styles.section} w-full`} id="contact">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>📧 Get In Touch</h2>
          <p className={styles.subtitle}>
            Send me a message and let's discuss your next project
          </p>
        </div>

        <div className={styles.contactWrapper}>
          {/* Left: Contact Form */}
          <div className={styles.formSection}>
            <h4 className={styles.formTitle}>Send a message</h4>
            <form onSubmit={handleSubmit} className={styles.contactForm}>
              <div className={styles.formGroup}>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name *"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className={styles.input}
                />
              </div>
              <div className={styles.formGroup}>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email *"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className={styles.input}
                />
              </div>
              <div className={styles.formGroup}>
                <textarea
                  name="message"
                  placeholder="Your Message *"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className={styles.textarea}
                ></textarea>
              </div>
              <button type="submit" className={styles.submitBtn}>
                Send Message
              </button>
              {submitted && (
                <p className={styles.successMsg}>✓ Message sent successfully!</p>
              )}
            </form>
          </div>

          {/* Right: Contact Info */}
          <div className={styles.infoSection}>
            <h4 className={styles.infoTitle}>Get in touch</h4>
            
            <div className={styles.infoItem}>
              <span className={styles.infoIcon}>📱</span>
              <div>
                <h5>Phone</h5>
                <p>{personalInfo.phone}</p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.infoIcon}>📍</span>
              <div>
                <h5>Location</h5>
                <p>{personalInfo.location} 🇺🇸</p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.infoIcon}>✉️</span>
              <div>
                <h5>Email</h5>
                <p>
                  <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
                </p>
              </div>
            </div>

            <div className={styles.socialLinks}>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                title="GitHub"
              >
                <svg className={styles.icon} viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a
                href={mediumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                title="Medium"
              >
                <svg className={styles.icon} viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42c1.87 0 3.38 2.88 3.38 6.42M24 12c0 2.98-.46 5.4-1.03 5.4-.57 0-1.04-2.42-1.04-5.4s.47-5.4 1.04-5.4c.57 0 1.03 2.42 1.03 5.4z"/>
                </svg>
              </a>
              <a
                href={linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                title="LinkedIn"
              >
                <svg className={styles.icon} viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.731-2.004 1.437-.103.25-.129.599-.129.948v5.42h-3.554s.045-8.789 0-9.707h3.554v1.375c.427-.659 1.191-1.599 2.897-1.599 2.117 0 3.704 1.384 3.704 4.362v5.569zM5.337 8.855c-1.144 0-1.915-.759-1.915-1.71 0-.955.771-1.71 1.96-1.71 1.188 0 1.914.755 1.939 1.71 0 .951-.751 1.71-1.984 1.71zm1.6 11.597H3.738V9.045h3.199v11.407zM22.224 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.224 0z"/>
                </svg>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className={styles.socialLink}
                title="Email"
              >
                <svg className={styles.icon} viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
