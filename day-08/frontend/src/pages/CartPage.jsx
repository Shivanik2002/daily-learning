import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';

export default function CartPage() {
  const { cart, updateQty, removeFromCart, clearCart, total } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleCheckout = async () => {
    if (!user) {
      navigate('/login?redirect=/cart');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      const payload = {
        items: cart.map((item) => ({
          product_id: item.id,
          quantity: item.qty,
        })),
      };
      await api.post('/orders/', payload);
      clearCart();
      navigate('/orders');
    } catch (err) {
      setError(err.response?.data?.detail || 'Checkout failed. Please check stock availability.');
    } finally {
      setSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h3>Your Cart is Empty</h3>
        <p style={{ color: '#64748b' }}>Browse the product catalog to add items.</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '750px', margin: '0 auto' }}>
      <h2>Shopping Cart</h2>
      {error && <p className="error-text" style={{ marginBottom: '12px' }}>{error}</p>}

      {cart.map((item) => (
        <div
          key={item.id}
          className="book-card"
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}
        >
          <div>
            <h4>{item.name}</h4>
            <p style={{ color: '#64748b', margin: 0 }}>
              ${parseFloat(item.price).toFixed(2)} each (Max stock: {item.stock})
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button onClick={() => updateQty(item.id, item.qty - 1)} style={{ padding: '4px 10px' }}>-</button>
            <strong>{item.qty}</strong>
            <button
              disabled={item.qty >= item.stock}
              onClick={() => updateQty(item.id, item.qty + 1)}
              style={{ padding: '4px 10px' }}
            >
              +
            </button>
            <button
              onClick={() => removeFromCart(item.id)}
              className="btn-fav remove"
              style={{ width: 'auto', marginLeft: '10px' }}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px', paddingTop: '16px', borderTop: '2px solid #e2e8f0' }}>
        <h3>Total: ${total.toFixed(2)}</h3>
        <button
          disabled={submitting}
          onClick={handleCheckout}
          className="btn-submit"
          style={{ padding: '12px 24px', fontSize: '1rem' }}
        >
          {submitting ? 'Placing Order...' : 'Checkout & Place Order'}
        </button>
      </div>
    </div>
  );
}
