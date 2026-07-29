import { useEffect, useState } from 'react';
import API from '../api/axios';

export default function Menu({ addToCart }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    API.get('/menu').then(res => setItems(res.data));
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Our Pizza Menu</h2>
      {items.length === 0 && <p className="text-center text-gray-500">No items yet — admin needs to add some.</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {items.map(item => (
          <div key={item._id} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden">
            <img
              src={item.imageUrl || 'https://images.unsplash.com/photo-1548369937-47519962c11a?auto=format&fit=crop&w=500&q=80'}
              alt={item.name}
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
              <p className="text-gray-500 text-sm mb-2">{item.description}</p>
              <div className="flex justify-between items-center">
                <span className="font-bold text-red-600">Rs. {item.price}</span>
                <button
                  onClick={() => addToCart(item)}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 rounded-full text-sm font-semibold transition"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}