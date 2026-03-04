import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, Heart } from 'lucide-react';
import './Navbar.css';

interface NavbarProps {
    theme: 'light' | 'dark';
    onToggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme }) => {
    return (
        <nav className="navbar">
            <div className="navbar__container">
                <Link to="/" className="navbar__logo">
                    <Utensils className="navbar__logo-icon" size={32} />
                    <span className="navbar__logo-text">Recipe<span className="navbar__logo-text--highlight">Finder</span></span>
                </Link>
                <div className="navbar__links">
                    <Link to="/" className="navbar__link">Home</Link>
                    <Link to="/categories" className="navbar__link">Categories</Link>
                    <Link to="/recipes" className="navbar__link">Explore</Link>
                    <Link to="/favorites" className="navbar__link">
                        <Heart size={20} />
                    </Link>
                    <button
                        onClick={onToggleTheme}
                        className="theme-toggle"
                        aria-label="Toggle theme"
                    >
                        {theme === 'light' ? '🌙' : '☀️'}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
