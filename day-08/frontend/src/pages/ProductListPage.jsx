import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useCart } from '../hooks/useCart';

export default function ProductListPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, cart } = useCart();

  useEffect(() => {
    api.get('/products/')
      .then((res) => setProducts(res.data.results || res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading products...</p>;

  return (
    <div>
      <h2>Mini Shop Catalog</h2>
      {products.length === 0 ? (
        <p>No active products available.</p>
      ) : (
        <div className="books-grid">
          {products.map((product) => {
            const inCart = cart.find((c) => c.id === product.id);
            const maxedOut = product.stock === 0 || (inCart && inCart.qty >= product.stock);

            return (
              <div key={product.id} className="book-card">
                <h4>{product.name}</h4>
                <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Seller: {product.seller_email}</p>
                <div className="book-meta">
                  <span className="book-price">${parseFloat(product.price).toFixed(2)}</span>
                  <span className="book-stock">Stock: {product.stock}</span>
                </div>
                <button
                  disabled={maxedOut}
                  onClick={() => addToCart(product)}
                  className="btn-submit"
                  style={{ width: '100%', opacity: maxedOut ? 0.5 : 1 }}
                >
                  {product.stock === 0 ? 'Out of Stock' : maxedOut ? 'Max Stock in Cart' : 'Add to Cart'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
