import React from 'react';
import './FilterSelect.css';

interface Option {
    label: string;
    value: string;
}

interface FilterSelectProps {
    label: string;
    options: Option[];
    value: string;
    onChange: (value: string) => void;
}

const FilterSelect: React.FC<FilterSelectProps> = ({ label, options, value, onChange }) => {
    return (
        <div className="filter-select">
            <label className="filter-select__label">{label}</label>
            <select
                className="filter-select__select"
                value={value}
                onChange={(e) => onChange(e.target.value)}
            >
                <option value="">All {label}s</option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default FilterSelect;
