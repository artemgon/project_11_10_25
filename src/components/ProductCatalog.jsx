import React, { useState } from 'react';
import ProductFilters from './ProductFilters';
import ProductList from './ProductList';

const PRODUCTS = [
    { id: 1, name: "Футболка", category: "Одяг", price: 20 },
    { id: 2, name: "Кросівки", category: "Взуття", price: 50 },
    { id: 3, name: "Штани", category: "Одяг", price: 30 },
    { id: 4, name: "Кепка", category: "Аксесуари", price: 15 },
    { id: 5, name: "Сорочка", category: "Одяг", price: 35 },
    { id: 6, name: "Кеди", category: "Взуття", price: 45 },
    { id: 7, name: "Ремінь", category: "Аксесуари", price: 25 },
    { id: 8, name: "Куртка", category: "Одяг", price: 80 }
];

export default function ProductCatalog() { 
    const [filters, setFilters] = useState({ 
        category: "Всі", 
        sortOrder: "asc",
        minPrice: 0,
        maxPrice: 100,
        itemsPerPage: 5
    });
    
    const [currentPage, setCurrentPage] = useState(1);

    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);
        setCurrentPage(1);
    };

    const handleResetFilters = () => {
        setFilters({ 
            category: "Всі", 
            sortOrder: "asc",
            minPrice: 0,
            maxPrice: 100,
            itemsPerPage: 5
        });
        setCurrentPage(1);
    };

    let filteredProducts = [...PRODUCTS];

    if (filters.category !== "Всі") {
        filteredProducts = filteredProducts.filter(product => product.category === filters.category);
    }

    filteredProducts = filteredProducts.filter(product => 
        product.price >= filters.minPrice && product.price <= filters.maxPrice
    );

    filteredProducts.sort((a, b) => {
        return filters.sortOrder === "asc" 
            ? a.price - b.price
            : b.price - a.price;
    });

    const totalItems = filteredProducts.length;
    const totalPages = Math.ceil(totalItems / filters.itemsPerPage);
    const startIndex = (currentPage - 1) * filters.itemsPerPage;
    const paginatedProducts = filteredProducts.slice(startIndex, startIndex + filters.itemsPerPage);

    const handleSortToggle = () => {
        const newOrder = filters.sortOrder === "asc" ? "desc" : "asc";
        handleFilterChange({...filters, sortOrder: newOrder});
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <h1>Каталог товарів</h1>
            
            <ProductFilters 
                filters={filters}
                onFilterChange={handleFilterChange}
                onReset={handleResetFilters}
                onSortToggle={handleSortToggle}
                totalProducts={filteredProducts.length}
            />
            
            <div style={{ margin: '20px 0' }}>
                <p>Знайдено товарів: {filteredProducts.length}</p>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                    <label>Товарів на сторінці:</label>
                    <select 
                        value={filters.itemsPerPage}
                        onChange={(e) => handleFilterChange({...filters, itemsPerPage: parseInt(e.target.value)})}
                        style={{ padding: '5px 10px' }}
                    >
                        <option value={3}>3</option>
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                    </select>
                    
                    <span style={{ marginLeft: '20px', padding: '5px 10px', backgroundColor: '#e9ecef', borderRadius: '4px' }}>
                        Сортування: за ціною ({filters.sortOrder === "asc" ? "зростання" : "спадання"})
                    </span>
                </div>
            </div>
            
            <ProductList products={paginatedProducts} />
            
            {totalPages > 1 && (
                <div style={{ marginTop: '20px', display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <button 
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}
                        style={{ padding: '8px 16px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                    >
                        Попередня
                    </button>
                    
                    <span>Сторінка {currentPage} з {totalPages}</span>
                    
                    <button 
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}
                        style={{ padding: '8px 16px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                    >
                        Наступна
                    </button>
                </div>
            )}
        </div>
    );
}