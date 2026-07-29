import { useEffect, useState } from 'react';
import API from '../api/axios';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function Admin() {
  const [tab, setTab] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [menuForm, setMenuForm] = useState({ name: '', description: '', price: '', imageUrl: '' });

  const loadData = () => {
    API.get('/orders').then(res => setOrders(res.data));
    API.get('/inventory').then(res => setInventory(res.data));
  };
  useEffect(() => { loadData(); }, []);

  const updateStatus = async (id, status) => {
    await API.put(`/orders/${id}`, { status });
    loadData();
  };

  const addMenuItem = async (e) => {
    e.preventDefault();
    await API.post('/menu', menuForm);
    alert('Added!');
    setMenuForm({ name: '', description: '', price: '', imageUrl: '' });
  };

  const chartData = orders.reduce((acc, o) => {
    const day = new Date(o.createdAt).toLocaleDateString();
    const found = acc.find(d => d.day === day);
    if (found) found.total += o.totalAmount; else acc.push({ day, total: o.totalAmount });
    return acc;
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6">Admin Dashboard</h2>

      <div className="flex gap-2 mb-6">
        {['orders', 'inventory', 'menu'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-5 py-2 rounded-full font-medium capitalize ${tab === t ? 'bg-red-600 text-white' : 'bg-gray-100'}`}>
            {t}
          </button>
        ))}
      </div>

      {tab === 'orders' && (
        <>
          <div className="bg-white rounded-xl shadow p-4 mb-6 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="day" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Bar dataKey="total" fill="#dc2626" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          {orders.map(o => (
            <div key={o._id} className="bg-white rounded-xl shadow p-4 mb-3 flex justify-between items-center">
              <div>
                <p className="font-semibold">{o.customerName} — Rs. {o.totalAmount}</p>
                <p className="text-sm text-gray-500">{o.customerEmail}</p>
              </div>
              <select value={o.status} onChange={e => updateStatus(o._id, e.target.value)}
                className="border rounded-lg p-2">
                {['Pending', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'].map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          ))}
        </>
      )}

      {tab === 'inventory' && (
  <>
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.target;
        await API.post('/inventory', {
          ingredientName: form.name.value,
          quantity: Number(form.qty.value),
          unit: form.unit.value || 'kg',
          lowStockThreshold: Number(form.threshold.value) || 5
        });
        form.reset();
        loadData();
      }}
      className="bg-white rounded-xl shadow p-4 mb-6 flex gap-2 flex-wrap"
    >
      <input name="name" required placeholder="Item name" className="border p-2 rounded" />
      <input name="qty" required type="number" placeholder="Quantity" className="border p-2 rounded w-28" />
      <input name="unit" placeholder="Unit (e.g. kg, pcs)" className="border p-2 rounded w-28" />
      <input name="threshold" type="number" placeholder="Low alert at" className="border p-2 rounded w-32" />
      <button type="submit" className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded font-semibold transition">
        Add Item
      </button>
    </form>

    <div className="grid md:grid-cols-2 gap-4">
      {inventory.map((i) => (
        <div
          key={i._id}
          className={`bg-white rounded-xl shadow p-4 ${i.quantity < i.lowStockThreshold ? 'border-2 border-red-500' : ''}`}
        >
          <p className="font-semibold">{i.ingredientName}</p>
          <div className="flex items-center gap-2 mt-2">
            <input
              type="number"
              defaultValue={i.quantity}
              id={`qty-${i._id}`}
              className="border p-1 rounded w-24"
            />
            <span className="text-sm text-gray-500">{i.unit}</span>
            <button
              type="button"
              onClick={async () => {
                const newQty = document.getElementById(`qty-${i._id}`).value;
                await API.put(`/inventory/${i._id}`, { quantity: Number(newQty) });
                loadData();
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1 rounded transition"
            >
              Update
            </button>
          </div>
          {i.quantity < i.lowStockThreshold && (
            <p className="text-red-600 text-xs font-bold mt-2">LOW STOCK</p>
          )}
        </div>
      ))}
      {inventory.length === 0 && (
        <p className="text-gray-500">No inventory items yet — add one above.</p>
      )}
    </div>
  </>
)}

      {tab === 'menu' && (
        <form onSubmit={addMenuItem} className="bg-white rounded-xl shadow p-6 max-w-md space-y-3">
          <input required placeholder="Name" value={menuForm.name} className="border p-2 w-full rounded"
            onChange={e => setMenuForm({ ...menuForm, name: e.target.value })} />
          <input placeholder="Description" value={menuForm.description} className="border p-2 w-full rounded"
            onChange={e => setMenuForm({ ...menuForm, description: e.target.value })} />
          <input required type="number" placeholder="Price" value={menuForm.price} className="border p-2 w-full rounded"
            onChange={e => setMenuForm({ ...menuForm, price: e.target.value })} />
          <input placeholder="Image URL" value={menuForm.imageUrl} className="border p-2 w-full rounded"
            onChange={e => setMenuForm({ ...menuForm, imageUrl: e.target.value })} />
          <button className="bg-red-600 text-white px-4 py-2 rounded-lg w-full font-semibold">Add Item</button>
        </form>
      )}
    </div>
  );
}