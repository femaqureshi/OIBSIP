import { Link } from 'react-router-dom';
import { Mail, Phone, Pizza } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16 pt-10 pb-6 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 text-white font-extrabold text-xl mb-3">
            <Pizza size={24} /> FeemaFoods
          </div>
          <p className="text-sm text-gray-400">
            Hot, fresh pizza delivered to your door — built with love in Pakistan.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Contact</h4>
          <p className="flex items-center gap-2 text-sm mb-2">
            <Mail size={16} /> fema.qureshi@gmail.com
          </p>
          <p className="flex items-center gap-2 text-sm">
            <Phone size={16} /> 0325-8866602
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm">
            <Link to="/" className="hover:text-white">Menu</Link>
            <Link to="/build" className="hover:text-white">Build Your Pizza</Link>
            <Link to="/orders" className="hover:text-white">Track Order</Link>
            <Link to="/admin/login" className="hover:text-white text-gray-500">Admin Portal</Link>
          </div>
        </div>
      </div>
      <p className="text-center text-xs text-gray-500 mt-8">
        © 2026 FeemaFoods. All rights reserved.
      </p>
    </footer>
  );
}