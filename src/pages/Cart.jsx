import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Cart = ({ cart, removeFromCart }) => {
  // ==========================================
  // 1. BASIC MATH & COMPATIBILITY LOGIC
  // ==========================================
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const totalWattage = cart.reduce((sum, item) => sum + (item.wattage || 0), 0);

  const cpu = cart.find(item => item.type === 'cpu');
  const motherboard = cart.find(item => item.type === 'motherboard');
  const psu = cart.find(item => item.type === 'psu');
  const ram = cart.find(item => item.type === 'ram');

  const warnings = [];
  if (cpu && motherboard && cpu.socket !== motherboard.socket) {
    warnings.push(`🔥 CRITICAL: Your ${cpu.name} (${cpu.socket}) will NOT fit in the ${motherboard.name} (${motherboard.socket}).`);
  }
  if (motherboard && ram && motherboard.ramType !== ram.ramType) {
    warnings.push(`❌ ERROR: Your Motherboard needs ${motherboard.ramType} memory, but you chose ${ram.ramType} RAM.`);
  }
  if (psu && totalWattage + 100 > psu.maxWattage) {
    warnings.push(`⚡ WARNING: Your build draws ${totalWattage}W. The ${psu.name} might not be powerful enough.`);
  }

  // ==========================================
  // 2. THE AI ENGINE (Professional Review)
  // ==========================================
  const [aiReview, setAiReview] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const askAiAboutBuild = async () => {
    setIsAnalyzing(true);
    setAiReview(''); 

    const apiKey = import.meta.env.VITE_GROQ_API_KEY; 
    
    const partNames = cart.map(item => item.name).join(', ');
    
    // Professional, custom prompt for the AI
    const prompt = `You are an expert PC hardware engineer. I am building a PC with exactly these parts: ${partNames}. 
    Write a highly custom, 3-sentence technical review of this build. 
    Point out any specific CPU/GPU bottlenecks, praise good component pairings, and give a final verdict. Do not use generic answers.`;

    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile", 
          messages: [{ role: "user", content: prompt }]
        })
      });

      const data = await response.json();
      
      // Catch bad API keys or server errors
      if (!response.ok) {
        console.log("GROQ ERROR:", data);
        setAiReview(`Connection Error: ${data.error?.message || 'Could not reach the AI.'}`);
        setIsAnalyzing(false);
        return;
      }

      // Inject the AI's response into the UI
      if (data.choices && data.choices.length > 0) {
        setAiReview(data.choices[0].message.content);
      } else {
        setAiReview("Error: The AI analysis failed to generate a response.");
      }
    } catch (error) {
      console.error(error);
      setAiReview("Failed to connect to the AI. Check your internet connection.");
    }
    
    setIsAnalyzing(false);
  };

  // ==========================================
  // 3. THE UI RENDER
  // ==========================================
  return (
    <div className="min-h-screen text-white p-8">
      <h1 className="text-4xl font-bold mb-8 text-blue-500">Your Rig Check</h1>

      {cart.length === 0 ? (
        <div className="text-center mt-20">
          <h2 className="text-2xl text-zinc-400">Your cart is empty...</h2>
          <Link to="/builder" className="inline-block mt-6 bg-blue-600 px-6 py-3 rounded-lg font-bold hover:bg-blue-700">
            Start Building
          </Link>
        </div>
      ) : (
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* LEFT COLUMN: Parts List & AI Feature */}
          <div className="md:col-span-2 space-y-6">
            
            {/* COMPATIBILITY WARNINGS */}
            {warnings.length > 0 && (
              <div className="bg-red-900/40 border-l-4 border-red-500 p-4 rounded-r-lg">
                <h3 className="text-red-400 font-bold text-lg mb-2">Compatibility Issues Detected:</h3>
                <ul className="space-y-2">
                  {warnings.map((warning, index) => (
                    <li key={index} className="text-red-200 font-medium">{warning}</li>
                  ))}
                </ul>
              </div>
            )}
            
            {/* ITEMS LIST */}
            <div className="space-y-4">
              {cart.map((item, index) => (
                <div key={index} className="flex justify-between items-center bg-zinc-900 p-4 rounded-lg border border-zinc-800">
                  <div>
                    <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1 block">{item.type}</span>
                    <h3 className="font-bold text-lg">{item.name}</h3>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="text-xl font-bold">₹{item.price.toLocaleString()}</span>
                    <button 
                      onClick={() => removeFromCart(index)}
                      className="text-red-500 hover:text-red-400 font-bold cursor-pointer">
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* THE AI FEATURE UI */}
            <div className="mt-8 bg-zinc-900 p-6 rounded-xl border border-blue-500/30">
              <div className="flex justify-between items-center mb-2">
                <div>
                  <h3 className="text-xl font-bold text-blue-400">AI Build Analyst</h3>
                  <p className="text-sm text-zinc-400 mt-1">Let AI review your build for bottlenecks and performance.</p>
                </div>
                <button 
                  onClick={askAiAboutBuild}
                  disabled={isAnalyzing || cart.length === 0}
                  className={`px-6 py-2 rounded-lg font-bold transition-all cursor-pointer ${
                    isAnalyzing || cart.length === 0 
                      ? 'bg-zinc-700 text-zinc-500 cursor-not-allowed' 
                      : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20'
                  }`}
                >
                  {isAnalyzing ? 'Analyzing...' : 'AI Review'}
                </button>
              </div>
              
              {aiReview && (
                <div className="mt-6 p-5 bg-black/40 rounded-lg border border-zinc-800 text-zinc-300 leading-relaxed shadow-inner">
                  <span className="text-blue-500 font-bold mr-2">Analysis:</span> 
                  {aiReview}
                </div>
              )}
            </div>

          </div>

          {/* RIGHT COLUMN: The Receipt */}
          <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 h-fit sticky top-8">
            <h3 className="text-xl font-bold mb-4 border-b border-zinc-700 pb-2">Build Summary</h3>
            
            <div className="flex justify-between mb-2 text-zinc-400">
              <span>Total Power Draw</span>
              <span className="text-yellow-400 font-bold">{totalWattage}W</span>
            </div>
            
            <div className="flex justify-between mt-4 pt-4 border-t border-zinc-700 text-xl font-bold text-green-400">
              <span>Total Price</span>
              <span>₹{total.toLocaleString()}</span>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default Cart;