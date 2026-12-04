import React, { useState, useEffect } from 'react';
import api from '../services/api';

export default function MyOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/')
      .then((res) => setOrders(res.data.results || res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading your orders...</p>;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2>My Orders</h2>
      {orders.length === 0 ? (
        <p>You have not placed any orders yet.</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="book-card" style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <strong>Order #{order.id}</strong>
              <span style={{ textTransform: 'uppercase', fontWeight: 'bold', color: '#4f46e5' }}>
                {order.status}
              </span>
            </div>
            <p style={{ fontSize: '0.85rem', color: '#64748b' }}>
              Placed on: {new Date(order.created_at).toLocaleString()}
            </p>
            <ul style={{ paddingLeft: '20px', margin: '10px 0' }}>
              {order.items.map((item) => (
                <li key={item.id}>
                  {item.product_name} — {item.quantity} x ${parseFloat(item.price).toFixed(2)}
                </li>
              ))}
            </ul>
            <p style={{ fontWeight: 'bold', textAlign: 'right', margin: 0 }}>
              Total Paid: ${parseFloat(order.total_amount).toFixed(2)}
            </p>
          </div>
        ))
      )}
    </div>
  );
}
