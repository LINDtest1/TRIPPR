import { 
  MapPin, Clock, Info, Phone, 
  Navigation, Calendar, ChevronRight,
  ExternalLink
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { LOCATIONS } from '../constants';

export default function LocationsPage() {
  return (
    <div className="pt-32 pb-40 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <header className="mb-20 space-y-6">
          <div className="flex items-center gap-2 text-trip-sunset font-bold tracking-widest uppercase text-sm">
            <MapPin size={16} /> Base Camps
          </div>
          <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic leading-none max-w-4xl">
            Where We <span className="text-trip-sunset">Land</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl font-medium">
            Start your journey from one of our strategic hubs. Whether you want city vibes or coastal sunsets, we've got a spot for you.
          </p>
        </header>

        <div className="space-y-16">
          {LOCATIONS.map((loc, idx) => (
            <div key={loc.id} className="group flex flex-col lg:flex-row bg-white rounded-[4rem] overflow-hidden shadow-sm border border-slate-100 hover:shadow-2xl transition-all">
              <div className={idx % 2 === 0 ? "lg:w-1/2" : "lg:w-1/2 lg:order-last"}>
                <div className="h-full relative overflow-hidden min-h-[400px]">
                  <img 
                    src={loc.id === 'san-juan' 
                      ? "https://images.unsplash.com/photo-1542358917-46382c227d3c?q=80&w=800&auto=format&fit=crop" 
                      : "https://images.unsplash.com/photo-1619441113174-88461502422c?q=80&w=800&auto=format&fit=crop"} 
                    alt={loc.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-trip-dark/20" />
                </div>
              </div>

              <div className="lg:w-1/2 p-12 md:p-20 flex flex-col justify-center">
                 <div className="space-y-8">
                    <div className="inline-flex px-4 py-2 bg-trip-ocean/10 text-trip-ocean rounded-xl font-bold uppercase tracking-widest text-xs">
                      {loc.name.split(' ')[0]} Hub
                    </div>
                    
                    <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tight italic leading-tight">
                      {loc.name}
                    </h3>
                    
                    <p className="text-xl text-slate-500 font-medium leading-relaxed">
                      {loc.description}
                    </p>

                    <div className="grid md:grid-cols-2 gap-8 pt-4">
                       <div className="space-y-3">
                          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Address</p>
                          <p className="font-bold text-trip-dark text-lg leading-tight">{loc.address}</p>
                       </div>
                       <div className="space-y-3">
                          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Business Hours</p>
                          <p className="font-bold text-trip-dark text-lg leading-tight">{loc.hours}</p>
                       </div>
                    </div>

                    <div className="p-8 bg-slate-50 rounded-3xl space-y-4 border border-slate-100">
                       <h4 className="flex items-center gap-2 font-black uppercase tracking-widest text-xs italic text-trip-dark">
                          <Info size={16} className="text-trip-ocean" /> Pickup Instructions
                       </h4>
                       <p className="text-slate-500 text-sm leading-relaxed font-medium">
                          {loc.instructions}
                       </p>
                    </div>

                    <div className="pt-8 flex flex-col sm:flex-row gap-4">
                       <Link 
                         to="/booking" 
                         className="flex-1 bg-trip-dark text-white text-center py-5 rounded-2xl font-black text-lg uppercase tracking-tighter italic hover:bg-trip-ocean transition-all"
                       >
                         Book from this base
                       </Link>
                       <a 
                         href="#" 
                         className="flex items-center justify-center gap-2 bg-white border border-slate-200 text-trip-dark px-8 py-5 rounded-2xl font-bold hover:bg-slate-50 transition-all"
                       >
                         Google Maps <ExternalLink size={18} />
                       </a>
                    </div>
                 </div>
              </div>
            </div>
          ))}
        </div>

        <section className="mt-40 bg-trip-sand rounded-[4rem] p-12 md:p-24 overflow-hidden relative">
           <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
              <div className="space-y-10">
                 <h2 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter leading-none">Can't decide where to go?</h2>
                 <p className="text-slate-500 text-2xl font-medium leading-relaxed">
                   Both locations offer unique vibes. San Juan is for the city lovers and surfers alike, while Aguadilla is the ultimate sunset and coastal retreat.
                 </p>
                 <div className="flex gap-4">
                    <div className="bg-white p-6 rounded-3xl shadow-sm space-y-3 border border-slate-200 flex-1">
                       <Navigation className="text-trip-ocean" />
                       <h4 className="font-bold uppercase tracking-tight italic">City Flow</h4>
                       <p className="text-xs text-slate-400 font-medium">Best for culture, food stops, and historic architecture.</p>
                    </div>
                    <div className="bg-white p-6 rounded-3xl shadow-sm space-y-3 border border-slate-200 flex-1">
                       <Calendar className="text-trip-sunset" />
                       <h4 className="font-bold uppercase tracking-tight italic">Coastal Chill</h4>
                       <p className="text-xs text-slate-400 font-medium">Best for surf breaks, beach hopping, and slow sunsets.</p>
                    </div>
                 </div>
              </div>
              <div className="bg-white p-4 rounded-[3.5rem] shadow-2xl rotate-2">
                 <div className="aspect-video bg-slate-100 rounded-[2.5rem] flex items-center justify-center border-4 border-white">
                    <span className="text-slate-300 font-black tracking-widest uppercase italic">Interactive Map View</span>
                 </div>
              </div>
           </div>
        </section>
      </div>
    </div>
  );
}
