import { Link } from 'react-router-dom';

export default function Cart({ cart, removeFromCart }) {
  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <div className="max-w-xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
      {cart.length === 0 && (
        <p className="text-gray-500">
          Cart is empty. <Link to="/" className="text-red-600 font-semibold">Browse Menu</Link>
        </p>
      )}
      {cart.map((item, idx) => (
        <div key={idx} className="flex justify-between items-center border-b py-3">
          <span>{item.name} x {item.quantity}</span>
          <span className="font-medium">Rs. {item.price * item.quantity}</span>
          <button onClick={() => removeFromCart(idx)} className="text-red-600 text-sm hover:underline">
            Remove
          </button>
        </div>
      ))}
      {cart.length > 0 && (
        <>
          <p className="font-bold text-lg mt-4">Total: Rs. {total}</p>
          <Link to="/checkout">
            <button className="mt-4 bg-red-600 hover:bg-red-700 text-white w-full py-3 rounded-lg font-semibold transition">
              Proceed to Checkout
            </button>
          </Link>
        </>
      )}
    </div>
  );
}