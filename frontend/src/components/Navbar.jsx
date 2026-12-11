import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/login');
  };

  const getDashboardPath = () => {
    if (!user) return '/';
    if (user.role === 'donor') return '/donor-dashboard';
    if (user.role === 'receiver') return '/receiver-dashboard';
    if (user.role === 'admin') return '/admin-dashboard';
    return '/';
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-icon">🌱</span>
          <span>FoodBridge</span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/" className="nav-link" onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink
            to="/available-food"
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            Available Food
          </NavLink>
          <NavLink to="/about" className="nav-link" onClick={() => setMenuOpen(false)}>
            About Us
          </NavLink>

          {user && (
            <>
              <NavLink
                to={getDashboardPath()}
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                Dashboard
              </NavLink>
              {user.role === 'donor' && (
                <>
                  <NavLink
                    to="/add-donation"
                    className="nav-link"
                    onClick={() => setMenuOpen(false)}
                  >
                    Add Donation
                  </NavLink>
                  <NavLink
                    to="/my-donations"
                    className="nav-link"
                    onClick={() => setMenuOpen(false)}
                  >
                    My Donations
                  </NavLink>
                </>
              )}
              {user.role === 'receiver' && (
                <NavLink
                  to="/my-requests"
                  className="nav-link"
                  onClick={() => setMenuOpen(false)}
                >
                  My Requests
                </NavLink>
              )}
              <NavLink
                to="/profile"
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                Profile
              </NavLink>
            </>
          )}

          <div className="nav-actions">
            {user ? (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={handleLogout}
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="btn btn-outline btn-sm"
                  onClick={() => setMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="btn btn-primary btn-sm"
                  onClick={() => setMenuOpen(false)}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
