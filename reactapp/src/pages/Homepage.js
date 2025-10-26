import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

/* eslint-disable react-hooks/exhaustive-deps */

const Homepage = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData && userData !== 'undefined') {
      try {
        setUser(JSON.parse(userData));
      } catch (err) {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <div>
      <Navbar user={user} onLogout={handleLogout} />
      <div className="hero">
        <h1>Netflix Management System</h1>
        <p>Manage your shows, content, and production workflow</p>
        {!user && (
          <div>
            <Link to="/login" className="btn" style={{ marginRight: '1rem' }}>Login</Link>
            <Link to="/register" className="btn btn-secondary">Register</Link>
          </div>
        )}
      </div>
      <div className="container">
        <div className="grid">
          <div className="card">
            <h3>Show Management</h3>
            <p>Create, edit, and manage Netflix shows and series</p>
            <Link to="/shows" className="btn" style={{ marginTop: '1rem', display: 'inline-block' }}>Manage Shows</Link>
          </div>
          <div className="card">
            <h3>Content Process</h3>
            <p>Handle content approval and processing workflows</p>
            <Link to="/content" className="btn" style={{ marginTop: '1rem', display: 'inline-block' }}>Content Process</Link>
          </div>
          <div className="card">
            <h3>Production Management</h3>
            <p>Oversee production schedules and resources</p>
            <Link to="/production" className="btn" style={{ marginTop: '1rem', display: 'inline-block' }}>Production</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homepage;