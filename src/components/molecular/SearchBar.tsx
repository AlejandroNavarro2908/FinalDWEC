import React, { useState } from 'react';
import { Search } from 'lucide-react';
import Input from '../atomic/Input';
import Button from '../atomic/Button';
import './SearchBar.css';

interface SearchBarProps {
    onSearch: (term: string) => void;
    placeholder?: string;
    initialValue?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, placeholder = 'Search recipes...', initialValue = '' }) => {
    const [term, setTerm] = useState(initialValue);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSearch(term);
    };

    return (
        <form className="search-bar" onSubmit={handleSubmit}>
            <Input
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                placeholder={placeholder}
                icon={<Search size={20} />}
                className="search-bar__input-group"
            />
            <Button type="submit" className="search-bar__button">
                Search
            </Button>
        </form>
    );
};

export default SearchBar;
