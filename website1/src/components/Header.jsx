import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Search, HelpCircle } from 'lucide-react';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="container header-container">
        {/* logo part */}
        <Link to="/" className="logo-container">
          <img src="/images/e0839ff574213e6f35b3899ebf1fc597.avif" alt="Logo" className="logo-img" />
          <span className="logo-text">Foodie</span>
        </Link>
        
        {/* navigation menu */}
        <nav className="nav-links">
          <Link to="/" className="nav-link">
            <span>Home</span>
          </Link>
          <Link to="/search" className="nav-link">
            <Search size={18} />
            <span>Search</span>
          </Link>
          <Link to="/help" className="nav-link">
            <HelpCircle size={18} />
            <span>Help</span>
          </Link>
          <Link to="/cart" className="nav-link">
            <ShoppingCart size={18} />
            <span>Cart</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
