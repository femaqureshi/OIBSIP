import { useEffect, useState } from 'react';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

const STAGES = ['Pending', 'Preparing', 'Out for Delivery', 'Delivered'];

export default function OrderTracking() {
  const [orders, setOrders] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    const fetchOrders = () => {
      API.get('/orders').then(res => {
        setOrders(res.data.filter(o => o.customerEmail === user?.email));
      });
    };
    fetchOrders();
    const interval = setInterval(fetchOrders, 5000); // poll every 5s
    return () => clearInterval(interval);
  }, [user]);

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">My Orders</h2>
      {orders.map(o => {
        const stageIdx = STAGES.indexOf(o.status);
        return (
          <div key={o._id} className="bg-white rounded-xl shadow p-5 mb-4">
            <div className="flex justify-between mb-3">
              <span className="font-semibold">Order #{o._id.slice(-6)}</span>
              <span className="text-red-600 font-bold">Rs. {o.totalAmount}</span>
            </div>
            <div className="flex items-center">
              {STAGES.map((stage, i) => (
                <div key={stage} className="flex-1 flex flex-col items-center">
                  <div className={`w-4 h-4 rounded-full ${i <= stageIdx ? 'bg-green-500' : 'bg-gray-200'}`} />
                  <span className="text-xs mt-1 text-center">{stage}</span>
                  {i < STAGES.length - 1 && (
                    <div className={`h-0.5 w-full absolute mt-2 ${i < stageIdx ? 'bg-green-500' : 'bg-gray-200'}`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}