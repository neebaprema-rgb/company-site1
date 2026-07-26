import React, { useState } from 'react'
import './App.css'

const services = [
  {
    title: "Software Development",
    desc: "Custom software solutions that scale with your business."
  },
  {
    title: "Cloud Integration",
    desc: "Seamless cloud technology to boost your operational efficiency."
  },
  {
    title: "Cybersecurity",
    desc: "Protect your digital assets with our advanced security services."
  },
]

export default function App() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value})
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Thank you, ${formData.name}! We'll get back to you soon.`)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <div className="app">
      {/* Hero Section */}
      <section className="hero" id="hero">
        <div className="container">
          <h1>Innovate Your Future with Tech Solutions</h1>
          <p>Leading IT services tailored for modern businesses.</p>
          <a href="#contact" className="btn-primary">Get in Touch</a>
        </div>
      </section>

      {/* Services Section */}
      <section className="services" id="services">
        <div className="container">
          <h2>Our Services</h2>
          <div className="services-grid">
            {services.map((service, i) => (
              <div key={i} className="service-card">
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="container">
          <h2>About Us</h2>
          <p>
            We are a team of passionate IT professionals dedicated to delivering cutting-edge technology solutions.
            With years of experience, we help businesses transform digitally with innovative and secure tech.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="container">
          <h2>Contact Us</h2>
          <form onSubmit={handleSubmit} className="contact-form">
            <input 
              type="text" 
              name="name" 
              placeholder="Your Name" 
              required 
              value={formData.name} 
              onChange={handleChange} 
            />
            <input 
              type="email" 
              name="email" 
              placeholder="Your Email" 
              required 
              value={formData.email} 
              onChange={handleChange} 
            />
            <textarea 
              name="message" 
              rows="5" 
              placeholder="Your Message" 
              required 
              value={formData.message} 
              onChange={handleChange} 
            ></textarea>
            <button type="submit" className="btn-primary">Send Message</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© 2024 Tech Solutions Pvt Ltd. All rights reserved.</p>
          <p>
            <a href="#hero">Back to Top</a>
          </p>
        </div>
      </footer>
    </div>
  )
}
