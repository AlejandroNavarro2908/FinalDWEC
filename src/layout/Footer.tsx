import React from 'react';
import { Utensils, Instagram, Twitter, Facebook } from 'lucide-react';
import './Footer.css';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="footer__container">
                <div className="footer__section footer__section--about">
                    <div className="footer__logo">
                        <Utensils className="footer__logo-icon" size={24} />
                        <span className="footer__logo-text">Recipe<span className="footer__logo-text--highlight">Finder</span></span>
                    </div>
                    <p className="footer__description">
                        Discover thousands of delicious recipes from around the world. Your personal culinary guide.
                    </p>
                </div>

                <div className="footer__section">
                    <h4 className="footer__title">Explore</h4>
                    <ul className="footer__list">
                        <li><a href="/" className="footer__link">Home</a></li>
                        <li><a href="/categories" className="footer__link">Categories</a></li>
                        <li><a href="/recipes" className="footer__link">Find Recipes</a></li>
                    </ul>
                </div>

                <div className="footer__section">
                    <h4 className="footer__title">Social</h4>
                    <div className="footer__socials">
                        <Instagram size={20} className="footer__social-icon" />
                        <Twitter size={20} className="footer__social-icon" />
                        <Facebook size={20} className="footer__social-icon" />
                    </div>
                </div>
            </div>
            <div className="footer__bottom">
                <p>&copy; {new Date().getFullYear()} RecipeFinder. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
