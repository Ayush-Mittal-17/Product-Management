import React from 'react';

const SearchBar = ({ searchTerm, onSearchChange }) => {
    return (
        <div style={{ marginBottom: '1rem' }}>
            <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                style={{
                    padding: '0.75rem',
                    width: '100%',
                    maxWidth: '400px',
                    border: '1px solid var(--border-color)',
                    borderRadius: '6px',
                    fontSize: '1rem',
                }}
            />
        </div>
    );
};

export default SearchBar;
