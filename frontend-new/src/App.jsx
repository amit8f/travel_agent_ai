import React, { useState } from 'react';

const App = () => {
  const [formData, setFormData] = useState({
    origin: '',
    destination: '',
    departureDate: '',
    returnDate: '',
    adults: 0,
    kids: 0,
    budgetTier: 'Standard',
    specialEvent: '',
    interests: []
  });

  const interestsOptions = [
    "🍽️ Michelin", "🎨 Modern Art", "🛍️ Shopping", "🏛️ History", 
    "🌲 Nature", "🍹 Nightlife", "⚽ Sports", "🏖️ Beach"
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans text-slate-800">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
        
        {/* Header */}
        <div className="bg-blue-600 p-8 text-white">
          <h1 className="text-3xl font-bold flex items-center gap-3">
            ✈️ Your Personal AI Travel Agent
          </h1>
          <p className="mt-2 text-blue-100 italic">Tell us where you want to go, and our AI agents will plan the perfect trip.</p>
        </div>

        <form className="p-8 space-y-8">
          {/* Row 1: Destination */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-600 uppercase tracking-wider">Departure City</label>
              <input type="text" placeholder="e.g. Tel Aviv" className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-600 uppercase tracking-wider">Destination</label>
              <input type="text" placeholder="e.g. New York" className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
            </div>
          </div>

          {/* Row 2: Dates */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-600 uppercase tracking-wider">Departure Date</label>
              <input type="date" className="w-full p-3 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-600 uppercase tracking-wider">Return Date</label>
              <input type="date" className="w-full p-3 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>

          {/* Row 3: The Row You Wanted! */}
          <div className="flex items-end gap-4">
            {/* Passengers (Small) */}
            <div className="flex gap-2 shrink-0">
              <div className="w-20 space-y-2">
                <label className="text-xs font-bold text-slate-500">Adults</label>
                <input type="number" min="0" className="w-full p-3 border border-slate-200 rounded-lg" defaultValue="0" />
              </div>
              <div className="w-20 space-y-2">
                <label className="text-xs font-bold text-slate-500">Kids</label>
                <input type="number" min="0" className="w-full p-3 border border-slate-200 rounded-lg" defaultValue="0" />
              </div>
            </div>

            {/* Budget Tier (The Yellow Marker - Expanded) */}
            <div className="flex-grow space-y-2">
              <label className="text-xs font-bold text-slate-500">Budget Tier</label>
              <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                {['Budget', 'Standard', 'Luxury'].map((tier) => (
                  <button key={tier} type="button" 
                    className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${tier === 'Standard' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}>
                    {tier}
                  </button>
                ))}
              </div>
            </div>

            {/* Special Event (The Black Marker - Stuck to Budget) */}
            <div className="w-1/3 space-y-2">
              <label className="text-xs font-bold text-slate-500">Special Event (Optional)</label>
              <input type="text" placeholder="e.g. Honeymoon" className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>

          {/* Row 4: Interests */}
          <div className="space-y-4">
            <label className="text-sm font-semibold text-slate-600 uppercase tracking-wider">Interests</label>
            <div className="flex flex-wrap gap-3">
              {interestsOptions.map((opt) => (
                <label key={opt} className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-200 rounded-full cursor-pointer hover:bg-blue-50 hover:border-blue-200 transition-all">
                  <input type="checkbox" className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium">{opt}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button type="button" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 transition-all transform hover:-translate-y-1 active:scale-[0.98]">
            ✨ Plan My Dream Trip
          </button>
        </form>
      </div>
    </div>
  );
};

export default App;