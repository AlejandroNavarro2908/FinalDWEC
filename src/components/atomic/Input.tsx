import React from 'react';
import './Input.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    icon?: React.ReactNode;
}

const Input: React.FC<InputProps> = ({ label, error, icon, className = '', ...props }) => {
    return (
        <div className={`input-group ${className}`}>
            {label && <label className="input-group__label">{label}</label>}
            <div className="input-group__wrapper">
                {icon && <span className="input-group__icon">{icon}</span>}
                <input
                    className={`input-group__input ${icon ? 'input-group__input--with-icon' : ''} ${error ? 'input-group__input--error' : ''
                        }`}
                    {...props}
                />
            </div>
            {error && <span className="input-group__error-text">{error}</span>}
        </div>
    );
};

export default Input;
