import React from 'react';

export default function ProductList({products}) {
    if(products.length === 0) return (
        <div style={{ 
            textAlign: 'center', 
            padding: '40px', 
            border: '2px dashed #ccc', 
            borderRadius: '8px',
            backgroundColor: '#f9f9f9'
        }}>
            <p style={{ fontSize: '18px', color: '#666' }}>Товари відсутні</p>
            <p style={{ color: '#999' }}>Спробуйте змінити параметри фільтрів</p>
        </div>
    );
    
    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
            {products.map(product => (
                <div 
                    key={product.id}
                    style={{
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        padding: '20px',
                        backgroundColor: 'white',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                        transition: 'transform 0.2s'
                    }}
                >
                    <h3 style={{ marginTop: '0', color: '#333' }}>{product.name}</h3>
                    <p style={{ color: '#666', marginBottom: '5px' }}>
                        <strong>Категорія:</strong> {product.category}
                    </p>
                    <p style={{ 
                        fontSize: '1.3em', 
                        fontWeight: 'bold', 
                        color: '#28a745',
                        margin: '10px 0'
                    }}>
                        ${product.price}
                    </p>
                    <div style={{ 
                        padding: '5px 10px', 
                        backgroundColor: '#e9ecef', 
                        borderRadius: '4px',
                        display: 'inline-block',
                        fontSize: '0.9em'
                    }}>
                        ID: {product.id}
                    </div>
                </div>
            ))}
        </div>
    );
}