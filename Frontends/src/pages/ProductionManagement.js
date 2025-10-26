import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { productionAPI } from '../services/api';

const ProductionManagement = () => {
  const [user, setUser] = useState(null);
  const [productions, setProductions] = useState([]);
  const [productionForm, setProductionForm] = useState({
    showTitle: '',
    phase: 'pre-production',
    startDate: '',
    endDate: '',
    budget: '',
    crew: ''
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
    fetchProductions();
  }, []);

  const fetchProductions = async () => {
    try {
      const response = await productionAPI.getAll();
      setProductions(response.data);
    } catch (err) {
      console.error('Error fetching productions:', err);
      setProductions([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = {
      ...productionForm,
      budget: parseInt(productionForm.budget) || 0,
      crew: parseInt(productionForm.crew) || 0
    };
    
    try {
      console.log('Sending production data:', formData);
      const response = await productionAPI.create(formData);
      console.log('Production created:', response.data);
      setProductionForm({
        showTitle: '',
        phase: 'pre-production',
        startDate: '',
        endDate: '',
        budget: '',
        crew: ''
      });
      fetchProductions();
    } catch (err) {
      console.error('Error creating production:', err);
      alert('Error creating production. Check if backend is running on port 8080.');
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
        <h2>Production Management</h2>
        
        <div className="card">
          <h3>Create Production Schedule</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Show Title:</label>
              <input
                type="text"
                value={productionForm.showTitle}
                onChange={(e) => setProductionForm({ ...productionForm, showTitle: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Production Phase:</label>
              <select
                value={productionForm.phase}
                onChange={(e) => setProductionForm({ ...productionForm, phase: e.target.value })}
              >
                <option value="pre-production">Pre-Production</option>
                <option value="production">Production</option>
                <option value="post-production">Post-Production</option>
                <option value="distribution">Distribution</option>
              </select>
            </div>
            <div className="form-group">
              <label>Start Date:</label>
              <input
                type="date"
                value={productionForm.startDate}
                onChange={(e) => setProductionForm({ ...productionForm, startDate: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>End Date:</label>
              <input
                type="date"
                value={productionForm.endDate}
                onChange={(e) => setProductionForm({ ...productionForm, endDate: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Budget ($):</label>
              <input
                type="number"
                value={productionForm.budget}
                onChange={(e) => setProductionForm({ ...productionForm, budget: e.target.value })}
                placeholder="e.g., 1000000"
              />
            </div>
            <div className="form-group">
              <label>Crew Size:</label>
              <input
                type="number"
                value={productionForm.crew}
                onChange={(e) => setProductionForm({ ...productionForm, crew: e.target.value })}
                placeholder="Number of crew members"
              />
            </div>
            <button type="submit" className="btn">Create Production</button>
          </form>
        </div>

        <div className="card">
          <h3>Active Productions</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Show</th>
                <th>Phase</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Budget</th>
                <th>Crew</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {productions.map((production) => (
                <tr key={production.id}>
                  <td>{production.showTitle}</td>
                  <td>{production.phase}</td>
                  <td>{new Date(production.startDate).toLocaleDateString()}</td>
                  <td>{new Date(production.endDate).toLocaleDateString()}</td>
                  <td>${production.budget?.toLocaleString()}</td>
                  <td>{production.crew}</td>
                  <td>
                    <span style={{ 
                      color: new Date(production.endDate) < new Date() ? 'red' : 'green' 
                    }}>
                      {new Date(production.endDate) < new Date() ? 'Overdue' : 'On Track'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid" style={{ marginTop: '2rem' }}>
          <div className="card">
            <h3>Production Stats</h3>
            <p>Active Productions: {productions.length}</p>
            <p>Total Budget: ${productions.reduce((sum, p) => sum + (p.budget || 0), 0).toLocaleString()}</p>
          </div>
          <div className="card">
            <h3>Upcoming Deadlines</h3>
            {productions
              .filter(p => new Date(p.endDate) > new Date())
              .slice(0, 3)
              .map(p => (
                <p key={p.id}>{p.showTitle} - {new Date(p.endDate).toLocaleDateString()}</p>
              ))
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductionManagement;