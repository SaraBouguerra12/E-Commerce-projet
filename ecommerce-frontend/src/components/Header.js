import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import './Header.css';

const Header = () => {
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const role = user?.role || user?.roles?.[0] || null;

  const cartCount = cartItems?.reduce((sum, item) => {
    return sum + (item.quantity ?? item.quantite ?? 1);
  }, 0) ?? 0;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        {/* Logo */}
        <Link to="/" className="header-logo">
          🛍️ TempoZen
        </Link>

        {/* Burger mobile */}
        <button
          className={`burger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>

        {/* Nav links */}
        <nav className={`header-nav ${menuOpen ? 'nav-open' : ''}`}>
          {/* Toujours visible */}
          <Link to="/" className="nav-link" onClick={() => setMenuOpen(false)}>
            Catalogue
          </Link>

          {/* CLIENT + ADMIN : accès au panier */}
          {(role === 'CLIENT' || role === 'ROLE_CLIENT' || role === 'ADMIN' || role === 'ROLE_ADMIN') && (
            <Link to="/cart" className="nav-link cart-link" onClick={() => setMenuOpen(false)}>
              🛒 Panier
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </Link>
          )}

          {/* ADMIN */}
          {(role === 'ADMIN' || role === 'ROLE_ADMIN') && (
            <Link to="/admin" className="nav-link admin-link" onClick={() => setMenuOpen(false)}>
              ⚙️ Admin
            </Link>
          )}

          {/* SUPER_ADMIN */}
          {(role === 'SUPER_ADMIN' || role === 'ROLE_SUPER_ADMIN') && (
            <>
              <Link to="/admin" className="nav-link admin-link" onClick={() => setMenuOpen(false)}>
                ⚙️ Admin
              </Link>
              <Link to="/superadmin" className="nav-link superadmin-link" onClick={() => setMenuOpen(false)}>
                🔑 Super Admin
              </Link>
            </>
          )}

          {/* Non connecté */}
          {!user && (
            <>
              <Link to="/login" className="nav-link" onClick={() => setMenuOpen(false)}>
                Connexion
              </Link>
              <Link to="/register" className="nav-btn" onClick={() => setMenuOpen(false)}>
                S'inscrire
              </Link>
            </>
          )}

          {/* Connecté */}
          {user && (
            <div className="header-user">
              <span className="user-greeting">
                👤 {user.firstName || user.email}
              </span>
              <button className="nav-btn logout-btn" onClick={handleLogout}>
                Déconnexion
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;