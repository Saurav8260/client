import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const renderLinks = () => {
    if (!user) return null;

    switch (user.role) {
      case 'admin':
        return (
          <>
            <Link to="/dashboard" className="hover:underline">Dashboard</Link>
            <Link to="/users" className="hover:underline">Users</Link>
          </>
        );
      case 'user':
        return (
          <>
            <Link to="/dashboard" className="hover:underline">Dashboard</Link>
            <Link to="/stores" className="hover:underline">Stores</Link>
          </>
        );
      case 'store-owner':
        return (
          <>
            <Link to="/dashboard" className="hover:underline">Dashboard</Link>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <nav className="bg-gray-800 text-white px-6 py-3 flex justify-between items-center">
      <h1 className="text-xl font-bold">
        <Link to={user ? '/dashboard' : '/'}>Store Ratings</Link>
      </h1>
      <div className="flex gap-4 items-center">
        {renderLinks()}
        {user ? (
          <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded">
            Logout
          </button>
        ) : (
          <>
            <Link to="/" className="hover:underline">Login</Link>
            <Link to="/signup" className="hover:underline">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
