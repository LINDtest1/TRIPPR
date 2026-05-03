import { motion } from 'motion/react';
import { 
  Wind, Navigation, Heart, ShieldCheck, 
  MapPin, Clock, Star, ArrowRight,
  ChevronRight, Play, Plus, Smartphone
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';
import { SCOOTERS, ROUTES, LOCATIONS } from '../constants';

const FeatureCard = ({ icon: Icon, title, description }: any) => (
  <div className="p-8 rounded-[2rem] bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
    <div className="w-14 h-14 rounded-2xl bg-trip-ocean/10 text-trip-ocean flex items-center justify-center mb-6 group-hover:bg-trip-ocean group-hover:text-white transition-colors">
      <Icon size={28} />
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-slate-500 leading-relaxed">{description}</p>
  </div>
);

const ScooterCard = ({ scooter }: any) => (
  <div className="group bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all">
    <div className="relative h-64 overflow-hidden">
      <img 
        src={scooter.image} 
        alt={scooter.name}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-tight text-trip-dark">
        {scooter.type}
      </div>
      <div className="absolute bottom-4 right-4 bg-trip-ocean text-white px-4 py-2 rounded-xl scale-0 group-hover:scale-100 transition-transform duration-300">
        <Plus size={20} />
      </div>
    </div>
    <div className="p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-2xl font-bold text-trip-dark">{scooter.name}</h3>
          <p className="text-sm text-slate-500 flex items-center gap-1">
            <Navigation size={14} /> {scooter.capacity}
          </p>
        </div>
        <div className="text-right">
          <span className="text-2xl font-black text-trip-sunset">{scooter.price}</span>
          <p className="text-[10px] uppercase font-bold text-slate-400">/ Day</p>
        </div>
      </div>
      <Link 
        to="/booking" 
        className="block w-full py-4 rounded-2xl bg-slate-900 text-white text-center font-bold hover:bg-trip-ocean transition-colors"
      >
        Book Now
      </Link>
    </div>
  </div>
);

const RouteCard = ({ route }: any) => (
  <Link to="/routes" className="group relative h-[450px] rounded-[2.5rem] overflow-hidden">
    <img 
      src={route.image} 
      alt={route.name}
      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-trip-dark/90 via-trip-dark/20 to-transparent" />
    <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform">
      <div className="flex items-center gap-2 mb-3">
        <span className="bg-trip-sunset text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase">
          {route.difficulty}
        </span>
        <span className="text-white/70 text-xs flex items-center gap-1 font-medium">
          <Clock size={12} /> {route.duration}
        </span>
      </div>
      <h3 className="text-3xl font-black text-white mb-2 leading-tight uppercase italic tracking-tighter">{route.name}</h3>
      <p className="text-white/60 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity line-clamp-2">
        {route.description}
      </p>
      <div className="flex items-center gap-2 text-trip-ocean font-bold text-sm">
        <span>View Route</span>
        <ChevronRight size={16} />
      </div>
    </div>
  </Link>
);

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[95vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1517400508447-f8dd518b86db?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover" 
            alt="Puerto Rico Adventure" 
          />
          <div className="absolute inset-0 bg-trip-dark/30 backdrop-blur-[2px]" />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block bg-white/20 backdrop-blur-md text-white border border-white/30 px-6 py-2 rounded-full text-sm font-bold tracking-widest uppercase mb-6 shadow-xl">
              Exploring Puerto Rico Since 2024
            </span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white leading-[0.85] tracking-tighter uppercase mb-6 drop-shadow-2xl italic">
              Explore PR at <span className="text-trip-sunset underline decoration-white/20 underline-offset-8">Your</span> Own Pace
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-medium mb-12 max-w-2xl mx-auto drop-shadow-lg leading-relaxed">
              Rent a scooter, choose your route, and discover the island through beaches, culture, food, and adventure.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/booking" 
                className="w-full sm:w-auto bg-trip-sunset hover:bg-trip-sunset/90 text-white px-10 py-5 rounded-2xl font-black text-xl shadow-2xl transition-all hover:scale-105"
              >
                BOOK YOUR TRIP
              </Link>
              <Link 
                to="/routes" 
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-5 rounded-2xl font-black text-xl transition-all"
              >
                EXPLORE ROUTES
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 animate-bounce">
          <span className="text-white/60 text-[10px] font-black tracking-widest uppercase">Scroll to Discover</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/60 to-transparent" />
        </div>
      </section>

      {/* What is TRIP */}
      <section className="py-32 px-4 bg-white relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
             <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1594912957199-3f0446b0266e?q=80&w=800&auto=format&fit=crop" 
                  className="w-full h-full object-cover" 
                  alt="Scooter Adventure" 
                />
             </div>
             <div className="absolute -bottom-10 -right-10 bg-trip-tropical text-white p-12 rounded-[2.5rem] shadow-2xl hidden md:block max-w-[300px]">
                <Navigation size={42} className="mb-4" />
                <h4 className="text-2xl font-black leading-tight italic uppercase tracking-tighter">Your Island Adventure Starts Here</h4>
             </div>
          </div>
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-trip-ocean font-black tracking-widest uppercase text-sm">Adventure on Wheels</span>
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9] italic">More than a rental. A better TRIP.</h2>
            </div>
            <p className="text-xl text-slate-500 leading-relaxed font-medium">
              TRIP is more than a scooter rental company. It is an adventure-on-wheels experience designed for travelers and locals who want to discover Puerto Rico with freedom, flexibility, and style.
            </p>
            <div className="grid grid-cols-2 gap-8 py-8">
              <div>
                <span className="text-4xl font-black text-trip-dark italic">5k+</span>
                <p className="text-xs uppercase font-bold text-slate-400 mt-2">Trips Completed</p>
              </div>
              <div>
                <span className="text-4xl font-black text-trip-dark italic">4.9</span>
                <div className="flex gap-1 text-trip-sunset mt-1">
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" />
                </div>
                <p className="text-xs uppercase font-bold text-slate-400 mt-2">Local Rating</p>
              </div>
            </div>
            <Link to="/safety" className="inline-flex items-center gap-3 text-lg font-black uppercase tracking-tighter italic text-trip-dark border-b-4 border-trip-sunset pb-1 hover:text-trip-sunset transition-colors">
              Safety First Approach <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-32 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20">
            <div className="space-y-6">
              <span className="text-trip-sunset font-black tracking-widest uppercase text-sm underline decoration-trip-sunset/20 underline-offset-4">Where to begin</span>
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9] italic">Starting Points</h2>
            </div>
            <Link to="/locations" className="bg-white px-8 py-4 rounded-xl border border-slate-200 font-bold hover:bg-slate-900 hover:text-white transition-all shadow-sm">
              All Locations
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {LOCATIONS.map((loc) => (
              <div key={loc.id} className="group bg-white p-12 rounded-[3.5rem] shadow-sm hover:shadow-2xl transition-all border border-slate-100 relative overflow-hidden">
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-trip-ocean text-white flex items-center justify-center mb-10 group-hover:rotate-12 transition-transform">
                    <MapPin size={32} />
                  </div>
                  <h3 className="text-4xl font-black mb-6 uppercase tracking-tight italic">{loc.name}</h3>
                  <p className="text-xl text-slate-500 mb-10 leading-relaxed font-medium">
                    {loc.description}
                  </p>
                  <Link 
                    to="/booking" 
                    className="inline-flex items-center gap-3 px-8 py-4 bg-trip-dark text-white rounded-2xl font-bold hover:bg-trip-ocean transition-colors"
                  >
                    Book from {loc.id === 'san-juan' ? 'San Juan' : 'Aguadilla'}
                  </Link>
                </div>
                <div className="absolute top-0 right-0 p-12 opacity-5 scale-150 grayscale group-hover:grayscale-0 group-hover:opacity-10 transition-all">
                   <Wind size={200} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Scooters */}
      <section className="py-32 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-6">
            <span className="text-trip-tropical font-black tracking-widest uppercase text-sm">Choose Your Ride</span>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic">Featured Scooters</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {SCOOTERS.map((scoot) => (
              <ScooterCard key={scoot.id} scooter={scoot} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Routes */}
      <section className="py-32 px-4 bg-trip-dark text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20">
            <div className="space-y-6">
              <span className="text-trip-ocean font-black tracking-widest uppercase text-sm">Hand-picked Journeys</span>
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9] italic">Featured Routes</h2>
            </div>
            <Link to="/routes" className="text-trip-ocean font-black uppercase tracking-widest text-sm flex items-center gap-2 group">
              Browse All Routes <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ROUTES.map((route) => (
              <RouteCard key={route.id} route={route} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-32 px-4 bg-trip-sand">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic mb-20">Start the adventure</h2>
          <div className="grid md:grid-cols-3 gap-16 relative">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-trip-dark/5 hidden md:block -translate-y-12" />
            {[
              { step: '01', title: 'Choose your location', icon: MapPin },
              { step: '02', title: 'Select scooter & time', icon: ChevronRight },
              { step: '03', title: 'Start your adventure', icon: Wind },
            ].map((s, idx) => (
              <div key={idx} className="relative space-y-8 group">
                <div className="w-24 h-24 rounded-full bg-white text-trip-dark flex items-center justify-center mx-auto shadow-2xl relative z-10 group-hover:bg-trip-sunset group-hover:text-white transition-all">
                  <s.icon size={42} />
                </div>
                <div className="space-y-4">
                  <span className="text-trip-sunset font-black text-3xl italic">{s.step}</span>
                  <p className="text-2xl font-black uppercase tracking-tighter max-w-[200px] mx-auto">{s.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose TRIP */}
      <section className="py-32 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard 
              icon={Heart} 
              title="Freedom to Explore" 
              description="No fixed tour buses. Stop wherever you want, for as long as you want." 
            />
            <FeatureCard 
              icon={Navigation} 
              title="Curated Routes" 
              description="Access private maps with the best hidden gems only locals know." 
            />
            <FeatureCard 
              icon={ShieldCheck} 
              title="Safety First" 
              description="Premium helmets, basic training, and full support included." 
            />
            <FeatureCard 
              icon={Smartphone} 
              title="Local Support" 
              description="We're just a WhatsApp message away if you need anything." 
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-4 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto">
           <div className="text-center mb-20">
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic">Vibe Check</h2>
              <p className="text-slate-400 font-bold uppercase tracking-widest mt-4">Hear from the riders</p>
           </div>
           <div className="grid md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white p-10 rounded-[2.5rem] shadow-sm space-y-6">
                  <div className="flex gap-1 text-trip-sunset">
                    {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-lg italic font-medium text-slate-700 leading-relaxed">
                    "The best way to see the island. We took the Sunset TRIP in Aguadilla and it was the highlight of our vacation. The scooters are super easy to use!"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/150?u=${i}`} alt="Avatar" />
                    </div>
                    <div>
                      <h4 className="font-bold">Sarah J.</h4>
                      <p className="text-xs text-slate-400 font-bold uppercase">Miami, FL</p>
                    </div>
                  </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-40 px-4 bg-trip-sunset relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 flex items-center justify-center">
           <Wind size={800} className="text-white" />
        </div>
        <div className="max-w-3xl mx-auto text-center relative z-10 space-y-10">
          <h2 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter leading-none italic">
            Ready for your TRIP?
          </h2>
          <p className="text-2xl text-white/90 font-medium">
            Choose your location, book your scooter, and start exploring Puerto Rico today.
          </p>
          <Link 
            to="/booking" 
            className="inline-block bg-trip-dark text-white hover:bg-trip-ocean px-14 py-6 rounded-2xl font-black text-2xl transition-all hover:scale-105 shadow-2xl"
          >
            BOOK NOW
          </Link>
        </div>
      </section>
    </div>
  );
}
