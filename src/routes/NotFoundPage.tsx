import React from 'react';
import { Link } from 'react-router-dom';
import { SearchX, Home } from 'lucide-react';
import './NotFoundPage.css';

const NotFoundPage: React.FC = () => {
    return (
        <div className="not-found-page">
            <div className="not-found-page__content">
                <div className="not-found-page__icon-container">
                    <SearchX size={80} className="not-found-page__icon" />
                </div>
                <h1 className="not-found-page__title">404</h1>
                <h2 className="not-found-page__subtitle">Page Not Found</h2>
                <p className="not-found-page__description">
                    Oops! The recipe you are looking for doesn't exist or has been moved.
                    Let's find something else to cook!
                </p>
                <Link to="/" className="not-found-page__home-link">
                    <Home size={20} />
                    <span>Go back Home</span>
                </Link>
            </div>
        </div>
    );
};

export default NotFoundPage;
