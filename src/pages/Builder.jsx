import React, { useState, useEffect } from 'react';
import { fetchParts } from '../data/parts'; // 1. Import our fake API

const Builder = ({ cart, addToCart, clearCart }) => {
  // 2. Setup our State
  const [parts, setParts] = useState([]); // Holds the massive database
  const [loading, setLoading] = useState(true); // Controls the loading screen
  const [activeTab, setActiveTab] = useState('cpu'); // Keeps track of which tab is clicked

  // 3. THE API CALL: Run this once when the page loads
  useEffect(() => {
    const getParts = async () => {
      const data = await fetchParts(); // Wait for the 0.8s fake delay
      setParts(data); // Save data to state
      setLoading(false); // Turn off the loading screen
    };
    getParts();
  }, []);

  // 4. The Categories for our Tabs
  const categories = ['cpu', 'motherboard', 'gpu', 'ram', 'psu'];

  // 5. THE FILTER: Only show parts that match the clicked tab
  const displayedParts = parts.filter(part => part.type === activeTab);

  return (
    <div className="p-8 text-white min-h-screen">
      
      {/* HEADER SECTION */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-bold text-blue-500">RigBuilder</h1>
        <div className="flex gap-4 items-center">
            {cart.length > 0 && (
              <button 
                onClick={clearCart}
                className="cursor-pointer bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700 text-sm font-bold transition-colors">
                Reset Cart
              </button>
            )}
            <div className="bg-zinc-800 p-3 rounded-lg border border-zinc-700">
              Total: <span className="text-green-400 font-bold">
                ₹{cart.reduce((sum, item) => sum + item.price, 0).toLocaleString()}
              </span>
            </div>
        </div>
      </div>

      {/* TABS SECTION */}
      <div className="flex gap-4 mb-8 border-b border-zinc-800 pb-4 overflow-x-auto">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setActiveTab(category)}
            className={`cursor-pointer px-6 py-2 rounded-lg font-bold capitalize transition-colors ${
              activeTab === category 
                ? 'bg-blue-600 text-white' // Active tab color
                : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700' // Inactive tab color
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* GRID SECTION */}
      {loading ? (
        // Show this while waiting for the Fake API
        <div className="text-center mt-20 text-xl font-bold text-zinc-400 animate-pulse">
          Fetching live parts data...
        </div>
      ) : (
        // Show the filtered grid once loaded
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {displayedParts.map((part) => (
            <div key={part.id} className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 hover:border-blue-500 transition-all shadow-lg flex flex-col justify-between">
              
              <div>
                <h2 className="text-xl font-bold mb-3">{part.name}</h2>
                {/* Dynamic Specs: Only show if the part actually has it */}
                <div className="text-zinc-400 text-sm mb-4 space-y-1">
                    {part.socket && <p>Socket: <span className="text-zinc-200">{part.socket}</span></p>}
                    {part.ramType && <p>RAM Type: <span className="text-zinc-200">{part.ramType}</span></p>}
                    {part.wattage && <p>Power Draw: <span className="text-yellow-400">{part.wattage}W</span></p>}
                    {part.maxWattage && <p>Max Output: <span className="text-yellow-400">{part.maxWattage}W</span></p>}
                </div>
              </div>
              
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-zinc-800">
                  <span className="text-2xl font-bold text-white">₹{part.price.toLocaleString()}</span>
                  <button 
                    onClick={() => addToCart(part)}
                    className="cursor-pointer bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                    Add +
                  </button>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Builder;