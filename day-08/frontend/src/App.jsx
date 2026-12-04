import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Protected from './components/Protected';
import ProductListPage from './pages/ProductListPage';
import CartPage from './pages/CartPage';
import MyOrdersPage from './pages/MyOrdersPage';
import SellerDashboardPage from './pages/SellerDashboardPage';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';
import { CartProvider } from './context/CartContext';
import { useCart } from './hooks/useCart';

function Navbar() {
  const { user, logout } = useAuth();
  const { count, total, clearCart } = useCart();

  return (
    <nav className="navbar">
      <Link to="/" style={{ textDecoration: 'none' }}><h2>MiniShop</h2></Link>
      <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#334155', fontWeight: 600 }}>Products</Link>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Link to="/cart" style={{ textDecoration: 'none', color: '#059669', fontWeight: 600 }}>
            Cart ({count} - ${total.toFixed(2)})
          </Link>
          {count > 0 && (
            <button
              onClick={clearCart}
              className="btn-fav remove"
              style={{ width: 'auto', padding: '4px 8px', fontSize: '0.8rem' }}
            >
              Clear
            </button>
          )}
        </div>

        {user && (
          <Link to="/orders" style={{ textDecoration: 'none', color: '#334155', fontWeight: 600 }}>
            My Orders
          </Link>
        )}

        {user?.role === 'seller' && (
          <Link to="/seller" style={{ textDecoration: 'none', color: '#4f46e5', fontWeight: 600 }}>
            Seller Dashboard
          </Link>
        )}

        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '0.85rem' }}>{user.email} ({user.role})</span>
            <button onClick={logout} className="btn-fav remove" style={{ width: 'auto' }}>Logout</button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '8px' }}>
            <Link to="/login" className="btn-fav add" style={{ textDecoration: 'none', width: 'auto' }}>Login</Link>
            <Link to="/register" className="btn-submit" style={{ textDecoration: 'none', margin: 0, padding: '8px 12px' }}>Register</Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Navbar />
          <div className="container">
            <Routes>
              <Route path="/" element={<ProductListPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/orders" element={<Protected><MyOrdersPage /></Protected>} />
              <Route path="/seller" element={<Protected role="seller"><SellerDashboardPage /></Protected>} />
              <Route path="*" element={<h2>404 - Page Not Found</h2>} />
            </Routes>
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}
