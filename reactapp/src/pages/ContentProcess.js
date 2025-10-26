import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { contentAPI } from '../services/api';

/* eslint-disable react-hooks/exhaustive-deps */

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
      setContent([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await contentAPI.create(contentForm);
      setContentForm({ title: '', type: 'episode', status: 'pending', notes: '' });
      fetchContent();
    } catch (err) {
      console.error('Error creating content:', err);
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
      </div>
    </div>
  );
};

export default ContentProcess;