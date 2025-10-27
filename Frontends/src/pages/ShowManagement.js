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
  const [pagination, setPagination] = useState({
    page: 0,
    size: 5,
    totalPages: 0,
    totalElements: 0
  });
  const [sorting, setSorting] = useState({
    sortBy: 'id',
    sortDir: 'asc'
  });
  const [filters, setFilters] = useState({
    genre: '',
    title: ''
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
  }, []);
  
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchShows();
    }, 300); // Debounce search by 300ms
    
    return () => clearTimeout(timeoutId);
  }, [pagination.page, pagination.size, sorting.sortBy, sorting.sortDir, filters.genre, filters.title]);

  const fetchShows = async () => {
    try {
      const params = {
        page: pagination.page,
        size: pagination.size,
        sortBy: sorting.sortBy,
        sortDir: sorting.sortDir,
        ...(filters.genre && { genre: filters.genre }),
        ...(filters.title && { title: filters.title })
      };
      
      console.log('Fetching shows with params:', params);
      const response = await fetch(`http://localhost:8080/api/shows/paginated?${new URLSearchParams(params)}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('Received paginated data:', data);
      
      setShows(data.content || []);
      setPagination(prev => ({
        ...prev,
        totalPages: data.totalPages || 0,
        totalElements: data.totalElements || 0
      }));
    } catch (err) {
      console.error('Paginated endpoint failed, trying fallback:', err);
      // Fallback to allShows with client-side pagination
      try {
        const fallbackResponse = await fetch('http://localhost:8080/api/shows/allShows');
        const allShows = await fallbackResponse.json();
        
        // Apply client-side filtering
        let filteredShows = allShows.filter(show => {
          const matchesTitle = !filters.title || show.title.toLowerCase().includes(filters.title.toLowerCase());
          const matchesGenre = !filters.genre || show.genre.toLowerCase() === filters.genre.toLowerCase();
          return matchesTitle && matchesGenre;
        });
        
        // Apply client-side sorting
        filteredShows.sort((a, b) => {
          let aVal = a[sorting.sortBy];
          let bVal = b[sorting.sortBy];
          if (sorting.sortBy === 'release_year') {
            aVal = a.releaseYear || a.release_year;
            bVal = b.releaseYear || b.release_year;
          }
          
          if (sorting.sortDir === 'desc') {
            return bVal > aVal ? 1 : -1;
          }
          return aVal > bVal ? 1 : -1;
        });
        
        // Apply client-side pagination
        const startIndex = pagination.page * pagination.size;
        const endIndex = startIndex + pagination.size;
        const paginatedShows = filteredShows.slice(startIndex, endIndex);
        
        setShows(paginatedShows);
        setPagination(prev => ({
          ...prev,
          totalPages: Math.ceil(filteredShows.length / pagination.size),
          totalElements: filteredShows.length
        }));
        
        console.log('Using fallback with client-side pagination');
      } catch (fallbackErr) {
        console.error('Both endpoints failed:', fallbackErr);
        alert('Backend not running. Start the Spring Boot server on port 8080.');
        setShows([]);
      }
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
        // Reset to first page and clear filters to see the new show
        setPagination(prev => ({ ...prev, page: 0 }));
        setFilters({ genre: '', title: '' });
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
          
          {/* Filters */}
          <div style={{ marginBottom: '1rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <input
              type="text"
              placeholder="Search by title..."
              value={filters.title}
              onChange={(e) => {
                setFilters(prev => ({ ...prev, title: e.target.value }));
                setPagination(prev => ({ ...prev, page: 0 })); // Reset to first page when searching
              }}
              style={{ padding: '0.5rem' }}
            />
            <select
              value={filters.genre}
              onChange={(e) => setFilters(prev => ({ ...prev, genre: e.target.value }))}
              style={{ padding: '0.5rem' }}
            >
              <option value="">All Genres</option>
              <option value="drama">Drama</option>
              <option value="comedy">Comedy</option>
              <option value="thriller">Thriller</option>
              <option value="documentary">Documentary</option>
            </select>
            <select
              value={`${sorting.sortBy}-${sorting.sortDir}`}
              onChange={(e) => {
                const [sortBy, sortDir] = e.target.value.split('-');
                setSorting({ sortBy, sortDir });
              }}
              style={{ padding: '0.5rem' }}
            >
              <option value="id-asc">ID (Ascending)</option>
              <option value="id-desc">ID (Descending)</option>
              <option value="title-asc">Title (A-Z)</option>
              <option value="title-desc">Title (Z-A)</option>
              <option value="genre-asc">Genre (A-Z)</option>
              <option value="rating-desc">Rating (High-Low)</option>
              <option value="release_year-desc">Year (Newest)</option>
            </select>
          </div>
          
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
          
          {/* Pagination */}
          <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              Showing {pagination.page * pagination.size + 1} to {Math.min((pagination.page + 1) * pagination.size, pagination.totalElements)} of {pagination.totalElements} entries
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <button 
                onClick={() => setPagination(prev => ({ ...prev, page: Math.max(0, prev.page - 1) }))}
                disabled={pagination.page === 0}
                className="btn btn-secondary"
              >
                Previous
              </button>
              <span>Page {pagination.page + 1} of {pagination.totalPages}</span>
              <button 
                onClick={() => setPagination(prev => ({ ...prev, page: Math.min(prev.totalPages - 1, prev.page + 1) }))}
                disabled={pagination.page >= pagination.totalPages - 1}
                className="btn btn-secondary"
              >
                Next
              </button>
              <select
                value={pagination.size}
                onChange={(e) => setPagination(prev => ({ ...prev, size: parseInt(e.target.value), page: 0 }))}
                style={{ padding: '0.25rem', marginLeft: '1rem' }}
              >
                <option value={5}>5 per page</option>
                <option value={10}>10 per page</option>
                <option value={20}>20 per page</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShowManagement;