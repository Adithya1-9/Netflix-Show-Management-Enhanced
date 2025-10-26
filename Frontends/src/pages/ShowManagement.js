import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { showsAPI } from '../services/api';

const ShowManagement = () => {
  const [user, setUser] = useState(null);
  const [shows, setShows] = useState([]);
  const [showForm, setShowForm] = useState({
    title: '',
    genre: '',
    duration: '',
    rating: '',
    release_year: ''
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData && userData !== 'undefined') {
      try {
        setUser(JSON.parse(userData));
      } catch (err) {
        localStorage.removeItem('user');
      }
    }
    fetchShows();
  }, []);

  const fetchShows = async () => {
    try {
      const response = await showsAPI.getAll();
      setShows(response.data);
    } catch (err) {
      console.error('Error fetching shows:', err);
      setShows([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = {
      ...showForm,
      duration: parseInt(showForm.duration) || 0,
      rating: parseInt(showForm.rating) || 0,
      release_year: parseInt(showForm.release_year) || 0
    };
    
    try {
      console.log('Sending show data:', formData);
      if (editingId) {
        const response = await showsAPI.update(editingId, formData);
        console.log('Show updated:', response.data);
        setEditingId(null);
      } else {
        const response = await showsAPI.create(formData);
        console.log('Show created:', response.data);
      }
      setShowForm({ title: '', genre: '', duration: '', rating: '', release_year: '' });
      fetchShows();
    } catch (err) {
      console.error('Error saving show:', err);
      console.error('Error details:', err.response);
      alert('Error saving show. Check browser console for details.');
    }
  };

  const handleEdit = (show) => {
    setShowForm(show);
    setEditingId(show.id);
  };

  const handleDelete = async (id) => {
    try {
      await showsAPI.delete(id);
      fetchShows();
    } catch (err) {
      console.error('Error deleting show:', err);
      alert('Error deleting show. Check if backend is running on port 8080.');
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
        <h2>Show Management</h2>
        
        <div className="card">
          <h3>{editingId ? 'Edit Show' : 'Add New Show'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Title:</label>
              <input
                type="text"
                value={showForm.title}
                onChange={(e) => setShowForm({ ...showForm, title: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Genre:</label>
              <select
                value={showForm.genre}
                onChange={(e) => setShowForm({ ...showForm, genre: e.target.value })}
              >
                <option value="">Select Genre</option>
                <option value="drama">Drama</option>
                <option value="comedy">Comedy</option>
                <option value="thriller">Thriller</option>
                <option value="documentary">Documentary</option>
              </select>
            </div>
            <div className="form-group">
              <label>Duration (minutes):</label>
              <input
                type="number"
                value={showForm.duration}
                onChange={(e) => setShowForm({ ...showForm, duration: e.target.value })}
                placeholder="e.g., 120"
              />
            </div>
            <div className="form-group">
              <label>Rating (1-10):</label>
              <input
                type="number"
                min="1"
                max="10"
                value={showForm.rating}
                onChange={(e) => setShowForm({ ...showForm, rating: e.target.value })}
                placeholder="e.g., 8"
              />
            </div>
            <div className="form-group">
              <label>Release Year:</label>
              <input
                type="number"
                value={showForm.release_year}
                onChange={(e) => setShowForm({ ...showForm, release_year: e.target.value })}
                placeholder="e.g., 2024"
              />
            </div>
            <button type="submit" className="btn">
              {editingId ? 'Update Show' : 'Add Show'}
            </button>
            {editingId && (
              <button 
                type="button" 
                className="btn btn-secondary" 
                onClick={() => {
                  setEditingId(null);
                  setShowForm({ title: '', genre: '', duration: '', rating: '', release_year: '' });
                }}
                style={{ marginLeft: '1rem' }}
              >
                Cancel
              </button>
            )}
          </form>
        </div>

        <div className="card">
          <h3>Shows List</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Genre</th>
                <th>Duration</th>
                <th>Rating</th>
                <th>Year</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {shows.map((show) => (
                <tr key={show.id}>
                  <td>{show.title}</td>
                  <td>{show.genre}</td>
                  <td>{show.duration} min</td>
                  <td>{show.rating}/10</td>
                  <td>{show.release_year}</td>
                  <td>
                    <button 
                      className="btn btn-secondary" 
                      onClick={() => handleEdit(show)}
                      style={{ marginRight: '0.5rem' }}
                    >
                      Edit
                    </button>
                    <button 
                      className="btn" 
                      onClick={() => handleDelete(show.id)}
                    >
                      Delete
                    </button>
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

export default ShowManagement;