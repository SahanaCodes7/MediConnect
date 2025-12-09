import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        💊 MediConnect
      </Link>

      {isAuthenticated && (
        <div className="navbar-center">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/doctors">All Doctors</Link>
          <Link to="/appointments">Appointments</Link>
          {user?.role === 'admin' && <Link to="/admin">Admin</Link>}
        </div>
      )}

      <div className="navbar-end">
        {isAuthenticated && user ? (
          <>
            <span className="navbar-user-info">
              {user.name} • {user.role}
            </span>
            <button className="navbar-logout" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: '#fff', marginRight: '1rem' }}>
              Login
            </Link>
            <Link to="/register" className="btn btn-sm">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;