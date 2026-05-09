import React, { useState } from 'react';
import ItineraryResults from './ItineraryResults'; // Import the new page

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
    e.preventDefault(); // prevent from the page to refresh
    
    console.log("🚀 handleSubmit started!");
    console.log("Data to send:", formData);
    
    setIsLoading(true);
    setAiResult(null);

    try {
      const response = await fetch('http://127.0.0.1:8000/plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      console.log("📡 Response received:", response.status);

      if (!response.ok) {
        throw new Error("Failed to connect to the backend.");
      }

      const data = await response.json();
      setAiResult(data); // Save the entire JSON object
      
    } catch (error) {
      console.error("❌ Error during fetch:", error);
      setAiResult("Oops! Couldn't connect to the AI Agent. Is the Python server running?");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed p-6 md:p-12 font-sans flex flex-col items-center justify-center selection:bg-blue-500 selection:text-white relative"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1501630834273-4b5604d2ee31?q=80&w=2560&auto=format&fit=crop')" }}
    >
      
      {/* PAGE 1: Show the form ONLY when there is no aiResult */}
      {!aiResult && (
        <div className="w-full max-w-5xl bg-white/80 backdrop-blur-2xl rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] overflow-hidden border border-white/60 mb-8">
          
          <div className="px-10 pt-12 pb-6 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 drop-shadow-sm flex items-center justify-center gap-3">
              <span className="text-slate-800 drop-shadow-md">✈️</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                AI Travel Architect
              </span>
            </h1>
            <p className="text-slate-700 text-lg font-medium">Design your ultimate, hyper-personalized getaway in seconds.</p>
          </div>

          <form className="px-10 pb-12 space-y-8" onSubmit={handleSubmit}>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2 group">
                <label className="text-xs font-bold text-blue-800 uppercase tracking-widest ml-1">Departure City</label>
                <input type="text" name="origin" value={formData.origin} onChange={handleChange} placeholder="e.g. Tel Aviv" className="w-full p-4 bg-white/70 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm text-slate-800 font-medium placeholder-slate-400" />
              </div>
              <div className="space-y-2 group">
                <label className="text-xs font-bold text-blue-800 uppercase tracking-widest ml-1">Dream Destination</label>
                <input type="text" name="destination" value={formData.destination} onChange={handleChange} placeholder="e.g. Tokyo, Japan" className="w-full p-4 bg-white/70 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm text-slate-800 font-medium placeholder-slate-400" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-bold text-blue-800 uppercase tracking-widest ml-1">Departure Date</label>
                <input type="date" name="departureDate" value={formData.departureDate} onChange={handleChange} className="w-full p-4 bg-white/70 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm text-slate-800 font-medium" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-blue-800 uppercase tracking-widest ml-1">Return Date</label>
                <input type="date" name="returnDate" value={formData.returnDate} onChange={handleChange} className="w-full p-4 bg-white/70 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm text-slate-800 font-medium" />
              </div>
            </div>

            <div className="flex items-end gap-5 p-4 bg-white/40 backdrop-blur-md rounded-2xl border border-white/50 shadow-inner">
              <div className="flex gap-3 shrink-0">
                <div className="w-24 space-y-2">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider ml-1">Adults</label>
                  <input type="number" name="adults" min="0" value={formData.adults} onChange={handleChange} className="w-full p-3 bg-white border border-slate-200 rounded-xl text-center font-bold text-slate-800 focus:ring-2 focus:ring-cyan-500 outline-none shadow-sm" />
                </div>
                <div className="w-24 space-y-2">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider ml-1">Kids</label>
                  <input type="number" name="kids" min="0" value={formData.kids} onChange={handleChange} className="w-full p-3 bg-white border border-slate-200 rounded-xl text-center font-bold text-slate-800 focus:ring-2 focus:ring-cyan-500 outline-none shadow-sm" />
                </div>
              </div>

              <div className="flex-grow space-y-2">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider ml-1">Budget Tier</label>
                <div className="flex bg-white/80 p-1.5 rounded-xl border border-slate-200 shadow-sm">
                  {['Budget', 'Standard', 'Luxury'].map((tier) => (
                    <button 
                      key={tier} 
                      type="button" 
                      onClick={() => setFormData({ ...formData, budgetTier: tier })}
                      className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 ${
                        formData.budgetTier === tier 
                          ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md transform scale-[1.02]' 
                          : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                      }`}
                    >
                      {tier}
                    </button>
                  ))}
                </div>
              </div>

              <div className="w-1/3 space-y-2">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider ml-1">Special Event</label>
                <input type="text" name="specialEvent" value={formData.specialEvent} onChange={handleChange} placeholder="e.g. Honeymoon 🥂" className="w-full p-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-cyan-500 outline-none transition-all shadow-sm text-slate-800" />
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <label className="text-xs font-bold text-blue-800 uppercase tracking-widest ml-1">Trip Vibe & Interests</label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {interestsOptions.map((opt) => (
                  <label key={opt} className={`flex items-center justify-start gap-2.5 px-4 py-3.5 bg-white/80 backdrop-blur-sm border rounded-xl cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group w-full ${formData.interests.includes(opt) ? 'border-blue-500 ring-1 ring-blue-500' : 'border-slate-200 hover:border-blue-400'}`}>
                    <input 
                      type="checkbox" 
                      checked={formData.interests.includes(opt)}
                      onChange={() => handleInterestToggle(opt)}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 accent-blue-500 shrink-0" 
                    />
                    <span className={`text-sm font-semibold whitespace-nowrap overflow-hidden text-ellipsis ${formData.interests.includes(opt) ? 'text-blue-700' : 'text-slate-700 group-hover:text-blue-700'}`}>
                      {opt}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="pt-6">
              <button 
                type="submit" 
                disabled={isLoading}
                className={`w-full group relative inline-flex items-center justify-center px-8 py-5 text-lg font-bold transition-all duration-300 overflow-hidden rounded-2xl shadow-[0_10px_20px_rgba(14,165,233,0.3)] transform ring-1 ring-sky-200 ${isLoading ? 'opacity-70 cursor-not-allowed scale-[0.98]' : 'hover:shadow-[0_15px_30px_rgba(14,165,233,0.5)] hover:-translate-y-1'}`}
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-b from-sky-400 via-sky-200 to-slate-50 opacity-90 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span className="relative flex items-center gap-2 text-xl font-extrabold text-blue-900 tracking-tight drop-shadow-sm">
                  {isLoading ? '🤖 AI is planning your trip...' : 'Generate My Perfect Itinerary ☁️✈️'}
                </span>
              </button>
            </div>

          </form>
        </div>
      )}

      {/* PAGE 2: Show the Results Component ONLY when aiResult exists */}
      {aiResult && typeof aiResult === 'object' && !aiResult.includes?.("Oops!") && (
        <ItineraryResults 
          data={aiResult} 
          onStartOver={() => setAiResult(null)} 
        />
      )}

      {/* Error Message rendering if something goes wrong */}
      {typeof aiResult === 'string' && aiResult.includes("Oops!") && (
         <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative z-10" role="alert">
           <strong className="font-bold">Error: </strong>
           <span className="block sm:inline">{aiResult}</span>
           <button onClick={() => setAiResult(null)} className="ml-4 underline font-semibold">Try Again</button>
         </div>
      )}

      {/* ⏳ FULL SCREEN LOADING OVERLAY */}
      {isLoading && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-900/60 backdrop-blur-md transition-opacity duration-300">
          <div className="bg-white p-10 rounded-3xl shadow-2xl flex flex-col items-center text-center max-w-md animate-fade-in-up border border-blue-100">
            
            {/* ✈️ Animated Airplane Flying in a Circle */}
            <div className="relative w-28 h-28 mb-8 flex items-center justify-center">
              {/* The flight path (dashed ring) */}
              <div className="absolute inset-0 rounded-full border-4 border-dashed border-sky-100"></div>
              
              {/* The spinning container */}
              <div className="absolute inset-0 animate-spin" style={{ animationDuration: '3s' }}>
                {/* The airplane offset to the top edge, angled to fly forward */}
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 text-4xl rotate-45 drop-shadow-lg">
                  ✈️
                </div>
              </div>
              
              {/* A cute pulsing cloud in the center */}
              <div className="text-4xl animate-pulse">☁️</div>
            </div>
            
            <h2 className="text-2xl font-extrabold text-slate-800 mb-3">
              Crafting your dream trip...
            </h2>
            
            <p className="text-slate-600 font-medium leading-relaxed">
              Our AI is currently searching hundreds of real flights, scanning top-rated hotels, and curating the best activities.
            </p>
            
            <div className="mt-6 bg-blue-50 py-2 px-4 rounded-lg border border-blue-100">
              <p className="text-sm font-bold text-blue-700 animate-pulse">
                Please wait 1-2 minutes.
              </p>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default App;