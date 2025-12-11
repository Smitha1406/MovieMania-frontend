// src/components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faPlusCircle, faStar } from '@fortawesome/free-solid-svg-icons';

const Navbar = () => {
  return (
    <header className="glass-card sticky top-0 z-50 border-b border-white/40">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Elegant Logo */}
        <Link to="/" className="text-4xl font-heading font-bold text-primary-deep tracking-tight transition-colors hover:text-accent-coral">
          Movie<span className="text-accent-coral">M</span>ania
        </Link>
        <div className="space-x-6 flex items-center">
          <NavLink to="/" icon={faHome} label="Library" />
          <NavLink to="/add" icon={faPlusCircle} label="Add Film" />
          <NavLink to="/reviews" icon={faStar} label="Review" />
        </div>
      </nav>
    </header>
  );
};

const NavLink = ({ to, icon, label }) => (
    <Link to={to} className="text-dark-text hover:text-primary-deep transition-all duration-300 flex items-center group relative font-semibold text-lg hover:scale-[1.05]">
        <FontAwesomeIcon icon={icon} className="mr-2 text-accent-coral group-hover:text-primary-deep transition-colors" />
        {label}
        {/* Underline Hover Effect */}
        <span className="absolute bottom-[-5px] left-0 w-full h-0.5 bg-primary-deep scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
    </Link>
);

export default Navbar;