import { 
  ShieldCheck, HelpCircle, Phone, 
  MapPin, CheckCircle2, AlertTriangle,
  Wind, Navigation, LifeBuoy, Umbrella,
  Smartphone, UserCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';

const SafetySection = ({ title, icon: Icon, children }: any) => (
  <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-6">
    <div className="w-16 h-16 bg-trip-ocean rounded-2xl flex items-center justify-center text-white">
      <Icon size={32} />
    </div>
    <h3 className="text-3xl font-black uppercase italic tracking-tighter leading-none">{title}</h3>
    <div className="space-y-4">
      {children}
    </div>
  </div>
);

export default function SafetyPage() {
  return (
    <div className="pt-32 pb-40 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <header className="mb-20 text-center space-y-6">
           <div className="inline-flex items-center gap-2 bg-trip-sunset/10 text-trip-sunset px-6 py-2 rounded-full font-bold tracking-widest uppercase text-xs">
              Adventure responsibly
           </div>
           <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic leading-none max-w-4xl mx-auto">
             Ride with <span className="text-trip-sunset">Confidence</span>
           </h1>
           <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium">
             Your safety is our top priority. We've built a comprehensive safety framework to ensure your island adventure is secure from pickup to return.
           </p>
        </header>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          <SafetySection title="Who Can Rent" icon={UserCheck}>
             <ul className="space-y-4">
                {[
                  { label: 'Minimum Age', value: '21 years old with valid ID.' },
                  { label: 'Driver\'s License', value: 'A valid standard license is required.' },
                  { label: 'Experience', value: 'Prior scooter/motorcycle experience recommended.' },
                  { label: 'Requirements', value: 'Physical ability to balance a 200lb vehicle.' },
                  { label: 'Maximum Load', value: 'Varies by scooter (approx. 330 lbs).' }
                ].map((item, idx) => (
                  <li key={idx} className="flex justify-between items-start border-b border-slate-50 pb-4">
                    <span className="font-bold text-slate-400 uppercase tracking-widest text-[10px] pt-1">{item.label}</span>
                    <span className="font-black italic text-right max-w-[200px]">{item.value}</span>
                  </li>
                ))}
             </ul>
          </SafetySection>

          <SafetySection title="Road Safety Rules" icon={Navigation}>
             <div className="space-y-4 font-medium text-slate-500 leading-relaxed">
                <div className="flex gap-3">
                   <div className="shrink-0 text-trip-tropical mt-1"><CheckCircle2 size={18} /></div>
                   <p><strong className="text-trip-dark">Always Wear a Helmet:</strong> It is mandatory and provided. It’s also the law in Puerto Rico.</p>
                </div>
                <div className="flex gap-3">
                   <div className="shrink-0 text-trip-tropical mt-1"><CheckCircle2 size={18} /></div>
                   <p><strong className="text-trip-dark">Stay on Paved Roads:</strong> Our scooters are for public paved roads only. No off-road trails.</p>
                </div>
                <div className="flex gap-3">
                   <div className="shrink-0 text-trip-tropical mt-1"><CheckCircle2 size={18} /></div>
                   <p><strong className="text-trip-dark">Follow Speed Limits:</strong> Most city zones are 25-35 mph. Avoid highways unless specified.</p>
                </div>
                <div className="flex gap-3">
                   <div className="shrink-0 text-trip-tropical mt-1"><CheckCircle2 size={18} /></div>
                   <p><strong className="text-trip-dark">No Alcohol:</strong> Zero tolerance for operating a vehicle under any influence.</p>
                </div>
             </div>
          </SafetySection>

          <SafetySection title="Emergency Support" icon={LifeBuoy}>
             <div className="p-8 bg-trip-dark rounded-[2rem] text-white space-y-6">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-trip-ocean rounded-xl flex items-center justify-center animate-pulse">
                      <Phone size={24} />
                   </div>
                   <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-white/50">24/7 Hotline</p>
                      <h4 className="text-2xl font-black italic">+1 (787) 555-TRIP</h4>
                   </div>
                </div>
                <p className="text-white/60 text-sm font-medium leading-relaxed">
                   Active rentals have access to immediate roadside assistance. Whether it's a flat tire or you just got lost, our team is ready to help.
                </p>
                <div className="pt-4 flex gap-4">
                   <button className="flex-1 bg-trip-ocean py-3 rounded-xl font-bold flex items-center justify-center gap-2">
                     <Smartphone size={18} /> WhatsApp
                   </button>
                   <button className="flex-1 bg-white/10 py-3 rounded-xl font-bold">Contact Support</button>
                </div>
             </div>
          </SafetySection>

          <SafetySection title="Weather Policy" icon={Umbrella}>
             <div className="space-y-6">
                <p className="text-slate-500 font-medium leading-relaxed">
                   Puerto Rico weather can change quickly. We monitor weather patterns constantly and will notify you if conditions aren't safe for riding.
                </p>
                <div className="bg-trip-sand p-6 rounded-2xl border border-trip-dark/5 space-y-4">
                   <h5 className="flex items-center gap-2 font-black uppercase tracking-widest text-xs italic text-trip-dark">
                      <AlertTriangle size={16} className="text-trip-sunset" /> Cancellation Rule
                   </h5>
                   <p className="text-sm font-medium text-slate-600">
                      If we cancel your rental due to extreme weather (hurricanes, severe storms), you receive a 100% refund or free reschedule.
                   </p>
                </div>
             </div>
          </SafetySection>
        </div>

        <section className="mt-32 text-center max-w-3xl mx-auto space-y-12 bg-white p-16 rounded-[4rem] border border-slate-100 shadow-xl">
           <div className="w-24 h-24 bg-trip-tropical/10 text-trip-tropical rounded-3xl mx-auto flex items-center justify-center">
              <ShieldCheck size={52} />
           </div>
           <h2 className="text-5xl font-black uppercase italic tracking-tighter leading-tight">Damage Protection</h2>
           <p className="text-xl text-slate-500 font-medium leading-relaxed">
             Accidents happen. We offer an optional "Peace of Mind" protection plan for just $15/day that covers minor damage and scratches so you can enjoy your ride without worry.
           </p>
           <Link 
             to="/booking" 
             className="inline-block bg-trip-dark text-white px-10 py-5 rounded-2xl font-black text-xl italic tracking-tighter uppercase uppercase hover:bg-trip-ocean transition-all"
           >
             Book with Protection
           </Link>
        </section>
      </div>
    </div>
  );
}
