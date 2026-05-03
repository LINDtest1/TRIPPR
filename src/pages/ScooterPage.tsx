import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Navigation, Wind, ShieldCheck, 
  Clock, MapPin, Filter, Search,
  ChevronDown, CheckCircle2, Info
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';
import { SCOOTERS } from '../constants';

export default function ScooterPage() {
  const [filter, setFilter] = useState({
    location: 'All',
    rider: 'All',
    duration: 'All'
  });

  const filteredScooters = SCOOTERS.filter(s => {
    const locMatch = filter.location === 'All' || s.location.includes(filter.location.toLowerCase().replace(' ', '-'));
    const riderMatch = filter.rider === 'All' || s.capacity.toLowerCase().includes(filter.rider.toLowerCase());
    return locMatch && riderMatch;
  });

  return (
    <div className="pt-32 pb-40 px-4 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 space-y-6">
          <div className="flex items-center gap-2 text-trip-ocean font-bold tracking-widest uppercase text-sm">
            <Wind size={16} /> The Catalog
          </div>
          <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic leading-none">Find Your Ride</h1>
          <p className="text-xl text-slate-500 max-w-2xl font-medium">
            Choose from our fleet of modern, meticulously maintained scooters. Helmets and safety training included with every rental.
          </p>
        </header>

        {/* Filters */}
        <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-wrap items-center gap-6 mb-16">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-2">Location</label>
            <div className="relative">
              <select 
                value={filter.location}
                onChange={(e) => setFilter({...filter, location: e.target.value})}
                className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 font-bold text-trip-dark appearance-none focus:ring-2 focus:ring-trip-ocean outline-none"
              >
                <option>All Locations</option>
                <option>San Juan</option>
                <option>Aguadilla</option>
              </select>
              <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" />
            </div>
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-2">Riders</label>
            <div className="relative">
              <select 
                value={filter.rider}
                onChange={(e) => setFilter({...filter, rider: e.target.value})}
                className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 font-bold text-trip-dark appearance-none focus:ring-2 focus:ring-trip-ocean outline-none"
              >
                <option>All Riders</option>
                <option>1 Rider</option>
                <option>2 Riders</option>
              </select>
              <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" />
            </div>
          </div>
          <button className="bg-trip-dark text-white px-8 py-3 rounded-xl font-bold h-[52px] mt-6 hover:bg-trip-ocean transition-colors flex items-center gap-2">
            <Filter size={18} /> Apply Filters
          </button>
        </div>

        {/* Scooter Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-32">
          {filteredScooters.map((scooter) => (
            <motion.div 
              layout
              key={scooter.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 group shadow-sm hover:shadow-2xl transition-all"
            >
              <div className="h-72 overflow-hidden relative">
                <img 
                  src={scooter.image} 
                  alt={scooter.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-trip-sunset text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                  {scooter.type}
                </div>
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-3xl font-black uppercase italic tracking-tighter mb-2">{scooter.name}</h3>
                    <div className="flex gap-4">
                      <span className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase">
                        <Navigation size={14} className="text-trip-ocean" /> {scooter.capacity}
                      </span>
                      <span className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase">
                        <MapPin size={14} className="text-trip-sunset" /> {scooter.location.length} Loc
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-black text-trip-dark italic leading-none">{scooter.price}</div>
                    <div className="text-[10px] font-black uppercase text-slate-400 mt-1 tracking-widest">Starting</div>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  {scooter.features.map((f, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm font-medium text-slate-600">
                      <CheckCircle2 size={16} className="text-trip-tropical" /> {f}
                    </div>
                  ))}
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                    <CheckCircle2 size={16} className="text-trip-tropical" /> Professional Helmet Included
                  </div>
                </div>

                <Link 
                  to="/booking" 
                  className="block w-full py-5 rounded-2xl bg-trip-dark text-white text-center font-black text-lg uppercase tracking-tighter italic hover:bg-trip-ocean transition-all group-hover:scale-[1.02] active:scale-95"
                >
                  Confirm Rental
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Info Sections */}
        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-trip-ocean p-12 rounded-[3.5rem] text-white">
            <h3 className="text-4xl font-black uppercase italic tracking-tighter mb-8">What's Included</h3>
            <ul className="space-y-6">
              {[
                { title: 'Premium Helmet', desc: 'DOT-approved for safety and comfort.' },
                { title: 'Training & Safety', desc: 'Basic orientation before you hit the road.' },
                { title: 'Private Maps', desc: 'Access to curated digital routes and secret spots.' },
                { title: 'Fuel Included', desc: 'Full tank of gas at pickup.' },
                { title: 'Local Support', desc: 'Immediate assistance via WhatsApp.' },
              ].map((item, idx) => (
                <li key={idx} className="flex gap-4">
                  <div className="bg-white/20 p-1.5 rounded-lg self-start">
                    <CheckCircle2 size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-tight text-lg leading-none mb-1">{item.title}</h4>
                    <p className="text-white/70 text-sm">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-trip-sand p-12 rounded-[3.5rem] border border-trip-dark/5">
            <h3 className="text-4xl font-black uppercase italic tracking-tighter mb-8">Before You Ride</h3>
            <div className="space-y-8">
              {[
                { icon: ShieldCheck, title: 'Valid License', text: 'A valid driver’s license is required. Motorcycle license not needed for standard scooters.' },
                { icon: Clock, title: 'Min. Age 21+', text: 'Riders must be at least 21 years old with a valid ID.' },
                { icon: Info, title: 'Security Deposit', text: 'A refundable safety deposit is required at pickup via credit card.' },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6">
                  <div className="p-4 bg-white rounded-2xl text-trip-dark shadow-sm shrink-0">
                    <item.icon size={28} />
                  </div>
                  <div>
                     <h4 className="font-black uppercase tracking-tight text-xl mb-2 italic leading-none">{item.title}</h4>
                     <p className="text-slate-500 font-medium leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
              <div className="p-6 bg-white/50 rounded-2xl border border-trip-dark/5 text-sm font-medium text-slate-500 italic">
                * Please note that local traffic laws must be strictly followed. TRIP practices a zero-tolerance policy for reckless driving or alcohol consumption while operating scooters.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
