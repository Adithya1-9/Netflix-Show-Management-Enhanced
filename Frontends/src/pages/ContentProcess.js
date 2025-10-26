import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { contentAPI } from '../services/api';

const ContentProcess = () => {
  const [user, setUser] = useState(null);
  const [content, setContent] = useState([]);
  const [contentForm, setContentForm] = useState({
    title: '',
    type: 'episode',
    status: 'pending',
    notes: ''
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
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const response = await contentAPI.getAll();
      setContent(response.data);
    } catch (err) {
      console.error('Error fetching content:', err);
      setContent([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log('Sending content data:', contentForm);
      const response = await contentAPI.create(contentForm);
      console.log('Content created:', response.data);
      setContentForm({ title: '', type: 'episode', status: 'pending', notes: '' });
      fetchContent();
    } catch (err) {
      console.error('Error creating content:', err);
      alert('Error creating content. Check if backend is running on port 8080.');
    }
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await contentAPI.update(id, { status: newStatus });
      fetchContent();
    } catch (err) {
      
      setContent(content.map(item => item.id === id ? { ...item, status: newStatus } : item));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <div>
      <Navbar user={user} onLogout={handleLogout} />
      <div className="container">
        <h2>Content Process</h2>
        
        <div className="card">
          <h3>Submit Content for Review</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Title:</label>
              <input
                type="text"
                value={contentForm.title}
                onChange={(e) => setContentForm({ ...contentForm, title: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Type:</label>
              <select
                value={contentForm.type}
                onChange={(e) => setContentForm({ ...contentForm, type: e.target.value })}
              >
                <option value="episode">Episode</option>
                <option value="movie">Movie</option>
                <option value="trailer">Trailer</option>
                <option value="documentary">Documentary</option>
              </select>
            </div>
            <div className="form-group">
              <label>Notes:</label>
              <textarea
                value={contentForm.notes}
                onChange={(e) => setContentForm({ ...contentForm, notes: e.target.value })}
                rows="3"
                placeholder="Additional notes or comments"
              />
            </div>
            <button type="submit" className="btn">Submit for Review</button>
          </form>
        </div>

        <div className="card">
          <h3>Content Review Queue</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Type</th>
                <th>Status</th>
                <th>Submitted</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {content.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>{item.type}</td>
                  <td>
                    <span style={{ 
                      color: item.status === 'approved' ? 'green' : 
                             item.status === 'rejected' ? 'red' : 'orange' 
                    }}>
                      {item.status}
                    </span>
                  </td>
                  <td>{new Date(item.createdAt).toLocaleDateString()}</td>
                  <td>
                    {user?.role === 'admin' && item.status === 'pending' && (
                      <>
                        <button 
                          className="btn btn-secondary" 
                          onClick={() => handleStatusUpdate(item.id, 'approved')}
                          style={{ marginRight: '0.5rem' }}
                        >
                          Approve
                        </button>
                        <button 
                          className="btn" 
                          onClick={() => handleStatusUpdate(item.id, 'rejected')}
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ContentProcess;