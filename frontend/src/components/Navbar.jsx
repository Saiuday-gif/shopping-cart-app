import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-blue-600 p-4 text-white shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">Smart Shop</Link>
        <div className="flex gap-6 items-center">
          <Link to="/" className="hover:text-blue-200">Home</Link>
          <Link to="/login" className="hover:text-blue-200">Login</Link>
          <div className="relative cursor-pointer">
            <ShoppingCart size={24} />
            <span className="absolute -top-2 -right-2 bg-red-500 text-xs rounded-full px-1">2</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;