import { useState } from 'react';
import API from '../api/axios';
import { useNavigate } from 'react-router-dom';

export default function Checkout({ cart, clearCart }) {
  const [form, setForm] = useState({ customerName: '', customerEmail: '', customerPhone: '', address: '' });
  const [payment, setPayment] = useState('COD');
  const [showSummary, setShowSummary] = useState(false);
  const nav = useNavigate();

  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const handleReview = (e) => {
    e.preventDefault();
    setShowSummary(true);
  };

  const handleFinalSubmit = async () => {
    const orderData = {
      ...form,
      items: cart.map((i) => ({ menuItem: i._id, quantity: i.quantity, price: i.price })),
      totalAmount: total,
      paymentStatus: payment === 'COD' ? 'Pending' : 'Paid',
    };

    if (payment === 'Card') {
      const confirmPay = window.confirm(`Simulate Razorpay test payment of Rs. ${total}? Click OK for "Success".`);
      if (!confirmPay) return;
    }

    try {
      await API.post('/orders', orderData);
      alert('Order placed successfully! Track it under "My Orders".');
      clearCart();
      nav('/orders');
    } catch (err) {
      alert(err.response?.data?.message || 'Error placing order');
    }
  };

  if (showSummary) {
    return (
      <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-lg mt-6">
        <h2 className="text-2xl font-bold mb-4 border-b pb-2">Order Summary</h2>
        <div className="space-y-2 mb-4">
          {cart.map((item, idx) => (
            <div key={idx} className="flex justify-between text-sm">
              <span>{item.name} x {item.quantity}</span>
              <span className="font-semibold">Rs. {item.price * item.quantity}</span>
            </div>
          ))}
          <div className="border-t pt-2 flex justify-between font-bold text-lg">
            <span>Total to Pay:</span>
            <span className="text-red-600">Rs. {total}</span>
          </div>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg text-xs text-gray-600 mb-6 space-y-1">
          <p><strong>Deliver to:</strong> {form.customerName}</p>
          <p><strong>Address:</strong> {form.address}</p>
          <p><strong>Contact:</strong> {form.customerPhone} ({form.customerEmail})</p>
          <p><strong>Payment Method:</strong> {payment === 'COD' ? 'Cash on Delivery' : 'Card (Razorpay Test)'}</p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setShowSummary(false)}
            className="flex-1 border border-gray-300 py-2 rounded-lg font-medium hover:bg-gray-100 transition"
          >
            Edit Details
          </button>
          <button
            type="button"
            onClick={handleFinalSubmit}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold transition"
          >
            Confirm & Pay
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleReview} className="p-6 max-w-md mx-auto space-y-3">
      <h2 className="text-2xl font-bold mb-4">Checkout Details</h2>
      <input
        required
        placeholder="Full Name"
        className="border p-3 w-full rounded-lg"
        onChange={(e) => setForm({ ...form, customerName: e.target.value })}
      />
      <input
        required
        type="email"
        placeholder="Email"
        className="border p-3 w-full rounded-lg"
        onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
      />
      <input
        required
        placeholder="Phone"
        className="border p-3 w-full rounded-lg"
        onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
      />
      <input
        required
        placeholder="Delivery Address"
        className="border p-3 w-full rounded-lg"
        onChange={(e) => setForm({ ...form, address: e.target.value })}
      />

      <div>
        <p className="font-medium mb-2">Payment Method</p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setPayment('COD')}
            className={`flex-1 border-2 rounded-lg py-2 font-medium ${
              payment === 'COD' ? 'border-red-600 bg-red-50 text-red-700' : 'border-gray-200'
            }`}
          >
            Cash on Delivery
          </button>
          <button
            type="button"
            onClick={() => setPayment('Card')}
            className={`flex-1 border-2 rounded-lg py-2 font-medium ${
              payment === 'Card' ? 'border-red-600 bg-red-50 text-red-700' : 'border-gray-200'
            }`}
          >
            Card (Razorpay Test)
          </button>
        </div>
      </div>

      <p className="font-bold text-lg pt-2">Total: Rs. {total}</p>
      <button type="submit" className="bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg w-full font-semibold transition">
        Review Order Summary
      </button>
    </form>
  );
}