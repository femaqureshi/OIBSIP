import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Admin from './components/Admin';
import ProtectedAdmin from './components/ProtectedAdmin';
import Footer from './components/Footer';
import Login from './pages/Login';
import Register from './pages/Register';
import PizzaBuilder from './pages/PizzaBuilder';
import OrderTracking from './pages/OrderTracking';
import ForgotPassword from './pages/ForgotPassword';

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => setCart(prev => {
    const existing = prev.find(i => i._id === item._id);
    if (existing) return prev.map(i => i._id === item._id ? { ...i, quantity: i.quantity + 1 } : i);
    return [...prev, { ...item, quantity: 1 }];
  });

  const removeFromCart = (idx) => setCart(prev => prev.filter((_, i) => i !== idx));
  const clearCart = () => setCart([]);

  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col justify-between">
          <div>
            <Navbar cartCount={cart.length} />
            <Routes>
              <Route path="/" element={<><Hero /><Menu addToCart={addToCart} /></>} />
              <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} />} />
              <Route path="/checkout" element={<Checkout cart={cart} clearCart={clearCart} />} />
              <Route path="/admin" element={<ProtectedAdmin><Admin /></ProtectedAdmin>} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/admin/login" element={<Login admin />} />
              <Route path="/build" element={<PizzaBuilder addToCart={addToCart} />} />
              <Route path="/orders" element={<OrderTracking />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}