import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api';

function Appointments() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [filter, setFilter] = useState({ status: '', fromDate: '' });
  const [form, setForm] = useState({
    doctorId: '',
    date: '',
    slot: '',
    reason: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadAppointments();
    if (user?.role === 'patient') {
      loadDoctors();
    }
  }, [user]);

  const loadAppointments = async () => {
    setLoading(true);
    try {
      setError('');
      const params = new URLSearchParams();
      if (filter.status) params.append('status', filter.status);
      if (filter.fromDate) params.append('fromDate', filter.fromDate);
      
      const res = await api.get(`/api/appointments?${params}`);
      setAppointments(res.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  const loadDoctors = async () => {
    try {
      const res = await api.get('/api/auth/doctors');
      setDoctors(res.data || []);
    } catch (err) {
      console.error('Failed to load doctors:', err);
    }
  };

  const loadAvailableSlots = async (doctorId, date) => {
    if (!doctorId || !date) return;
    try {
      const dateObj = new Date(date);
      const dateStr = dateObj.toISOString().split('T')[0];
      const res = await api.get(`/api/appointments/available-slots/${doctorId}`, {
        params: { date: dateStr }
      });
      setAvailableSlots(res.data.availableSlots || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load available slots');
      setAvailableSlots([]);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === 'doctorId' || name === 'date') {
      const updatedForm = { ...form, [name]: value };
      loadAvailableSlots(updatedForm.doctorId, updatedForm.date);
    }
  };

  const handleCreateAppointment = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const dateObj = new Date(form.date);
      const payload = {
        doctorId: form.doctorId,
        date: dateObj.toISOString(),
        slot: form.slot || null,
        reason: form.reason
      };

      await api.post('/api/appointments', payload);
      setSuccess('Appointment booked successfully!');
      setForm({ doctorId: '', date: '', slot: '', reason: '' });
      setShowCreateForm(false);
      setAvailableSlots([]);
      loadAppointments();
    } catch (err) {
      const details = err.response?.data?.details;
      const msg = Array.isArray(details)
        ? details.join(', ')
        : err.response?.data?.message || 'Failed to create appointment';
      setError(msg);
    }
  };

  const handleStatusUpdate = async (id, status, cancelReason = '') => {
    setError('');
    setSuccess('');

    try {
      const payload = { status };
      if (status === 'cancelled') {
        const reason = prompt('Please enter cancellation reason:');
        if (!reason) return;
        payload.cancelReason = reason;
      }

      await api.put(`/api/appointments/${id}/status`, payload);
      setSuccess(`Appointment ${status} successfully!`);
      loadAppointments();
    } catch (err) {
      setError(err.response?.data?.message || `Failed to update appointment`);
    }
  };

  const handleCancelAppointment = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) return;

    setError('');
    setSuccess('');

    try {
      await api.delete(`/api/appointments/${id}`);
      setSuccess('Appointment cancelled successfully!');
      loadAppointments();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to cancel appointment');
    }
  };

  return (
    <div className="container">
      {/* Page Header */}
      <div style={{ marginBottom: '2.5rem', marginTop: '2rem' }}>
        <h1>Appointments</h1>
        <p className="subtitle">Manage and track your medical appointments</p>
      </div>

      {/* Messages */}
      {error && (
        <div className="error-message" style={{ marginBottom: '1.5rem', padding: '1rem', borderLeft: '4px solid #EF4444' }}>
          <span style={{ marginRight: '0.5rem' }}>⚠️</span> {error}
        </div>
      )}
      {success && (
        <div className="success-message" style={{ marginBottom: '1.5rem', padding: '1rem', borderLeft: '4px solid #10B981' }}>
          <span style={{ marginRight: '0.5rem' }}>✓</span> {success}
        </div>
      )}

      {/* Book Appointment Section - Patient Only */}
      {user?.role === 'patient' && !showCreateForm && (
        <div 
          className="card" 
          style={{ 
            marginBottom: '2rem',
            borderTop: '4px solid var(--primary)',
            cursor: 'pointer',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.boxShadow = 'var(--shadow-lg)'}
          onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'var(--shadow)'}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-main)' }}>📅 Book a New Appointment</h3>
              <p style={{ margin: 0, color: 'var(--text-muted)' }}>Select a doctor and schedule your visit</p>
            </div>
            <button 
              className="btn btn-primary" 
              onClick={() => setShowCreateForm(true)}
              style={{ whiteSpace: 'nowrap' }}
            >
              ➕ Book Now
            </button>
          </div>
        </div>
      )}

      {/* Create Appointment Form - Modal Style */}
      {user?.role === 'patient' && showCreateForm && (
        <div className="card" style={{ marginBottom: '2rem', borderTop: '4px solid var(--primary)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ margin: 0 }}>Create New Appointment</h2>
            <button
              onClick={() => setShowCreateForm(false)}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                color: 'var(--text-muted)'
              }}
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleCreateAppointment} className="form">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div className="form-group">
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--text-main)' }}>
                  Select Doctor *
                </label>
                <select
                  name="doctorId"
                  value={form.doctorId}
                  onChange={handleFormChange}
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    fontFamily: 'inherit'
                  }}
                >
                  <option value="">Choose a doctor</option>
                  {doctors.map(doc => (
                    <option key={doc._id} value={doc._id}>
                      {doc.name} - {doc.specialization}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--text-main)' }}>
                  Select Date *
                </label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleFormChange}
                  required
                  min={new Date().toISOString().split('T')[0]}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    fontFamily: 'inherit'
                  }}
                />
              </div>
            </div>

            {availableSlots.length > 0 && (
              <div className="form-group" style={{ marginTop: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--text-main)' }}>
                  Select Time Slot *
                </label>
                <select
                  name="slot"
                  value={form.slot}
                  onChange={handleFormChange}
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    fontFamily: 'inherit'
                  }}
                >
                  <option value="">Choose a time</option>
                  {availableSlots.map(slot => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </div>
            )}

            <div className="form-group" style={{ marginTop: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--text-main)' }}>
                Reason for Visit
              </label>
              <textarea
                name="reason"
                value={form.reason}
                onChange={handleFormChange}
                rows="3"
                placeholder="Describe your symptoms or reason for visit..."
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit',
                  resize: 'vertical'
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                ✓ Book Appointment
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowCreateForm(false)}
                style={{ flex: 1 }}
              >
                ✕ Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Status Filter */}
      <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <h3 style={{ margin: 0, minWidth: '150px' }}>
          {user?.role === 'patient' ? '📋 My Appointments' : '📅 All Appointments'}
        </h3>
        <select
          value={filter.status}
          onChange={(e) => {
            setFilter({ ...filter, status: e.target.value });
          }}
          style={{
            padding: '0.6rem 0.85rem',
            borderRadius: '8px',
            border: '1px solid var(--border)',
            fontSize: '0.95rem',
            cursor: 'pointer'
          }}
        >
          <option value="">All Status</option>
          <option value="pending">⏳ Pending</option>
          <option value="confirmed">✓ Confirmed</option>
          <option value="cancelled">✕ Cancelled</option>
        </select>
      </div>

      {/* Appointments List or Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <p style={{ color: 'var(--text-muted)' }}>Loading appointments...</p>
        </div>
      ) : appointments.length === 0 ? (
        <div 
          style={{
            backgroundColor: '#F0F4FF',
            border: '2px dashed var(--primary)',
            borderRadius: '12px',
            padding: '3rem',
            textAlign: 'center'
          }}
        >
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>
            {user?.role === 'patient' ? '📭 No appointments yet. ' : '📭 No appointments found. '}
            <br />
            {user?.role === 'patient' && 'Go to "All Doctors" to book one!'}
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          {appointments.map((apt) => (
            <div key={apt._id} className="card" style={{ borderLeft: '4px solid var(--primary)' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: '1.5rem', alignItems: 'start' }}>
                {/* Doctor Avatar */}
                {user.role === 'patient' && apt.doctor?.photoUrl && (
                  <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    background: 'linear-gradient(135deg, var(--primary-light) 0%, #E8E5FF 100%)'
                  }}>
                    <img 
                      src={apt.doctor.photoUrl} 
                      alt={apt.doctor.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                )}

                {/* Appointment Details */}
                <div>
                  {user.role === 'patient' ? (
                    <>
                      <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-main)' }}>
                        Dr. {apt.doctor?.name}
                      </h3>
                      <p style={{ margin: '0.25rem 0', color: 'var(--text-muted)' }}>
                        🏥 <strong>{apt.doctor?.specialization}</strong> · {apt.doctor?.location}
                      </p>
                      <p style={{ margin: '0.5rem 0', color: 'var(--text-main)', fontWeight: '600' }}>
                        📅 {new Date(apt.date).toLocaleDateString('en-US', { 
                          weekday: 'short', 
                          month: 'short', 
                          day: 'numeric', 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                        {apt.slot && ` · ${apt.slot}`}
                      </p>
                      {apt.doctor?.clinicName && (
                        <p style={{ margin: '0.25rem 0', color: 'var(--text-muted)' }}>
                          📍 {apt.doctor.clinicName}
                        </p>
                      )}
                    </>
                  ) : (
                    <>
                      <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-main)' }}>
                        👤 {apt.patient?.name}
                      </h3>
                      <p style={{ margin: '0.5rem 0', color: 'var(--text-main)', fontWeight: '600' }}>
                        📅 {new Date(apt.date).toLocaleDateString('en-US', { 
                          weekday: 'short', 
                          month: 'short', 
                          day: 'numeric', 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                        {apt.slot && ` · ${apt.slot}`}
                      </p>
                      {apt.reason && (
                        <p style={{ margin: '0.5rem 0', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                          "{apt.reason}"
                        </p>
                      )}
                    </>
                  )}
                </div>

                {/* Status and Actions */}
                <div style={{ textAlign: 'right', minWidth: '150px' }}>
                  <div style={{ marginBottom: '1rem' }}>
                    <span className={`status-badge status-${apt.status}`} style={{
                      display: 'inline-block',
                      padding: '0.4rem 0.9rem',
                      borderRadius: '20px',
                      fontWeight: '600',
                      fontSize: '0.85rem'
                    }}>
                      {apt.status === 'pending' && '⏳ Pending'}
                      {apt.status === 'confirmed' && '✓ Confirmed'}
                      {apt.status === 'cancelled' && '✕ Cancelled'}
                    </span>
                  </div>

                  {user.role === 'patient' && apt.status !== 'cancelled' && (
                    <button
                      className="btn btn-danger"
                      onClick={() => handleCancelAppointment(apt._id)}
                      style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}
                    >
                      Cancel
                    </button>
                  )}

                  {user.role === 'doctor' && apt.status === 'pending' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <button
                        className="btn btn-success"
                        onClick={() => handleStatusUpdate(apt._id, 'confirmed')}
                        style={{ fontSize: '0.85rem', padding: '0.5rem 0.8rem' }}
                      >
                        ✓ Confirm
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleStatusUpdate(apt._id, 'cancelled')}
                        style={{ fontSize: '0.85rem', padding: '0.5rem 0.8rem' }}
                      >
                        ✕ Decline
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Appointments;