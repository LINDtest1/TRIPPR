import { 
  Navigation, Clock, MapPin, 
  ChevronRight, Camera, Coffee,
  Palmtree, Waves, Sun, Info
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../constants';

export default function RoutesPage() {
  return (
    <div className="pt-32 pb-40 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <header className="mb-20 text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-trip-tropical/10 text-trip-tropical px-6 py-2 rounded-full font-bold tracking-widest uppercase text-xs">
             The Road Less Traveled
          </div>
          <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic leading-none max-w-4xl mx-auto">
            Adventure <span className="text-trip-ocean">Grid</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium">
            Explore Puerto Rico like a local. Our curated routes guide you through secret beaches, historic landmarks, and the best local food.
          </p>
        </header>

        {/* Route Grid */}
        <div className="grid md:grid-cols-2 gap-12 mb-32">
          {ROUTES.map((route) => (
            <div key={route.id} className="group flex flex-col lg:flex-row gap-8 bg-slate-50 p-8 rounded-[3.5rem] hover:shadow-2xl transition-all border border-slate-100">
               <div className="lg:w-1/2 aspect-[4/5] rounded-[2.5rem] overflow-hidden relative">
                  <img 
                    src={route.image} 
                    alt={route.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest text-trip-dark">
                    {route.location}
                  </div>
               </div>

               <div className="lg:w-1/2 flex flex-col justify-between py-4">
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="flex items-center gap-1.5 text-xs font-black uppercase text-slate-400">
                        <Clock size={16} className="text-trip-ocean" /> {route.duration}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-black uppercase text-slate-400">
                        <Navigation size={16} className="text-trip-sunset" /> {route.difficulty}
                      </div>
                    </div>
                    
                    <h3 className="text-4xl font-black uppercase tracking-tight italic leading-tight">{route.name}</h3>
                    <p className="text-slate-500 font-medium leading-relaxed">{route.description}</p>
                    
                    <div className="space-y-3">
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Key Stops</p>
                      <div className="flex flex-wrap gap-2">
                        {route.stops.map((stop, i) => (
                          <span key={i} className="bg-white border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-bold text-trip-dark">
                            {stop}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-10 flex gap-4">
                    <Link 
                      to="/booking" 
                      className="flex-1 bg-trip-dark text-white text-center py-4 rounded-2xl font-bold uppercase tracking-tighter italic hover:bg-trip-ocean transition-all"
                    >
                      Book Rental
                    </Link>
                  </div>
               </div>
            </div>
          ))}
        </div>

        {/* Interactive Map Placeholder */}
        <section className="bg-trip-dark rounded-[4rem] p-12 md:p-24 text-center space-y-10 relative overflow-hidden">
           <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
           <div className="relative z-10 max-w-2xl mx-auto space-y-8">
              <div className="w-20 h-20 bg-trip-ocean rounded-3xl mx-auto flex items-center justify-center animate-pulse">
                <MapPin size={42} className="text-white" />
              </div>
              <h2 className="text-5xl md:text-7xl font-black text-white uppercase italic tracking-tighter leading-none">Interactive Maps</h2>
              <p className="text-white/60 text-xl font-medium">
                Our rentals come with a digital route guide accessible via QR code. Features live GPS pins for every secret stop, best time to visit, and local insights.
              </p>
              <div className="aspect-video w-full bg-white/5 rounded-[2.5rem] border border-white/10 flex items-center justify-center group cursor-pointer hover:bg-white/10 transition-colors">
                 <div className="flex flex-col items-center gap-4 text-white/40 group-hover:text-trip-sunset transition-colors">
                    <Sun size={64} strokeWidth={1} />
                    <span className="font-bold tracking-widest uppercase text-sm italic">Unlock on Pickup</span>
                 </div>
              </div>
           </div>
        </section>

        {/* Route Tips */}
        <div className="mt-32 grid md:grid-cols-3 gap-12">
           <div className="space-y-6">
              <div className="w-12 h-12 bg-trip-ocean/10 text-trip-ocean rounded-xl flex items-center justify-center">
                 <Sun size={24} />
              </div>
              <h4 className="text-2xl font-black uppercase italic tracking-tight">Best Time to Ride</h4>
              <p className="text-slate-500 font-medium leading-relaxed">
                Puerto Rico is sunny year-round. We recommend starting early (8-9am) to beat the tropical heat or late afternoon for those iconic sunsets.
              </p>
           </div>
           <div className="space-y-6">
              <div className="w-12 h-12 bg-trip-sunset/10 text-trip-sunset rounded-xl flex items-center justify-center">
                 <Camera size={24} />
              </div>
              <h4 className="text-2xl font-black uppercase italic tracking-tight">Capture the TRIP</h4>
              <p className="text-slate-500 font-medium leading-relaxed">
                Our routes are specifically designed to take you past the most photogenic spots. Ask about our GoPro rentals to capture your ride!
              </p>
           </div>
           <div className="space-y-6">
              <div className="w-12 h-12 bg-trip-tropical/10 text-trip-tropical rounded-xl flex items-center justify-center">
                 <Coffee size={24} />
              </div>
              <h4 className="text-2xl font-black uppercase italic tracking-tight">Route Snacks</h4>
              <p className="text-slate-500 font-medium leading-relaxed">
                Every route includes tagged stops for "Chinchorros" — local food stands where you can grab authentic PR snacks and refreshments.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}
