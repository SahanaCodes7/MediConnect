import React from 'react';
import { Link } from 'react-router-dom';

function About() {
  return (
    <div className="container-small">
      <div className="card-header" style={{ marginTop: '2rem' }}>
        <h1>About CarePlus Clinic</h1>
      </div>

      <div className="card">
        <h2>Our Mission</h2>
        <p>
          CarePlus Clinic is dedicated to making healthcare accessible, affordable, and convenient
          for everyone. We believe that quality medical care should be just a few clicks away.
        </p>
        <p>
          Our online appointment platform connects patients with verified, experienced doctors across
          multiple specializations, allowing you to receive the care you need, when you need it.
        </p>
      </div>

      <div className="card">
        <h2>Why We Started</h2>
        <p>
          We recognized that booking doctor appointments was unnecessarily complicated. Long phone
          queues, limited availability information, and inconvenient hours made accessing healthcare
          frustrating for patients.
        </p>
        <p>
          CarePlus was born from a simple idea: use technology to make healthcare more accessible
          and efficient for everyone.
        </p>
      </div>

      <div className="card">
        <h2>Our Values</h2>
        <div className="grid-2">
          <div>
            <h3>Accessibility</h3>
            <p>Healthcare should be available to everyone, anytime, anywhere.</p>
          </div>
          <div>
            <h3>Quality</h3>
            <p>We partner with verified, experienced healthcare professionals.</p>
          </div>
          <div>
            <h3>Trust</h3>
            <p>Your privacy and security are our top priorities.</p>
          </div>
          <div>
            <h3>Efficiency</h3>
            <p>We make appointment booking quick and hassle-free.</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>Contact Us</h2>
        <p>
          Have questions? We'd love to hear from you!
        </p>
        <div style={{ marginTop: '1.5rem' }}>
          <p>
            <strong>Email:</strong> support@careplus.clinic
          </p>
          <p>
            <strong>Phone:</strong> 1-800-CARE-PLUS (1-800-227-3758)
          </p>
          <p>
            <strong>Address:</strong> CarePlus Medical Center, 123 Health Street, Medical City, MC 12345
          </p>
        </div>
      </div>

      <div
        className="card"
        style={{
          textAlign: 'center',
          background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
          color: '#fff',
          padding: '2rem'
        }}
      >
        <h2 style={{ color: '#fff', marginBottom: '1rem' }}>Ready to Get Started?</h2>
        <p style={{ color: 'rgba(255,255,255,0.9)', marginBottom: '1.5rem' }}>
          Book your appointment with CarePlus today.
        </p>
        <Link to="/register" className="btn" style={{ background: '#fff', color: '#2563eb' }}>
          Create Account
        </Link>
      </div>
    </div>
  );
}

export default About;
