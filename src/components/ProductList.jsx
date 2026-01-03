import React from 'react';

const ProductList = ({ products, viewMode, onEdit }) => {
    if (products.length === 0) {
        return (
            <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
                No products found.
            </div>
        );
    }

    const formatPrice = (price) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(price);
    };

    if (viewMode === 'list') {
        return (
            // <div style={{ overflowX: 'auto', background: 'var(--card-bg)', borderRadius: '8px', boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)' }}>
            <div style={{ overflowX: 'auto', background: '#242424', borderRadius: '8px', boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
                    <thead>
                        <tr style={{ background: '#61dafbaa', textAlign: 'left' }}>
                            <th style={{ padding: '1rem', fontWeight: '600', borderBottom: '1px solid var(--border-color)' }}>Name</th>
                            <th style={{ padding: '1rem', fontWeight: '600', borderBottom: '1px solid var(--border-color)' }}>Price</th>
                            <th style={{ padding: '1rem', fontWeight: '600', borderBottom: '1px solid var(--border-color)' }}>Category</th>
                            <th style={{ padding: '1rem', fontWeight: '600', borderBottom: '1px solid var(--border-color)' }}>Stock</th>
                            <th style={{ padding: '1rem', fontWeight: '600', borderBottom: '1px solid var(--border-color)' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <tr key={product.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                <td style={{ padding: '1rem' }}>{product.name}</td>
                                <td style={{ padding: '1rem', fontWeight: '500' }}>{formatPrice(product.price)}</td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{ padding: '0.25rem 0.5rem', background: '#e0f2fe', color: '#0369a1', borderRadius: '4px', fontSize: '0.875rem' }}>
                                        {product.category}
                                    </span>
                                </td>
                                <td style={{ padding: '1rem' }}>{product.stock}</td>
                                <td style={{ padding: '1rem' }}>
                                    <button
                                        onClick={() => onEdit(product)}
                                        style={{
                                            padding: '0.5rem 1rem',
                                            background: '#61dafbaa',
                                            border: '1px solid var(--primary-color)',
                                            color: 'var(--primary-color)',
                                            borderRadius: '4px',
                                            fontSize: '0.875rem',
                                            fontWeight: '500',
                                        }}
                                    >
                                        Edit
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    }

    // Card View
    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {products.map((product) => (
                // <div key={product.id} style={{ background: 'var(--card-bg)', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                <div key={product.id} style={{ background: '#242424', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>{product.name}</h3>
                        <span style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--primary-color)' }}>
                            {formatPrice(product.price)}
                        </span>
                    </div>
                    <span style={{
                        display: 'inline-block',
                        background: '#e0f2fe',
                        color: '#0369a1',
                        borderRadius: '4px',
                        fontSize: '0.875rem',
                        padding: '0.25rem 0.5rem',
                        width: 'fit-content',
                        marginBottom: '1rem'
                    }}>
                        {product.category}
                    </span>
                    <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1rem', flex: 1 }}>
                        {product.description || 'No description available'}
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                        <span style={{ fontSize: '0.875rem', color: '#64748b' }}>Stock: {product.stock}</span>
                        <button
                            onClick={() => onEdit(product)}
                            style={{
                                padding: '0.5rem 1rem',
                                background: '#61dafbaa',
                                border: '1px solid var(--primary-color)',
                                color: 'var(--primary-color)',
                                borderRadius: '4px',
                                fontSize: '0.875rem',
                                fontWeight: '500',
                            }}
                        >
                            Edit
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ProductList;
