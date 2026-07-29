import { useState } from 'react';
import API from '../api/axios';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/auth/forgot-password', { email });
      setSent(true);
    } catch (err) {
      alert(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-600 to-orange-500">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-4">Reset Password</h2>
        {sent ? (
          <p className="text-green-600 font-medium">
            Reset link sent! Check your email.
          </p>
        ) : (
          <form onSubmit={handleSubmit}>
            <input
              required
              type="email"
              placeholder="Your email"
              className="border p-3 w-full rounded-lg mb-4"
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="bg-red-600 hover:bg-red-700 text-white w-full py-3 rounded-lg font-semibold transition">
              Send Reset Link
            </button>
          </form>
        )}
      </div>
    </div>
  );
}