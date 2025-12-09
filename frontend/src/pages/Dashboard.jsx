import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';

function Dashboard() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchAppointments();
    if (user?.role === 'admin') {
      fetchAdminStats();
    }
  }, [user]);

  const fetchAppointments = async () => {
    try {
      const res = await api.get('/api/appointments?limit=5');
      setAppointments(res.data.data);
    } catch (err) {
      console.error('Error fetching appointments:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchAdminStats = async () => {
    try {
      const res = await api.get('/api/admin/stats');
      setStats(res.data);
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  };

  const getNextAppointment = () => {
    const today = new Date();
    return appointments.find(apt => new Date(apt.date) >= today && apt.status !== 'cancelled');
  };

  if (user?.role === 'patient') {
    const nextApt = getNextAppointment();
    return (
      <div>
        <div className="card">
          <h2>Welcome, {user.name} 👋</h2>
          <p style={{ color: '#666', marginBottom: '20px' }}>
            Patient Dashboard - Manage your appointments
          </p>

          {nextApt ? (
            <div style={{
              backgroundColor: '#f0f7ff',
              border: '1px solid #0066cc',
              borderRadius: '8px',
              padding: '20px',
              marginBottom: '20px'
            }}>
              <h3 style={{ marginTop: 0, color: '#0066cc' }}>📅 Next Appointment</h3>
              <p><strong>Doctor:</strong> {nextApt.doctor.name}</p>
              <p><strong>Specialization:</strong> {nextApt.doctor.specialization}</p>
              <p><strong>Date:</strong> {new Date(nextApt.date).toLocaleDateString()}</p>
              {nextApt.slot && <p><strong>Time:</strong> {nextApt.slot}</p>}
              <p><strong>Status:</strong> <span style={{ color: '#ff9900' }}>{nextApt.status}</span></p>
            </div>
          ) : (
            <div style={{
              backgroundColor: '#fff3cd',
              border: '1px solid #ffc107',
              borderRadius: '8px',
              padding: '20px',
              marginBottom: '20px'
            }}>
              <p>No upcoming appointments scheduled.</p>
            </div>
          )}

          <Link to="/appointments" className="btn">
            🗓️ Book New Appointment
          </Link>
        </div>
      </div>
    );
  }

  if (user?.role === 'doctor') {
    const todayAppointments = appointments.filter(apt => {
      const aptDate = new Date(apt.date);
      const today = new Date();
      return aptDate.toDateString() === today.toDateString() && apt.status !== 'cancelled';
    });

    return (
      <div>
        <div className="card">
          <h2>Welcome, Dr. {user.name} 👨‍⚕️</h2>
          <p style={{ color: '#666', marginBottom: '20px' }}>
            Doctor Dashboard - Manage your schedule
          </p>

          <div style={{
            backgroundColor: '#e8f5e9',
            border: '1px solid #4caf50',
            borderRadius: '8px',
            padding: '20px',
            marginBottom: '20px'
          }}>
            <h3 style={{ marginTop: 0, color: '#2e7d32' }}>📊 Today's Schedule</h3>
            {todayAppointments.length > 0 ? (
              <div>
                <p style={{ marginBottom: '15px' }}>
                  <strong>{todayAppointments.length}</strong> appointment(s) today
                </p>
                {todayAppointments.map(apt => (
                  <div key={apt._id} style={{
                    backgroundColor: '#fff',
                    padding: '10px',
                    marginBottom: '10px',
                    borderRadius: '5px',
                    borderLeft: '4px solid #4caf50'
                  }}>
                    <p><strong>{apt.patient.name}</strong> - {apt.slot || 'No time specified'}</p>
                    <small style={{ color: '#666' }}>Status: {apt.status}</small>
                  </div>
                ))}
              </div>
            ) : (
              <p>No appointments scheduled for today.</p>
            )}
          </div>

          <Link to="/appointments" className="btn">
            📋 View All Appointments
          </Link>
        </div>
      </div>
    );
  }

  if (user?.role === 'admin') {
    return (
      <div>
        <div className="card">
          <h2>Admin Dashboard 🔐</h2>
          <p style={{ color: '#666', marginBottom: '20px' }}>
            System Statistics and Overview
          </p>

          {stats && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px', marginBottom: '20px' }}>
              <div style={{
                backgroundColor: '#f3e5f5',
                padding: '15px',
                borderRadius: '8px',
                borderLeft: '4px solid #9c27b0'
              }}>
                <p style={{ margin: 0, color: '#666', fontSize: '0.9em' }}>Total Users</p>
                <p style={{ margin: '10px 0 0 0', fontSize: '1.8em', fontWeight: 'bold', color: '#9c27b0' }}>
                  {stats.totalUsers}
                </p>
              </div>
              <div style={{
                backgroundColor: '#e3f2fd',
                padding: '15px',
                borderRadius: '8px',
                borderLeft: '4px solid #2196f3'
              }}>
                <p style={{ margin: 0, color: '#666', fontSize: '0.9em' }}>Patients</p>
                <p style={{ margin: '10px 0 0 0', fontSize: '1.8em', fontWeight: 'bold', color: '#2196f3' }}>
                  {stats.totalPatients}
                </p>
              </div>
              <div style={{
                backgroundColor: '#e8f5e9',
                padding: '15px',
                borderRadius: '8px',
                borderLeft: '4px solid #4caf50'
              }}>
                <p style={{ margin: 0, color: '#666', fontSize: '0.9em' }}>Doctors</p>
                <p style={{ margin: '10px 0 0 0', fontSize: '1.8em', fontWeight: 'bold', color: '#4caf50' }}>
                  {stats.totalDoctors}
                </p>
              </div>
              <div style={{
                backgroundColor: '#fff3e0',
                padding: '15px',
                borderRadius: '8px',
                borderLeft: '4px solid #ff9800'
              }}>
                <p style={{ margin: 0, color: '#666', fontSize: '0.9em' }}>Total Appointments</p>
                <p style={{ margin: '10px 0 0 0', fontSize: '1.8em', fontWeight: 'bold', color: '#ff9800' }}>
                  {stats.totalAppointments}
                </p>
              </div>
            </div>
          )}

          <Link to="/admin" className="btn">
            📊 Go to Admin Panel
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Welcome, {user?.name}</h2>
      <p>Role: <strong>{user?.role}</strong></p>
    </div>
  );
}

export default Dashboard;