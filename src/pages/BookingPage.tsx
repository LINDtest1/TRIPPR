import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, ChevronRight, ChevronLeft, MapPin, 
  Calendar, Wind, ShieldCheck, Lock, 
  CreditCard, Smartphone, Plus, Minus
} from 'lucide-react';
import { cn } from '../lib/utils';
import { SCOOTERS, LOCATIONS } from '../constants';

const steps = [
  'Pick Location',
  'Choose Rental',
  'Select Ride',
  'Confirm Terms',
  'Secure Pay'
];

export default function BookingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [bookingData, setBookingData] = useState({
    location: '',
    rentalType: '',
    scooterType: '',
    addons: [] as string[]
  });

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

  const renderStep = () => {
    switch(currentStep) {
      case 0:
        return (
          <div className="grid md:grid-cols-2 gap-6">
            {LOCATIONS.map(loc => (
              <button 
                key={loc.id}
                onClick={() => { setBookingData({...bookingData, location: loc.id}); nextStep(); }}
                className={cn(
                  "p-8 rounded-[2rem] border-2 text-left transition-all",
                  bookingData.location === loc.id 
                    ? "border-trip-ocean bg-trip-ocean/5 shadow-xl" 
                    : "border-slate-100 hover:border-slate-300 bg-white"
                )}
              >
                <div className="w-12 h-12 bg-trip-ocean text-white rounded-xl flex items-center justify-center mb-6">
                  <MapPin size={24} />
                </div>
                <h3 className="text-2xl font-black uppercase italic tracking-tight mb-2">{loc.name} Hub</h3>
                <p className="text-slate-500 font-medium">{loc.description}</p>
              </button>
            ))}
          </div>
        );
      case 1:
        return (
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { id: 'hourly', name: 'Half Day', time: '4 Hours', price: '$35' },
              { id: 'daily', name: 'Full Day', time: '8 Hours', price: '$55' },
              { id: 'multi', name: 'Multi-Day', time: '24h+', price: '$45/day' }
            ].map(type => (
              <button 
                key={type.id}
                onClick={() => { setBookingData({...bookingData, rentalType: type.id}); nextStep(); }}
                className={cn(
                  "p-8 rounded-[2rem] border-2 text-center transition-all",
                  bookingData.rentalType === type.id 
                    ? "border-trip-sunset bg-trip-sunset/5 shadow-xl" 
                    : "border-slate-100 hover:border-slate-300 bg-white"
                )}
              >
                <div className="text-3xl font-black text-trip-sunset mb-2 italic uppercase">{type.name}</div>
                <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-6">{type.time}</p>
                <div className="text-4xl font-black text-trip-dark italic">{type.price}</div>
              </button>
            ))}
          </div>
        );
      case 2:
        return (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SCOOTERS.map(scooter => (
              <button 
                key={scooter.id}
                onClick={() => { setBookingData({...bookingData, scooterType: scooter.id}); nextStep(); }}
                className={cn(
                  "rounded-[2.5rem] border-2 text-left overflow-hidden transition-all",
                  bookingData.scooterType === scooter.id 
                    ? "border-trip-tropical bg-trip-tropical/5 shadow-xl" 
                    : "border-slate-100 hover:border-slate-300 bg-white"
                )}
              >
                <div className="h-44 relative overflow-hidden">
                  <img src={scooter.image} alt={scooter.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-black uppercase italic tracking-tighter mb-1">{scooter.name}</h3>
                  <div className="text-trip-tropical font-black italic">{scooter.price} / Day</div>
                </div>
              </button>
            ))}
          </div>
        );
      case 3:
        return (
          <div className="space-y-8 bg-white p-10 rounded-[3rem] border border-slate-100">
            <h3 className="text-3xl font-black uppercase italic tracking-tighter mb-6 flex items-center gap-3">
              <ShieldCheck className="text-trip-tropical" size={32} /> Safety & Requirements
            </h3>
            <div className="space-y-4">
              {[
                'I have a valid Driver\'s License (required at pickup)',
                'I am at least 21 years of age',
                'I agree to wear a helmet at all times while riding',
                'I understand a safety deposit will be held',
                'I have read and agree to the cancellation policy'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer">
                  <div className="w-6 h-6 rounded-full border-2 border-trip-tropical flex items-center justify-center text-white bg-trip-tropical">
                    <Check size={14} />
                  </div>
                  <p className="font-bold text-trip-dark">{item}</p>
                </div>
              ))}
            </div>
            <button 
              onClick={nextStep}
              className="w-full bg-trip-dark text-white py-5 rounded-2xl font-black text-xl italic uppercase tracking-tighter hover:bg-trip-ocean transition-all mt-8"
            >
              Verify & Continue
            </button>
          </div>
        );
      case 4:
        return (
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white p-10 rounded-[3rem] border border-slate-100 space-y-8">
                 <h3 className="text-3xl font-black uppercase italic tracking-tighter">Secure Checkout</h3>
                 <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Full Name</label>
                       <input type="text" className="w-full bg-slate-50 rounded-xl px-5 py-4 border-none focus:ring-2 focus:ring-trip-sunset outline-none font-bold" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Email Address</label>
                       <input type="email" className="w-full bg-slate-50 rounded-xl px-5 py-4 border-none focus:ring-2 focus:ring-trip-sunset outline-none font-bold" placeholder="john@example.com" />
                    </div>
                 </div>
                 <div className="p-8 rounded-3xl bg-slate-900 text-white space-y-6">
                    <div className="flex justify-between items-center">
                       <CreditCard size={24} />
                       <span className="text-xs uppercase tracking-widest font-black opacity-50 italic">Encrypted Connection</span>
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest opacity-50">Card Number</label>
                       <input type="text" className="w-full bg-white/10 rounded-xl px-5 py-4 border-none outline-none font-mono text-lg tracking-widest" placeholder="**** **** **** ****" />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                       <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase tracking-widest opacity-50">Expiry</label>
                          <input type="text" className="w-full bg-white/10 rounded-xl px-5 py-4 border-none outline-none font-mono" placeholder="MM/YY" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase tracking-widest opacity-50">CVV</label>
                          <input type="password" className="w-full bg-white/10 rounded-xl px-5 py-4 border-none outline-none font-mono" placeholder="***" />
                       </div>
                    </div>
                 </div>
                 <button className="w-full bg-trip-sunset text-white py-6 rounded-[2rem] font-black text-2xl italic tracking-tighter uppercase shadow-2xl hover:scale-[1.02] active:scale-95 transition-all">
                    Complete Secure Booking
                 </button>
                 <div className="flex items-center justify-center gap-2 text-slate-400 font-bold text-xs">
                    <Lock size={12} /> SSL Secure Payment via Checkfront
                 </div>
              </div>
            </div>

            <div className="space-y-6">
               <div className="bg-trip-dark text-white p-10 rounded-[3rem] space-y-8">
                  <h4 className="text-xl font-black uppercase italic tracking-tighter text-trip-ocean">Your Summary</h4>
                  <div className="space-y-4">
                     <div className="flex justify-between border-b border-white/10 pb-4">
                        <span className="text-white/60 font-bold">Location</span>
                        <span className="font-black uppercase italic">{bookingData.location || 'San Juan'}</span>
                     </div>
                     <div className="flex justify-between border-b border-white/10 pb-4">
                        <span className="text-white/60 font-bold">Scooter</span>
                        <span className="font-black uppercase italic text-trip-sunset">Solo Explorer</span>
                     </div>
                     <div className="flex justify-between border-b border-white/10 pb-4">
                        <span className="text-white/60 font-bold">Duration</span>
                        <span className="font-black uppercase italic">Full Day</span>
                     </div>
                  </div>
                  <div className="space-y-2 pt-4">
                     <div className="flex justify-between text-sm">
                        <span className="text-white/40 font-bold">Rental Total</span>
                        <span className="font-bold">$55.00</span>
                     </div>
                     <div className="flex justify-between text-sm">
                        <span className="text-white/40 font-bold">Tax & Fees</span>
                        <span className="font-bold">$8.50</span>
                     </div>
                     <div className="flex justify-between text-2xl pt-4 border-t border-white/20">
                        <span className="font-black italic uppercase tracking-tighter">Total</span>
                        <span className="font-black italic text-trip-ocean">$63.50</span>
                     </div>
                  </div>
               </div>

               <div className="bg-trip-sand p-8 rounded-[2.5rem] border border-trip-dark/5 space-y-6">
                  <h4 className="text-lg font-black uppercase italic tracking-tighter">Add-ons</h4>
                  {[
                    { id: 'gopro', name: 'GoPro Rental', price: '$25' },
                    { id: 'holder', name: 'Phone Holder', price: '$5' },
                    { id: 'cooler', name: 'Cooler Bag', price: '$10' }
                  ].map(item => (
                    <div key={item.id} className="flex justify-between items-center">
                       <span className="font-bold text-slate-700">{item.name}</span>
                       <div className="flex items-center gap-3">
                          <span className="text-xs font-black text-trip-sunset italic">{item.price}</span>
                          <button className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-trip-dark hover:bg-trip-dark hover:text-white transition-colors">
                             <Plus size={16} />
                          </button>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="pt-32 pb-40 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Progress Bar */}
        <div className="mb-20">
          <div className="flex justify-between items-center mb-8 px-4 overflow-x-auto gap-10 scrollbar-hide">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center gap-4 shrink-0">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center font-black transition-all",
                  currentStep === idx 
                    ? "bg-trip-sunset text-white scale-110 shadow-lg shadow-trip-sunset/30" 
                    : currentStep > idx 
                      ? "bg-trip-tropical text-white" 
                      : "bg-white text-slate-300 border border-slate-200"
                )}>
                  {currentStep > idx ? <Check size={20} /> : idx + 1}
                </div>
                <span className={cn(
                  "text-[10px] font-black uppercase tracking-widest",
                  currentStep === idx ? "text-trip-dark" : "text-slate-400"
                )}>{step}</span>
              </div>
            ))}
          </div>
          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden px-4">
            <motion.div 
              className="h-full bg-trip-sunset" 
              initial={{ width: 0 }}
              animate={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
              transition={{ type: 'spring', damping: 20 }}
            />
          </div>
        </div>

        {/* Step Header */}
        <div className="mb-12 flex items-center justify-between">
           <div>
              <h2 className="text-5xl font-black uppercase italic tracking-tighter leading-none mb-4">
                {steps[currentStep]}
              </h2>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">
                Step {currentStep + 1} of {steps.length}
              </p>
           </div>
           {currentStep > 0 && (
             <button 
               onClick={prevStep}
               className="flex items-center gap-2 text-slate-400 font-bold hover:text-trip-dark transition-colors uppercase tracking-widest text-xs"
             >
               <ChevronLeft size={16} /> Previous Step
             </button>
           )}
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
