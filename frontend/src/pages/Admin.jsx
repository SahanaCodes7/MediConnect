import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api';

function Admin() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [summary, setSummary] = useState(null);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userFilter, setUserFilter] = useState({ role: '', search: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    loadAdminData();
  }, [userFilter]);

  const loadAdminData = async () => {
    setLoading(true);
    try {
      setError('');
      const params = new URLSearchParams();
      if (userFilter.role) params.append('role', userFilter.role);
      if (userFilter.search) params.append('search', userFilter.search);

      const [usersRes, summaryRes, statsRes] = await Promise.all([
        api.get(`/api/admin/users?${params}`),
        api.get('/api/admin/appointments/summary'),
        api.get('/api/admin/stats')
      ]);

      setUsers(usersRes.data.data || []);
      setSummary(summaryRes.data);
      setStats(statsRes.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="card"><p>Loading admin data...</p></div>;
  }

  return (
    <div>
      <div className="card">
        <h2>🔐 Admin Panel</h2>

        {error && <div className="error-message">{error}</div>}

        {/* Statistics Cards */}
        {stats && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '15px',
            marginBottom: '30px'
          }}>
            <div style={{
              backgroundColor: '#f3e5f5',
              padding: '20px',
              borderRadius: '8px',
              borderLeft: '4px solid #9c27b0'
            }}>
              <p style={{ margin: 0, color: '#666', fontSize: '0.9em' }}>Total Users</p>
              <p style={{ margin: '10px 0 0 0', fontSize: '2em', fontWeight: 'bold', color: '#9c27b0' }}>
                {stats.totalUsers}
              </p>
            </div>
            <div style={{
              backgroundColor: '#e3f2fd',
              padding: '20px',
              borderRadius: '8px',
              borderLeft: '4px solid #2196f3'
            }}>
              <p style={{ margin: 0, color: '#666', fontSize: '0.9em' }}>Patients</p>
              <p style={{ margin: '10px 0 0 0', fontSize: '2em', fontWeight: 'bold', color: '#2196f3' }}>
                {stats.totalPatients}
              </p>
            </div>
            <div style={{
              backgroundColor: '#e8f5e9',
              padding: '20px',
              borderRadius: '8px',
              borderLeft: '4px solid #4caf50'
            }}>
              <p style={{ margin: 0, color: '#666', fontSize: '0.9em' }}>Doctors</p>
              <p style={{ margin: '10px 0 0 0', fontSize: '2em', fontWeight: 'bold', color: '#4caf50' }}>
                {stats.totalDoctors}
              </p>
            </div>
            <div style={{
              backgroundColor: '#fff3e0',
              padding: '20px',
              borderRadius: '8px',
              borderLeft: '4px solid #ff9800'
            }}>
              <p style={{ margin: 0, color: '#666', fontSize: '0.9em' }}>Total Appointments</p>
              <p style={{ margin: '10px 0 0 0', fontSize: '2em', fontWeight: 'bold', color: '#ff9800' }}>
                {stats.totalAppointments}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Appointment Summary */}
      <div className="card">
        <h3>📊 Appointment Summary</h3>

        {summary && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '15px',
            marginBottom: '20px'
          }}>
            <div style={{
              backgroundColor: '#fff3cd',
              padding: '15px',
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              <p style={{ margin: 0, fontSize: '0.9em', color: '#666' }}>Pending</p>
              <p style={{ margin: '10px 0 0 0', fontSize: '1.8em', fontWeight: 'bold', color: '#ff9800' }}>
                {summary.byStatus.pending}
              </p>
            </div>
            <div style={{
              backgroundColor: '#d4edda',
              padding: '15px',
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              <p style={{ margin: 0, fontSize: '0.9em', color: '#666' }}>Confirmed</p>
              <p style={{ margin: '10px 0 0 0', fontSize: '1.8em', fontWeight: 'bold', color: '#28a745' }}>
                {summary.byStatus.confirmed}
              </p>
            </div>
            <div style={{
              backgroundColor: '#f8d7da',
              padding: '15px',
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              <p style={{ margin: 0, fontSize: '0.9em', color: '#666' }}>Cancelled</p>
              <p style={{ margin: '10px 0 0 0', fontSize: '1.8em', fontWeight: 'bold', color: '#dc3545' }}>
                {summary.byStatus.cancelled}
              </p>
            </div>
          </div>
        )}

        <h4>Appointments by Doctor</h4>
        {summary && summary.appointmentsByDoctor.length > 0 ? (
          <table className="table">
            <thead>
              <tr>
                <th>Doctor Name</th>
                <th>Specialization</th>
                <th>Total Appointments</th>
              </tr>
            </thead>
            <tbody>
              {summary.appointmentsByDoctor.map(item => (
                <tr key={item.doctorId}>
                  <td><strong>{item.doctorName}</strong></td>
                  <td>{item.specialization}</td>
                  <td>{item.appointmentCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No appointment data available.</p>
        )}
      </div>

      {/* Users Management */}
      <div className="card">
        <h3>👥 Users Management</h3>

        <div style={{
          display: 'flex',
          gap: '10px',
          marginBottom: '20px',
          flexWrap: 'wrap'
        }}>
          <select
            value={userFilter.role}
            onChange={(e) => setUserFilter({ ...userFilter, role: e.target.value })}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
          >
            <option value="">All Roles</option>
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
            <option value="admin">Admin</option>
          </select>
          <input
            type="text"
            placeholder="Search by name or email"
            value={userFilter.search}
            onChange={(e) => setUserFilter({ ...userFilter, search: e.target.value })}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', flex: 1, maxWidth: '300px' }}
          />
        </div>

        {users.length > 0 ? (
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Phone</th>
                <th>Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id}>
                  <td><strong>{u.name}</strong></td>
                  <td>{u.email}</td>
                  <td>
                    <span style={{
                      backgroundColor:
                        u.role === 'admin' ? '#9c27b0' :
                        u.role === 'doctor' ? '#2196f3' : '#4caf50',
                      color: 'white',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '0.85em'
                    }}>
                      {u.role}
                    </span>
                  </td>
                  <td>{u.phone || '—'}</td>
                  <td style={{ fontSize: '0.9em' }}>
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No users found.</p>
        )}
      </div>
    </div>
  );
}

export default Admin;
