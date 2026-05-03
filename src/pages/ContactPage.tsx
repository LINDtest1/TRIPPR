import { 
  Phone, Mail, Instagram, Facebook, 
  MapPin, Wind, Smartphone, MessageSquare,
  ChevronRight, Send, AlertCircle
} from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="pt-32 pb-40 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <header className="mb-20 space-y-6">
           <div className="flex items-center gap-2 text-trip-tropical font-black tracking-widest uppercase text-sm">
              <MessageSquare size={18} /> Connectivity
           </div>
           <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic leading-none">Get in Touch</h1>
           <p className="text-xl text-slate-500 max-w-2xl font-medium">
             Have questions about a group rental or a custom adventure? Our team is here to help you plan the perfect Puerto Rico TRIP.
           </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="bg-white p-10 md:p-16 rounded-[4rem] shadow-sm border border-slate-100">
             <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-8">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Name</label>
                      <input type="text" className="w-full bg-slate-50 rounded-2xl px-6 py-5 border-none focus:ring-2 focus:ring-trip-sunset outline-none font-bold" placeholder="Your name" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Email</label>
                      <input type="email" className="w-full bg-slate-50 rounded-2xl px-6 py-5 border-none focus:ring-2 focus:ring-trip-sunset outline-none font-bold" placeholder="Your email" />
                   </div>
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Topic</label>
                   <select className="w-full bg-slate-50 rounded-2xl px-6 py-5 border-none focus:ring-2 focus:ring-trip-sunset outline-none font-bold appearance-none">
                      <option>General Inquiry</option>
                      <option>Group Rentals (5+)</option>
                      <option>Corporate Events</option>
                      <option>Report an Issue</option>
                   </select>
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Message</label>
                   <textarea rows={6} className="w-full bg-slate-50 rounded-2xl px-6 py-5 border-none focus:ring-2 focus:ring-trip-sunset outline-none font-bold resize-none" placeholder="Tell us about your adventure..."></textarea>
                </div>
                <button className="w-full bg-trip-dark text-white py-6 rounded-[2rem] font-black text-2xl italic tracking-tighter uppercase shadow-xl hover:bg-trip-ocean transition-all flex items-center justify-center gap-3">
                   Send Message <Send size={24} />
                </button>
             </form>
          </div>

          {/* Contact Details */}
          <div className="space-y-10 py-10">
             <div className="space-y-8">
                <div className="flex gap-6 items-center">
                   <div className="w-16 h-16 bg-trip-sunset rounded-2xl flex items-center justify-center text-white shrink-0">
                      <Phone size={28} />
                   </div>
                   <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Call Us</p>
                      <h4 className="text-3xl font-black italic tracking-tight text-trip-dark">+1 (787) 555-TRIP</h4>
                   </div>
                </div>
                <div className="flex gap-6 items-center">
                   <div className="w-16 h-16 bg-trip-ocean rounded-2xl flex items-center justify-center text-white shrink-0">
                      <Smartphone size={28} />
                   </div>
                   <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">WhatsApp</p>
                      <h4 className="text-3xl font-black italic tracking-tight text-trip-dark">Available 24/7</h4>
                   </div>
                </div>
                <div className="flex gap-6 items-center">
                   <div className="w-16 h-16 bg-trip-dark rounded-2xl flex items-center justify-center text-white shrink-0">
                      <Mail size={28} />
                   </div>
                   <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Email Hub</p>
                      <h4 className="text-3xl font-black italic tracking-tight text-trip-dark">hello@trip-pr.com</h4>
                   </div>
                </div>
             </div>

             <div className="p-10 bg-trip-tropical/10 rounded-[3rem] border border-trip-tropical/10 space-y-6">
                <h4 className="flex items-center gap-2 text-trip-tropical font-black uppercase tracking-tight text-xl italic">
                   <AlertCircle size={24} /> Already Riding?
                </h4>
                <p className="text-slate-600 font-medium leading-relaxed">
                   If you are currently on a TRIP and need immediate assistance, please use the emergency hotline printed on your scooter key fob or contact us via WhatsApp for instant location sharing.
                </p>
             </div>

             <div className="space-y-6">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Follow the Adventure</p>
                <div className="flex gap-6">
                   <a href="#" className="flex items-center gap-3 bg-white p-4 rounded-2xl shadow-sm border border-slate-100 hover:border-trip-sunset transition-colors">
                      <Instagram size={24} className="text-trip-sunset" />
                      <span className="font-bold text-trip-dark">@trip_pr</span>
                   </a>
                   <a href="#" className="flex items-center gap-3 bg-white p-4 rounded-2xl shadow-sm border border-slate-100 hover:border-trip-ocean transition-colors">
                      <Facebook size={24} className="text-trip-ocean" />
                      <span className="font-bold text-trip-dark">TRIP Puerto Rico</span>
                   </a>
                </div>
             </div>
          </div>
        </div>

        {/* Support Cards */}
        <div className="mt-32 grid md:grid-cols-2 gap-8">
           <div className="bg-trip-sand p-12 rounded-[3.5rem] flex flex-col justify-between">
              <div className="space-y-6">
                 <MapPin className="text-trip-dark" size={42} />
                 <h3 className="text-4xl font-black uppercase italic tracking-tighter">San Juan HQ</h3>
                 <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-xs">
                   123 Calle Loíza, Santurce, Puerto Rico 00911
                 </p>
              </div>
              <button className="mt-10 self-start text-trip-dark font-black uppercase italic tracking-tighter border-b-4 border-trip-dark pb-1 flex items-center gap-2">
                 Directions <ChevronRight size={18} />
              </button>
           </div>
           <div className="bg-trip-ocean text-white p-12 rounded-[3.5rem] flex flex-col justify-between">
              <div className="space-y-6">
                 <MapPin size={42} />
                 <h3 className="text-4xl font-black uppercase italic tracking-tighter">Aguadilla Hub</h3>
                 <p className="text-xl text-white/70 font-medium leading-relaxed max-w-xs">
                    456 Route 110, Aguadilla, Puerto Rico 00603
                 </p>
              </div>
              <button className="mt-10 self-start text-white font-black uppercase italic tracking-tighter border-b-4 border-white pb-1 flex items-center gap-2">
                 Directions <ChevronRight size={18} />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
