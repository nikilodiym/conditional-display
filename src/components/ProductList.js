import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import Product from './Product';

const products = [
  { id: 1, name: 'Product 1', price: 29.99 },
  { id: 2, name: 'Product 2', price: 39.99 },
  { id: 3, name: 'Product 3', price: 19.99 },
];

function ProductList() {
  const { addToCart } = useContext(CartContext);

  return (
    <div>
      <h2>Product List</h2>
      <div className="product-list">
        {products.map(product => (
          <Product 
            key={product.id} 
            product={product} 
            onAddToCart={() => addToCart(product)} 
          />
        ))}
      </div>
    </div>
  );
}

export default ProductList;