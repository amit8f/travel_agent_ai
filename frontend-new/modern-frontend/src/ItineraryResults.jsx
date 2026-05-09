import React from 'react';

export default function ItineraryResults({ data, onStartOver }) {
  // Safely extract the arrays from the backend data
  const flights = data.flights || [];
  const hotels = data.hotels || [];
  const activities = data.activities || [];

  return (
    <div className="w-full max-w-6xl mx-auto pb-12 animate-fade-in-up">
      
      {/* Header & Back Button */}
      <div className="flex justify-between items-end mb-8 bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-sm border border-white">
        <div>
          <h1 className="text-4xl font-extrabold text-blue-900 tracking-tight">Your Custom Itinerary</h1>
          <p className="text-slate-500 font-medium mt-1">Here are our top AI-curated picks for your trip.</p>
        </div>
        <button 
          onClick={onStartOver}
          className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 px-6 rounded-xl transition-all shadow-sm"
        >
          ← Plan Another Trip
        </button>
      </div>

      <div className="space-y-12">
        
        {/* 🛫 FLIGHTS SECTION */}
        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <span className="text-3xl">🛫</span> Top Flight Options
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {flights.map((flight, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border border-slate-100 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-bold text-sky-500 uppercase tracking-widest mb-1">Airline(s)</p>
                  <h3 className="text-lg font-bold text-slate-800 mb-4 leading-tight">{flight.airline}</h3>
                  
                  {/* NEW: Display exact times if the AI found them */}
                  <div className="bg-slate-50 p-3 rounded-lg mb-4 border border-slate-100">
                    <p className="text-sm text-slate-700"><strong>Outbound:</strong> {data.departureDate}</p>
                    {flight.departure_time && <p className="text-xs text-slate-500 ml-2">Time: {flight.departure_time}</p>}
                    
                    <p className="text-sm text-slate-700 mt-2"><strong>Return:</strong> {data.returnDate}</p>
                    {flight.arrival_time && <p className="text-xs text-slate-500 ml-2">Time: {flight.arrival_time}</p>}
                  </div>

                </div>
                <div className="mt-2 pt-4 border-t border-slate-100 flex justify-between items-center">
                  <span className="text-sm font-medium text-slate-500">Round Trip</span>
                  <span className="text-2xl font-extrabold text-blue-600">${flight.price}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 🏨 HOTELS SECTION */}
        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <span className="text-3xl">🏨</span> Recommended Stays
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {hotels.map((hotel, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-slate-100">
                <div className="bg-gradient-to-r from-blue-500 to-cyan-500 h-3"></div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-800 leading-tight mb-2">{hotel.name}</h3>
                  <p className="text-sm text-slate-500 mb-4 flex items-center gap-1">📍 {hotel.location}</p>
                  <div className="flex justify-between items-end mt-6">
                    <div>
                      <p className="text-xs text-slate-400 font-bold uppercase">Price / Night</p>
                      <span className="text-2xl font-extrabold text-blue-600">${hotel.price_per_night}</span>
                    </div>
                    {/* UPDATED: Will now show stars. If AI still fails, it defaults to a general icon */}
                    <div className="bg-amber-100 text-amber-700 font-bold px-3 py-1 rounded-lg text-sm shadow-sm">
                      ⭐ {hotel.rating > 0 ? hotel.rating : "Top Rated"}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 🗺️ ACTIVITIES SECTION */}
        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <span className="text-3xl">🗺️</span> Must-Do Activities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activities.map((activity, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border border-slate-100">
                <h3 className="text-lg font-bold text-slate-800 mb-2">{activity.name}</h3>
                <p className="text-slate-600 text-sm mb-6 leading-relaxed">{activity.description}</p>
                <div className="inline-block bg-sky-50 text-sky-700 font-bold px-4 py-2 rounded-xl text-sm border border-sky-100">
                  Cost: {activity.estimated_cost}
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}