import React, { useState, useEffect } from 'react';

const ProductForm = ({ onSubmit, initialData, onCancel }) => {
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        category: '',
        stock: 0,
        description: '',
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        }
    }, [initialData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: name === 'price' || name === 'stock' ? (value === '' ? '' : parseFloat(value)) : value,
        }));
        // Clear error when user types
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: null }));
        }
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.price || formData.price <= 0) newErrors.price = 'Price must be greater than 0';
        if (!formData.category.trim()) newErrors.category = 'Category is required';
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }
        onSubmit(formData);
    };

    const inputStyle = {
        padding: '0.75rem',
        border: '1px solid var(--border-color)',
        borderRadius: '6px',
        width: '100%',
        marginBottom: '0.5rem',
        fontSize: '1rem',
    };

    const errorStyle = {
        color: 'var(--danger-color)',
        fontSize: '0.875rem',
        marginBottom: '0.5rem',
        display: 'block',
    };

    const labelStyle = {
        display: 'block',
        marginBottom: '0.25rem',
        fontWeight: '500',
        color: 'var(--text-color)',
    };

    return (
        <div style={{ background: '#242424', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>{initialData ? 'Edit Product' : 'Add New Product'}</h2>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1rem' }}>
                    <label style={labelStyle}>Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        style={{ ...inputStyle, borderColor: errors.name ? 'var(--danger-color)' : 'var(--border-color)' }}
                    />
                    {errors.name && <span style={errorStyle}>{errors.name}</span>}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px', marginBottom: '1rem'}}>
                    <div>
                        <label style={labelStyle}>Price</label>
                        <input
                            type="number"
                            name="price"
                            step="0.10"
                            value={formData.price}
                            onChange={handleChange}
                            style={{ ...inputStyle, borderColor: errors.price ? 'var(--danger-color)' : 'var(--border-color)' }}
                        />
                        {errors.price && <span style={errorStyle}>{errors.price}</span>}
                    </div>
                    <div>
                        <label style={labelStyle}>Stock (Optional)</label>
                        <input
                            type="number"
                            name="stock"
                            value={formData.stock}
                            onChange={handleChange}
                            style={inputStyle}
                        />
                    </div>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                    <label style={labelStyle}>Category</label>
                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        style={{ ...inputStyle, borderColor: errors.category ? 'var(--danger-color)' : 'var(--border-color)' }}
                    >
                        <option value="">Select Category</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Audio">Audio</option>
                        <option value="Sports">Sports</option>
                        <option value="Home">Home</option>
                        <option value="Furniture">Furniture</option>
                    </select>
                    {errors.category && <span style={errorStyle}>{errors.category}</span>}
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={labelStyle}>Description (Optional)</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="4"
                        style={inputStyle}
                    />
                </div>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                    <button
                        type="button"
                        onClick={onCancel}
                        style={{
                            padding: '0.75rem 1.5rem',
                            background: '#61dafbaa',
                            border: '1px solid var(--border-color)',
                            borderRadius: '6px',
                            color: 'var(--text-color)',
                            fontWeight: '500',
                        }}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        style={{
                            padding: '0.75rem 1.5rem',
                            background: '#61dafbaa',
                            border: 'none',
                            borderRadius: '6px',
                            color: 'white',
                            fontWeight: '500',
                        }}
                    >
                        {initialData ? 'Update Product' : 'Add Product'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ProductForm;
