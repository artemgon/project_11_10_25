import React from 'react';
import ProductCatalog from './components/ProductCatalog';
import UserForm from './components/UserForm';
import './App.css';

function App() {
  return (
    <div className="App">
      <ProductCatalog />
      <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px' }}>
        <h2>Форма користувача</h2>
        <UserForm />
      </div>
    </div>
  );
}

export default App;