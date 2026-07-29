import { Link } from 'react-router-dom';
import { ShoppingCart, Pizza, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ cartCount }) {
  const { user, logout } = useAuth();
  return (
    <nav className="bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-4 flex justify-between items-center shadow-lg sticky top-0 z-50">
      <Link to="/" className="flex items-center gap-2 font-extrabold text-2xl">
        <Pizza size={28} /> FeemaFoods
      </Link>
      <div className="flex items-center gap-6 text-sm font-medium">
        <Link to="/build" className="hover:text-orange-200 transition">Build Pizza</Link>
{user && <Link to="/orders" className="hover:text-orange-200 transition">My Orders</Link>}
        <Link to="/" className="hover:text-orange-200 transition">Menu</Link>
        <Link to="/cart" className="flex items-center gap-1 hover:text-orange-200 transition">
          <ShoppingCart size={18} /> Cart ({cartCount})
        </Link>
        {user?.role === 'admin' && (
          <Link to="/admin" className="flex items-center gap-1 hover:text-orange-200 transition">
            <LayoutDashboard size={18} /> Dashboard
          </Link>
        )}
        {user ? (
          <button onClick={logout} className="bg-white text-red-600 px-4 py-1.5 rounded-full font-semibold hover:bg-orange-100 transition">
            Logout
          </button>
        ) : (
          <Link to="/login" className="bg-white text-red-600 px-4 py-1.5 rounded-full font-semibold hover:bg-orange-100 transition">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}