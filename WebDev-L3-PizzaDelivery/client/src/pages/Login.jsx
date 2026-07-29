import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Login({ admin }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const { login } = useAuth();
  const nav = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = admin ? '/auth/admin/login' : '/auth/login';
      const res = await API.post(url, form);
      login(res.data.user, res.data.token);
      nav(admin ? '/admin' : '/');
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-600 to-orange-500">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-1 text-gray-800">{admin ? 'Admin Login' : 'Welcome Back'}</h2>
        <p className="text-gray-500 mb-6 text-sm">{admin ? 'Restricted access' : 'Login to order your favorite pizza'}</p>
        <input required type="email" placeholder="Email" className="border rounded-lg p-3 w-full mb-3"
          onChange={e => setForm({ ...form, email: e.target.value })} />
        <input required type="password" placeholder="Password" className="border rounded-lg p-3 w-full mb-4"
          onChange={e => setForm({ ...form, password: e.target.value })} />
          {!admin && (
  <div className="text-right mb-4">
    <a href="/forgot-password" className="text-xs text-red-600 hover:underline font-medium">
      Forgot password?
    </a>
  </div>
)}
          
        <button className="bg-red-600 hover:bg-red-700 text-white w-full py-3 rounded-lg font-semibold transition">
          Login
        </button>
        {!admin && <p className="text-sm text-center mt-4 text-gray-500">
          No account? <a href="/register" className="text-red-600 font-semibold">Sign up</a>
        </p>}
      </form>
    </div>
  );
}