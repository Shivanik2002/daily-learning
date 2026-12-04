import React, { useState, useEffect } from 'react';
import api from '../services/api';

export default function SellerDashboardPage() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [error, setError] = useState('');

  const loadData = () => {
    api.get('/products/?mine=true').then((res) => setProducts(res.data.results || res.data));
    api.get('/orders/').then((res) => setOrders(res.data.results || res.data));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/products/', {
        name,
        price: parseFloat(price),
        stock: parseInt(stock, 10),
        is_active: true,
      });
      setName('');
      setPrice('');
      setStock('');
      loadData();
    } catch (err) {
      setError('Failed to create product. Ensure price > 0 and stock >= 0.');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    await api.delete(`/products/${id}/`);
    loadData();
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await api.patch(`/orders/${orderId}/status/`, { status: newStatus });
      loadData();
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to update order status.');
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
      <div>
        <h3>Manage My Products</h3>
        <form onSubmit={handleCreateProduct} className="form-card" style={{ marginBottom: '20px' }}>
          <h4>+ Add New Product</h4>
          {error && <p className="error-text">{error}</p>}
          <div className="form-group" style={{ marginBottom: '10px' }}>
            <label>Product Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="form-group" style={{ marginBottom: '10px' }}>
            <label>Price ($)</label>
            <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} required />
          </div>
          <div className="form-group" style={{ marginBottom: '14px' }}>
            <label>Stock</label>
            <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} required />
          </div>
          <button type="submit" className="btn-submit" style={{ width: '100%' }}>Create Product</button>
        </form>

        {products.map((prod) => (
          <div key={prod.id} className="book-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div>
              <strong>{prod.name}</strong>
              <p style={{ margin: 0, fontSize: '0.85rem', color: '#64748b' }}>
                ${parseFloat(prod.price).toFixed(2)} | Stock: {prod.stock}
              </p>
            </div>
            <button onClick={() => handleDeleteProduct(prod.id)} className="btn-fav remove" style={{ width: 'auto' }}>
              Delete
            </button>
          </div>
        ))}
      </div>

      <div>
        <h3>Incoming Customer Orders</h3>
        {orders.length === 0 ? (
          <p>No orders contain your products yet.</p>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="book-card" style={{ marginBottom: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <strong>Order #{order.id}</strong>
                <select
                  value={order.status}
                  onChange={(e) => handleStatusChange(order.id, e.target.value)}
                  style={{ padding: '6px', borderRadius: '6px' }}
                >
                  <option value="pending">Pending</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '0 0 8px 0' }}>
                Customer: {order.customer_email}
              </p>
              <ul style={{ paddingLeft: '18px', margin: '0 0 8px 0', fontSize: '0.9rem' }}>
                {order.items.map((item) => (
                  <li key={item.id}>{item.product_name} (x{item.quantity})</li>
                ))}
              </ul>
              <strong>Order Total: ${parseFloat(order.total_amount).toFixed(2)}</strong>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
