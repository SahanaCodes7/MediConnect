import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  // Unique specialties from seed data
  const specialties = [
    'General Practitioner',
    'Cardiologist',
    'Pediatrician',
    'Dermatologist',
    'Neurologist',
    'Orthopedic Surgeon',
    'Dentist',
    'Ophthalmologist'
  ];

  // Specialty icons - using professional medical icons from CDN
  const specialtyIcons = {
    'General Practitioner': 'https://img.icons8.com/color/96/000000/medical-doctor.png',
    'Cardiologist': 'https://img.icons8.com/color/96/000000/cardiology.png',
    'Pediatrician': 'https://img.icons8.com/color/96/000000/pediatrician.png',
    'Dermatologist': 'https://img.icons8.com/color/96/000000/skin-care.png',
    'Neurologist': 'https://img.icons8.com/color/96/000000/brain.png',
    'Orthopedic Surgeon': 'https://img.icons8.com/color/96/000000/bone.png',
    'Dentist': 'https://img.icons8.com/color/96/000000/tooth.png',
    'Ophthalmologist': 'https://img.icons8.com/color/96/000000/eyes.png'
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await api.get('/api/auth/doctors');
      setDoctors(res.data);
    } catch (err) {
      setError('Failed to load doctors. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };


  const handleSpecialtySelect = (specialty) => {
    if (selectedSpecialty === specialty) {
      setSelectedSpecialty('');
      setFilteredDoctors([]);
    } else {
      setSelectedSpecialty(specialty);
      const filtered = doctors.filter((doc) => doc.specialization === specialty);
      setFilteredDoctors(filtered);
    }
  };

  const handleBookAppointment = (doctor) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    navigate('/appointments', { state: { preselectedDoctor: doctor } });
  };

  return (
    <div className="container">
      {/* Page Title */}
      <div style={{ marginBottom: '2.5rem', marginTop: '2rem' }}>
        <h1>Find a Doctor</h1>
        <p className="subtitle">
          Browse through our extensive list of trusted doctors, schedule your appointment hassle-free.
        </p>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>Loading doctors...</p>
        </div>
      ) : (
        <div className="doctors-container">
          {/* SIDEBAR - SPECIALTIES */}
          <div className="doctors-sidebar">
            {specialties.map((specialty) => (
              <button
                key={specialty}
                className={`specialty-btn ${selectedSpecialty === specialty ? 'active' : ''}`}
                onClick={() => handleSpecialtySelect(specialty)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  justifyContent: 'flex-start'
                }}
              >
                <img 
                  src={specialtyIcons[specialty]} 
                  alt={specialty}
                  style={{ width: '24px', height: '24px' }}
                />
                <span>{specialty}</span>
              </button>
            ))}
          </div>

          {/* MAIN - DOCTOR CARDS */}
          <div style={{ flex: 1 }}>
            {selectedSpecialty && (
              <p style={{ marginBottom: '1.5rem', color: 'var(--text-muted)', fontSize: '1rem' }}>
                {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? 's' : ''} available in{' '}
                <strong>{selectedSpecialty}</strong>
              </p>
            )}

            {filteredDoctors.length === 0 ? (
              <div style={{
                backgroundColor: '#F0F4FF',
                border: '2px dashed var(--primary)',
                borderRadius: '12px',
                padding: '2.5rem',
                textAlign: 'center',
                color: 'var(--text-muted)'
              }}>
                {selectedSpecialty ? (
                  <p style={{ fontSize: '1.05rem' }}>No doctors found for {selectedSpecialty}. Try another specialty.</p>
                ) : (
                  <p style={{ fontSize: '1.05rem' }}>Select a specialty to view available doctors →</p>
                )}
              </div>
            ) : (
              <div className="doctors-grid">
                {filteredDoctors.map((doctor) => (
                  <div key={doctor._id} className="doctor-card">
                    {/* Avatar Container with Availability Badge */}
                    <div className="doctor-avatar-container">
                      {doctor.photoUrl ? (
                        <img
                          src={doctor.photoUrl}
                          alt={doctor.name}
                          className="doctor-avatar"
                        />
                      ) : (
                        <div
                          className="doctor-avatar"
                          style={{
                            background: 'linear-gradient(135deg, var(--primary-light) 0%, #E8E5FF 100%)',
                            fontSize: '3.5rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--primary)'
                          }}
                        >
                          👨‍⚕️
                        </div>
                      )}
                      {/* Availability Badge */}
                      <div
                        className="availability-badge available"
                        style={{
                          position: 'absolute',
                          top: '12px',
                          right: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          background: 'rgba(255, 255, 255, 0.95)',
                          padding: '0.4rem 0.8rem',
                          borderRadius: '20px',
                          fontSize: '0.8rem',
                          fontWeight: '700',
                          color: 'var(--success)',
                          backdropFilter: 'blur(4px)'
                        }}
                      >
                        <span
                          style={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            background: 'var(--success)'
                          }}
                        ></span>
                        Available
                      </div>
                    </div>

                    {/* Doctor Info */}
                    <div className="doctor-info">
                      <h3 className="doctor-name">{doctor.name}</h3>
                      <p className="doctor-specialty">{doctor.specialization}</p>

                      {doctor.clinicName && (
                        <p className="doctor-detail">
                          <span>🏥</span> {doctor.clinicName}
                        </p>
                      )}

                      {doctor.location && (
                        <p className="doctor-detail">
                          <span>📍</span> {doctor.location}
                        </p>
                      )}

                      {doctor.experienceYears > 0 && (
                        <p className="doctor-detail">
                          <span>📅</span> {doctor.experienceYears}+ years experience
                        </p>
                      )}

                      {/* Rating */}
                      <div className="doctor-rating">
                        <span className="doctor-rating-stars">★</span>
                        <span>{doctor.rating ? doctor.rating.toFixed(1) : '4.5'}</span>
                      </div>

                      {doctor.about && (
                        <p
                          style={{
                            fontSize: '0.85rem',
                            color: 'var(--text-muted)',
                            margin: '0.75rem 0',
                            lineHeight: 1.4,
                            fontStyle: 'italic'
                          }}
                        >
                          "{doctor.about}"
                        </p>
                      )}

                      {/* Book Button */}
                      <button
                        className="btn btn-primary btn-block"
                        onClick={() => handleBookAppointment(doctor)}
                        style={{
                          marginTop: 'auto',
                          fontWeight: '600',
                          padding: '0.85rem'
                        }}
                      >
                        📅 Book Appointment
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Doctors;
