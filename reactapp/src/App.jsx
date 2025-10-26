import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Homepage from './pages/Homepage';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminPanel from './pages/AdminPanel';
import ShowManagement from './pages/ShowManagement';
import ContentProcess from './pages/ContentProcess';
import ProductionManagement from './pages/ProductionManagement';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/shows" element={<ShowManagement />} />
          <Route path="/content" element={<ContentProcess />} />
          <Route path="/production" element={<ProductionManagement />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;