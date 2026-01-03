import { useState, useMemo, useEffect } from 'react';

const INITIAL_PRODUCTS = [
  { id: '1', name: 'Laptop', price: 999, category: 'Electronics', stock: 50, description: 'High performance laptop' },
  { id: '2', name: 'Smartphone', price: 699, category: 'Electronics', stock: 100, description: 'Latest model smartphone' },
  { id: '3', name: 'Headphones', price: 199, category: 'Audio', stock: 200, description: 'Noise cancelling headphones' },
  { id: '4', name: 'Running Shoes', price: 89, category: 'Sports', stock: 75, description: 'Comfortable running shoes' },
  { id: '5', name: 'Coffee Maker', price: 49, category: 'Home', stock: 30, description: 'Programmable coffee maker' },
  { id: '6', name: 'Desk Chair', price: 150, category: 'Furniture', stock: 20, description: 'Ergonomic desk chair' },
  { id: '7', name: 'Water Bottle', price: 15, category: 'Sports', stock: 500, description: 'Stainless steel water bottle' },
  { id: '8', name: 'Mouse', price: 25, category: 'Electronics', stock: 150, description: 'Wireless optical mouse' },
  { id: '9', name: 'Keyboard', price: 45, category: 'Electronics', stock: 80, description: 'Mechanical keyboard' },
  { id: '10', name: 'Monitor', price: 299, category: 'Electronics', stock: 40, description: '27 inch 4K monitor' },
];

export const useProducts = () => {
  // State
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Debounce Search
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
      setCurrentPage(1); // Reset to first page on search
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [searchTerm]);

  // Filter Products
  const filteredProducts = useMemo(() => {
    if (!debouncedSearchTerm) return products;
    return products.filter((product) =>
      product.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
    );
  }, [products, debouncedSearchTerm]);

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  
  const currentProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  // Actions
  const addProduct = (productData) => {
    const newProduct = {
      ...productData,
      id: Date.now().toString(),
    };
    setProducts((prev) => [newProduct, ...prev]);
  };

  const updateProduct = (id, productData) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...productData } : p))
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return {
    products: currentProducts,
    allProducts: products, // Optional: if needed for stats
    totalItems: filteredProducts.length,
    totalPages,
    currentPage,
    setCurrentPage,
    searchTerm,
    setSearchTerm,
    addProduct,
    updateProduct,
    deleteProduct,
  };
};
