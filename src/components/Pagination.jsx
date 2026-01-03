import React from 'react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    if (totalPages <= 1) return null;

    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
    }

    return (
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', justifyContent: 'center', alignItems: 'center' }}>
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                style={{
                    padding: '0.5rem 1rem',
                    border: '1px solid var(--border-color)',
                    borderRadius: '4px',
                    // background: 'var(--card-bg)',
                    background: '#61dafbaa',
                    color: currentPage === 1 ? '#94a3b8' : 'var(--text-color)',
                    cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                }}
            >
                Prev
            </button>

            {pages.map((page) => (
                <button
                    key={page}
                    onClick={() => onPageChange(page)}
                    style={{
                        padding: '0.5rem 1rem',
                        border: page === currentPage ? '1px solid var(--primary-color)' : '1px solid var(--border-color)',
                        borderRadius: '4px',
                        background: page === currentPage ? 'var(--primary-color)' : 'var(--card-bg)',
                        color: page === currentPage ? '#61dafbaa' : 'var(--text-color)',
                    }}
                >
                    {page}
                </button>
            ))}

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                style={{
                    padding: '0.5rem 1rem',
                    border: '1px solid var(--border-color)',
                    borderRadius: '4px',
                    background: '#61dafbaa',
                    color: currentPage === totalPages ? '#94a3b8' : 'var(--text-color)',
                    cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                }}
            >
                Next
            </button>
        </div>
    );
};

export default Pagination;
