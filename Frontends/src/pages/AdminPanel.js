import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';

const AdminPanel = () => {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    totalShows: 0,
    totalUsers: 0,
    activeProductions: 0,
    pendingContent: 0
  });

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData && userData !== 'undefined') {
      try {
        setUser(JSON.parse(userData));
      } catch (err) {
        localStorage.removeItem('user');
      }
    }
    
    setStats({
      totalShows: 25,
      totalUsers: 150,
      activeProductions: 8,
      pendingContent: 12
    });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <div>
      <Navbar user={user} onLogout={handleLogout} />
      <div className="container">
        <h2>Admin Panel</h2>
        <div className="grid">
          <div className="card">
            <h3>Total Shows</h3>
            <p style={{ fontSize: '2rem', color: '#e50914' }}>{stats.totalShows}</p>
          </div>
          <div className="card">
            <h3>Total Users</h3>
            <p style={{ fontSize: '2rem', color: '#e50914' }}>{stats.totalUsers}</p>
          </div>
          <div className="card">
            <h3>Active Productions</h3>
            <p style={{ fontSize: '2rem', color: '#e50914' }}>{stats.activeProductions}</p>
          </div>
          <div className="card">
            <h3>Pending Content</h3>
            <p style={{ fontSize: '2rem', color: '#e50914' }}>{stats.pendingContent}</p>
          </div>
        </div>
        <div className="card" style={{ marginTop: '2rem' }}>
          <h3>Recent Activity</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Action</th>
                <th>User</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>New show created</td>
                <td>john@netflix.com</td>
                <td>2024-01-15</td>
              </tr>
              <tr>
                <td>Content approved</td>
                <td>admin@netflix.com</td>
                <td>2024-01-14</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;