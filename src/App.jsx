import React, { useState } from 'react';

const App = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [aiResult, setAiResult] = useState(null);

  const [formData, setFormData] = useState({
    origin: '',
    destination: '',
    departureDate: '',
    returnDate: '',
    adults: 2,
    kids: 0,
    budgetTier: 'Standard',
    specialEvent: '',
    interests: []
  });

  const interestsOptions = [
    "🍽️ Fine Dining", "🍲 Local Cuisine", "🎨 Arts & Culture", "🛍️ Shopping", 
    "🏛️ Historical Sites", "🌲 Nature & Parks", "🧗‍♂️ Adventure", "🍹 Nightlife", 
    "⚽ Live Sports", "🏖️ Beach & Sun"
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleInterestToggle = (interest) => {
    setFormData(prev => {
      const currentInterests = prev.interests;
      if (currentInterests.includes(interest)) {
        return { ...prev, interests: currentInterests.filter(i => i !== interest) };
      } else {
        return { ...prev, interests: [...currentInterests, interest] };
      }
    });
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setIsLoading(true);
    setAiResult(null);

    try {
      // Use the exact IP from your Uvicorn terminal
      const response = await fetch('http://127.0.0.1:8000/plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) throw new Error("Backend connection failed.");

      const data = await response.json();
      setAiResult(data.itinerary); 
      
    } catch (error) {
      console.error("Error:", error);
      setAiResult("Oops! Couldn't connect to the AI Agent. Check your Python terminal!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed p-6 md:p-12 font-sans flex flex-col items-center justify-center relative"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1501630834273-4b5604d2ee31?q=80&w=2560&auto=format&fit=crop')" }}
    >
      <div className="w-full max-w-5xl bg-white/80 backdrop-blur-2xl rounded-3xl shadow-2xl overflow-hidden border border-white/60 mb-8">
        <div className="px-10 pt-12 pb-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 flex items-center justify-center gap-3">
            <span className="text-slate-800">✈️</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
              AI Travel Architect
            </span>
          </h1>
          <p className="text-slate-700 text-lg font-medium">Design your ultimate getaway in seconds.</p>
        </div>

        <form className="px-10 pb-12 space-y-8" onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-8">
            <input type="text" name="origin" placeholder="Departure City" onChange={handleChange} className="p-4 bg-white/70 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
            <input type="text" name="destination" placeholder="Dream Destination" onChange={handleChange} className="p-4 bg-white/70 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          <div className="grid grid-cols-2 gap-8">
            <input type="date" name="departureDate" onChange={handleChange} className="p-4 bg-white/70 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
            <input type="date" name="returnDate" onChange={handleChange} className="p-4 bg-white/70 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          <div className="flex items-end gap-5 p-4 bg-white/40 rounded-2xl border border-white/50">
             <div className="flex gap-3">
                <input type="number" name="adults" min="0" defaultValue="2" onChange={handleChange} className="w-20 p-3 bg-white border rounded-xl text-center font-bold" />
                <input type="number" name="kids" min="0" defaultValue="0" onChange={handleChange} className="w-20 p-3 bg-white border rounded-xl text-center font-bold" />
             </div>
             <div className="flex-grow flex bg-white/80 p-1.5 rounded-xl border">
                {['Budget', 'Standard', 'Luxury'].map((tier) => (
                  <button key={tier} type="button" onClick={() => setFormData({...formData, budgetTier: tier})} className={`flex-1 py-2 rounded-lg text-sm font-bold ${formData.budgetTier === tier ? 'bg-blue-500 text-white shadow-md' : 'text-slate-500'}`}>{tier}</button>
                ))}
             </div>
             <input type="text" name="specialEvent" placeholder="Special Event?" onChange={handleChange} className="w-1/3 p-3 bg-white border rounded-xl outline-none" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {interestsOptions.map((opt) => (
                <label key={opt} className={`flex items-center gap-2 px-4 py-3 bg-white/80 border rounded-xl cursor-pointer ${formData.interests.includes(opt) ? 'border-blue-500 ring-1 ring-blue-500' : 'border-slate-200'}`}>
                  <input type="checkbox" checked={formData.interests.includes(opt)} onChange={() => handleInterestToggle(opt)} className="hidden" />
                  <span className="text-xs font-semibold">{opt}</span>
                </label>
              ))}
          </div>

          <button type="submit" disabled={isLoading} className="w-full py-5 rounded-2xl shadow-xl transform transition hover:-translate-y-1 bg-gradient-to-b from-sky-400 to-sky-100 text-blue-900 font-extrabold text-xl ring-1 ring-sky-200">
            {isLoading ? '🤖 Planning...' : 'Generate My Perfect Itinerary ☁️'}
          </button>
        </form>
      </div>

      {aiResult && (
        <div className="w-full max-w-5xl bg-white/95 rounded-3xl p-8 shadow-2xl border border-blue-100 animate-fade-in">
          <h2 className="text-2xl font-bold text-blue-900 mb-4 border-b pb-4">Your AI Itinerary</h2>
          <div className="text-slate-700 whitespace-pre-wrap">{aiResult}</div>
        </div>
      )}
    </div>
  );
};

export default App;