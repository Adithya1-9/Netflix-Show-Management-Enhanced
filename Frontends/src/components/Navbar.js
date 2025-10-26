import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="navbar">
      <Link to="/" style={{ textDecoration: 'none' }}>
        <h1>Netflix Management</h1>
      </Link>
      <div className="nav-links">
        {user ? (
          <>
            <Link to="/shows">Shows</Link>
            <Link to="/content">Content</Link>
            <Link to="/production">Production</Link>
            {user.role === 'admin' && <Link to="/admin">Admin</Link>}
            <button className="btn btn-secondary" onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;