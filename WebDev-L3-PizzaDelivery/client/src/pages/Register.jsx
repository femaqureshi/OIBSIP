import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const { login } = useAuth();
  const nav = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/register', form);
      login(res.data.user, res.data.token);
      nav('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-600 to-orange-500">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Create Account</h2>
        <input required placeholder="Full Name" className="border rounded-lg p-3 w-full mb-3"
          onChange={e => setForm({ ...form, name: e.target.value })} />
        <input required type="email" placeholder="Email" className="border rounded-lg p-3 w-full mb-3"
          onChange={e => setForm({ ...form, email: e.target.value })} />
        <input required type="password" placeholder="Password" className="border rounded-lg p-3 w-full mb-4"
          onChange={e => setForm({ ...form, password: e.target.value })} />
        <button className="bg-red-600 hover:bg-red-700 text-white w-full py-3 rounded-lg font-semibold transition">
          Sign Up
        </button>
      </form>
    </div>
  );
}