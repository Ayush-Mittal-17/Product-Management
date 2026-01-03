import React, { useState } from 'react';
import { useProducts } from './hooks/useProducts';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';
import SearchBar from './components/SearchBar';
import Pagination from './components/Pagination';

function App() {
  const {
    products,
    totalItems,
    totalPages,
    currentPage,
    setCurrentPage,
    searchTerm,
    setSearchTerm,
    addProduct,
    updateProduct,
  } = useProducts();

  const [viewMode, setViewMode] = useState('list'); // 'list' or 'card'
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const handleAddClick = () => {
    setEditingProduct(null);
    setIsFormOpen(true);
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleFormSubmit = (data) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, data);
    } else {
      addProduct(data);
    }
    setIsFormOpen(false);
    setEditingProduct(null);
  };

  const handleFormCancel = () => {
    setIsFormOpen(false);
    setEditingProduct(null);
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--primary-color)' }}>Product Manager</h1>
        <button
          onClick={handleAddClick}
          style={{
            padding: '0.75rem 1.5rem',
            background: '#61dafbaa',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontWeight: '600',
            boxShadow: '0 4px 6px -1px rgb(37 99 235 / 0.3)',
          }}
        >
          + Add Product
        </button>
      </header>

      {isFormOpen ? (
        <ProductForm
          onSubmit={handleFormSubmit}
          initialData={editingProduct}
          onCancel={handleFormCancel}
        />
      ) : (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

            <div style={{ display: 'flex', gap: '0.5rem', background: 'var(--card-bg)', padding: '0.25rem', borderRadius: '6px', boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)' }}>
              <button
                onClick={() => setViewMode('list')}
                style={{
                  padding: '0.5rem 1rem',
                  border: 'none',
                  borderRadius: '4px',
                  background: viewMode === 'list' ? '#61dafbaa' : 'transparent',
                  fontWeight: '500',
                  color: 'var(--text-color)'
                }}
              >
                List View
              </button>
              <button
                onClick={() => setViewMode('card')}
                style={{
                  padding: '0.5rem 1rem',
                  border: 'none',
                  borderRadius: '4px',
                  background: viewMode === 'card' ? '#61dafbaa' : 'transparent',
                  fontWeight: '500',
                  color: 'var(--text-color)'
                }}
              >
                Card View
              </button>
            </div>
          </div>

          <ProductList products={products} viewMode={viewMode} onEdit={handleEditClick} />

          <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: '#64748b' }}>
              Showing {products.length} of {totalItems} items
            </span>
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        </>
      )}
    </div>
  );
}

export default App;
