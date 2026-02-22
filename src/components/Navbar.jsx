import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ cartCount }) => {
  return (
    <nav className="bg-zinc-900 border-b border-zinc-800 p-4 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-blue-500 hover:text-blue-400 transition-colors">
          RigBuilder
        </Link>
        
        <div className="flex gap-6 items-center">
          <Link to="/builder" className="text-zinc-300 hover:text-white font-medium transition-colors">
            Build PC
          </Link>
          
          {/* THE CART BUTTON */}
          <Link to="/cart" className="bg-blue-600 px-5 py-2 rounded-lg font-bold text-white hover:bg-blue-700 transition-colors flex items-center gap-2">
            Cart
            {cartCount > 0 && (
              <span className="bg-white text-blue-600 px-2 py-0.5 rounded-full text-xs">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;