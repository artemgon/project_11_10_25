import React from 'react';

export default function ProductFilters({ filters, onFilterChange, onReset, onSortToggle, totalProducts }) {
    const categories = ["Всі", "Одяг", "Взуття", "Аксесуари"];
    
    const handleCategoryChange = (category) => {
        onFilterChange({...filters, category});
    };
    
    const handlePriceChange = (e) => {
        const { name, value } = e.target;
        onFilterChange({...filters, [name]: parseInt(value)});
    };

    return (
        <div style={{ 
            border: '1px solid #ddd', 
            padding: '20px', 
            borderRadius: '8px',
            marginBottom: '20px',
            backgroundColor: '#f9f9f9'
        }}>
            <h3>Фільтри та сортування</h3>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px', marginBottom: '20px' }}>
                <div>
                    <h4>Категорія:</h4>
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => handleCategoryChange(cat)}
                                style={{
                                    padding: '8px 15px',
                                    backgroundColor: filters.category === cat ? '#007bff' : '#e9ecef',
                                    color: filters.category === cat ? 'white' : 'black',
                                    border: '1px solid #ccc',
                                    borderRadius: '4px',
                                    cursor: 'pointer'
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
                
                <div>
                    <h4>Сортування:</h4>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button
                            onClick={onSortToggle}
                            style={{
                                padding: '8px 20px',
                                backgroundColor: filters.sortOrder === "asc" ? '#28a745' : '#dc3545',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontWeight: 'bold',
                                fontSize: '16px'
                            }}
                        >
                            {filters.sortOrder === "asc" ? "↑ За зростанням ціни" : "↓ За спаданням ціни"}
                        </button>
                    </div>
                </div>
            </div>
            
            <div style={{ marginBottom: '20px' }}>
                <h4>Діапазон цін:</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '30px', flexWrap: 'wrap' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px' }}>Мінімальна ціна: ${filters.minPrice}</label>
                        <input
                            type="range"
                            name="minPrice"
                            min="0"
                            max="100"
                            step="5"
                            value={filters.minPrice}
                            onChange={handlePriceChange}
                            style={{ width: '250px' }}
                        />
                    </div>
                    
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px' }}>Максимальна ціна: ${filters.maxPrice}</label>
                        <input
                            type="range"
                            name="maxPrice"
                            min="0"
                            max="100"
                            step="5"
                            value={filters.maxPrice}
                            onChange={handlePriceChange}
                            style={{ width: '250px' }}
                        />
                    </div>
                    
                    <div style={{ 
                        padding: '12px 20px', 
                        backgroundColor: '#007bff', 
                        color: 'white', 
                        borderRadius: '6px',
                        minWidth: '180px',
                        textAlign: 'center'
                    }}>
                        <div style={{ fontSize: '14px' }}>Поточний діапазон:</div>
                        <div style={{ fontSize: '20px', fontWeight: 'bold' }}>${filters.minPrice} - ${filters.maxPrice}</div>
                    </div>
                </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
                <button
                    onClick={onReset}
                    style={{
                        padding: '12px 25px',
                        backgroundColor: '#dc3545',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        fontSize: '16px'
                    }}
                >
                    Скинути всі фільтри
                </button>
                
                <div style={{ 
                    padding: '10px 20px', 
                    backgroundColor: '#28a745', 
                    color: 'white', 
                    borderRadius: '6px',
                    fontSize: '16px'
                }}>
                    Знайдено товарів: <strong>{totalProducts}</strong>
                </div>
            </div>
        </div>
    );
}