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
  const [pagination, setPagination] = useState({
    page: 0,
    size: 5,
    totalPages: 0,
    totalElements: 0
  });
  const [sorting, setSorting] = useState({
    sortBy: 'id',
    sortDir: 'desc'
  });
  const [filters, setFilters] = useState({
    type: '',
    status: ''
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
      fetchContent();
    }, 300);
    
    return () => clearTimeout(timeoutId);
  }, [pagination.page, pagination.size, sorting.sortBy, sorting.sortDir, filters.type, filters.status]);

  const fetchContent = async () => {
    try {
      const params = {
        page: pagination.page,
        size: pagination.size,
        sortBy: sorting.sortBy,
        sortDir: sorting.sortDir,
        ...(filters.type && { type: filters.type }),
        ...(filters.status && { status: filters.status })
      };
      
      const response = await fetch(`http://localhost:8080/api/content/paginated?${new URLSearchParams(params)}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setContent(data.content || []);
      setPagination(prev => ({
        ...prev,
        totalPages: data.totalPages || 0,
        totalElements: data.totalElements || 0
      }));
    } catch (err) {
      console.error('Paginated endpoint failed, using fallback:', err);
      // Fallback to /all endpoint with client-side pagination
      try {
        const fallbackResponse = await fetch('http://localhost:8080/api/content/all');
        const allContent = await fallbackResponse.json();
        
        // Apply client-side filtering
        let filteredContent = allContent.filter(item => {
          const matchesType = !filters.type || item.type === filters.type;
          const matchesStatus = !filters.status || item.status === filters.status;
          return matchesType && matchesStatus;
        });
        
        // Apply client-side sorting
        filteredContent.sort((a, b) => {
          let aVal = a[sorting.sortBy];
          let bVal = b[sorting.sortBy];
          
          if (sorting.sortDir === 'desc') {
            return bVal > aVal ? 1 : -1;
          }
          return aVal > bVal ? 1 : -1;
        });
        
        // Apply client-side pagination
        const startIndex = pagination.page * pagination.size;
        const endIndex = startIndex + pagination.size;
        const paginatedContent = filteredContent.slice(startIndex, endIndex);
        
        setContent(paginatedContent);
        setPagination(prev => ({
          ...prev,
          totalPages: Math.ceil(filteredContent.length / pagination.size),
          totalElements: filteredContent.length
        }));
        
        console.log('Using fallback with client-side pagination for content');
      } catch (fallbackErr) {
        console.error('Both endpoints failed:', fallbackErr);
        setContent([]);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log('Sending content data:', contentForm);
      const response = await contentAPI.create(contentForm);
      console.log('Content created:', response.data);
      setContentForm({ title: '', type: 'episode', status: 'pending', notes: '' });
      setPagination(prev => ({ ...prev, page: 0 }));
      setFilters({ type: '', status: '' });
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
          
          {/* Filters */}
          <div style={{ marginBottom: '1rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <select
              value={filters.type}
              onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
              style={{ padding: '0.5rem' }}
            >
              <option value="">All Types</option>
              <option value="episode">Episode</option>
              <option value="movie">Movie</option>
              <option value="trailer">Trailer</option>
              <option value="documentary">Documentary</option>
            </select>
            <select
              value={filters.status}
              onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
              style={{ padding: '0.5rem' }}
            >
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
            <select
              value={`${sorting.sortBy}-${sorting.sortDir}`}
              onChange={(e) => {
                const [sortBy, sortDir] = e.target.value.split('-');
                setSorting({ sortBy, sortDir });
              }}
              style={{ padding: '0.5rem' }}
            >
              <option value="id-desc">Latest First</option>
              <option value="id-asc">Oldest First</option>
              <option value="title-asc">Title (A-Z)</option>
              <option value="type-asc">Type (A-Z)</option>
              <option value="status-asc">Status (A-Z)</option>
            </select>
          </div>
          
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

export default ContentProcess;