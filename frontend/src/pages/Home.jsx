import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div>
      {/* ===== HERO SECTION ===== */}
      <section className="container" style={{ marginTop: '3rem', marginBottom: '3rem' }}>
        <div className="hero">
          <div className="hero-content">
            <h1>Book Doctor Appointments in Minutes</h1>
            <p>
              CarePlus Clinic makes it easy to schedule appointments with experienced doctors
              across multiple specializations. Get professional care at your convenience, anytime,
              anywhere.
            </p>
            <div className="hero-buttons">
              {!isAuthenticated ? (
                <>
                  <Link to="/register" className="btn btn-lg">
                    Get Started
                  </Link>
                  <Link to="/doctors" className="btn btn-lg btn-outline">
                    Browse Doctors
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/appointments" className="btn btn-lg">
                    Book Appointment
                  </Link>
                  <Link to="/doctors" className="btn btn-lg btn-outline">
                    View All Doctors
                  </Link>
                </>
              )}
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-placeholder">💊</div>
          </div>
        </div>
      </section>

      {/* ===== KEY FEATURES ===== */}
      <section className="container mt-4 mb-4">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2>Why Choose CarePlus?</h2>
          <p style={{ fontSize: '1.05rem', color: '#6b7280' }}>
            Healthcare made simple, professional, and accessible
          </p>
        </div>

        <div className="features">
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Online Booking</h3>
            <p>Book appointments 24/7 from anywhere. No phone calls, no waiting.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⭐</div>
            <h3>Verified Doctors</h3>
            <p>Choose from verified doctors with ratings and detailed profiles.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📅</div>
            <h3>Appointment Reminders</h3>
            <p>Never miss an appointment with automatic reminders and rescheduling options.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure & Private</h3>
            <p>Your medical information is encrypted and kept completely private.</p>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="container mt-4 mb-4">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2>How It Works</h2>
        </div>

        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Create Account</h3>
            <p>Sign up with your email and personal information to get started.</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Choose Doctor</h3>
            <p>Browse and select from our network of experienced healthcare professionals.</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Book Appointment</h3>
            <p>Select your preferred date and time, then confirm your appointment.</p>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <h3>Get Care</h3>
            <p>Attend your appointment and receive professional medical consultation.</p>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="container mt-4 mb-4">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2>What Our Patients Say</h2>
        </div>

        <div className="testimonials">
          <div className="testimonial">
            <div className="testimonial-text">
              "CarePlus made booking my appointment so easy! I was able to schedule with Dr.
              Johnson within minutes."
            </div>
            <div className="testimonial-author">John Smith</div>
            <div className="testimonial-role">Patient</div>
          </div>
          <div className="testimonial">
            <div className="testimonial-text">
              "The platform is user-friendly and the doctor profiles are very detailed. I felt
              confident choosing my specialist."
            </div>
            <div className="testimonial-author">Sarah Williams</div>
            <div className="testimonial-role">Patient</div>
          </div>
          <div className="testimonial">
            <div className="testimonial-text">
              "Excellent service! The booking system is efficient and the reminder system is very
              helpful."
            </div>
            <div className="testimonial-author">Michael Chen</div>
            <div className="testimonial-role">Patient</div>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      {!isAuthenticated && (
        <section className="container mt-4 mb-4">
          <div
            className="card"
            style={{
              textAlign: 'center',
              background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
              color: '#fff',
              padding: '3rem 2rem'
            }}
          >
            <h2 style={{ color: '#fff', marginBottom: '1rem' }}>Ready to Book Your Appointment?</h2>
            <p style={{ color: 'rgba(255,255,255,0.9)', marginBottom: '1.5rem', fontSize: '1.05rem' }}>
              Join thousands of patients who trust CarePlus for their healthcare needs.
            </p>
            <Link to="/register" className="btn btn-lg" style={{ background: '#fff', color: '#2563eb' }}>
              Get Started Now
            </Link>
          </div>
        </section>
      )}

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <p>&copy; 2024 CarePlus Clinic. All rights reserved.</p>
        <div className="social-links">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" title="Facebook">
            f
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" title="Twitter">
            𝕏
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" title="LinkedIn">
            in
          </a>
        </div>
      </footer>
    </div>
  );
}

export default Home;
