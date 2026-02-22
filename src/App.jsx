import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Builder from './pages/Builder';
import Cart from './pages/Cart'; // <-- THIS IS NEW

function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('my-cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('my-cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (part) => {
    setCart([...cart, part]);
  };

  const clearCart = () => {
    setCart([]); 
  };

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar cartCount={cart.length} /> 
      <div className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/builder" element={<Builder cart={cart} addToCart={addToCart} clearCart={clearCart} />} />
          <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} />} /> {/* <-- THIS IS NEW */}
        </Routes>
      </div>
    </div>
  )
}

export default App;