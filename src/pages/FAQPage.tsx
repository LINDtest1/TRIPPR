import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle, Wind, Search } from 'lucide-react';
import { cn } from '../lib/utils';

const FAQItem = ({ question, answer }: any) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-slate-100 last:border-none">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-8 text-left group"
      >
        <span className={cn(
          "text-2xl font-black uppercase tracking-tighter transition-colors italic",
          isOpen ? "text-trip-sunset" : "text-trip-dark group-hover:text-trip-ocean"
        )}>
          {question}
        </span>
        <div className={cn(
          "w-10 h-10 rounded-full flex items-center justify-center transition-all",
          isOpen ? "bg-trip-sunset text-white rotate-180" : "bg-slate-100 text-slate-400 group-hover:bg-trip-ocean group-hover:text-white"
        )}>
          {isOpen ? <Minus size={20} /> : <Plus size={20} />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-8 text-xl text-slate-500 font-medium leading-relaxed max-w-3xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function FAQPage() {
  const faqs = [
    {
      question: "Do I need a motorcycle license?",
      answer: "No. For our 50cc scooters, a standard valid driver's license from any country or U.S. state is sufficient. However, if you're renting a high-performance 150cc model, a motorcycle endorsement is required."
    },
    {
      question: "Can two people ride one scooter?",
      answer: "Yes, our 'Island Duo' and 'Retro Vibe' models are designed for two riders. Keep in mind the total combined weight limit for each model to ensure a safe and smooth ride."
    },
    {
      question: "Are helmets included?",
      answer: "Absolutely. Safety is our priority. Every rental includes one or two (as needed) sanitized DOT-approved helmets at no extra cost."
    },
    {
      question: "Is gas included?",
      answer: "We provide you with a full tank of gas at pickup. We ask that you return it full, but don't worry, these scooters are incredibly fuel-efficient and a full tank usually costs less than $5."
    },
    {
      question: "What happens if it rains?",
      answer: "Puerto Rico has tropical showers that usually pass quickly. If it rains during your rental, we recommend finding a 'chinchorro' to wait it out. If severe weather makes riding unsafe, our weather policy applies for refunds or rescheduling."
    },
    {
      question: "Do I need to leave a deposit?",
      answer: "Yes, a refundable security deposit ($200-$400 depending on model) is required at the time of pickup via a major credit card. We release the hold once the scooter is returned in original condition."
    },
    {
      question: "What is the cancellation policy?",
      answer: "Cancellations made 48 hours or more before your pickup time receive a 100% refund. Within 24-48 hours, you receive a 50% refund. Cancellations under 24 hours are non-refundable."
    },
    {
      question: "Can I rent for a full day?",
      answer: "Yes! While we offer half-day (4-hour) rentals, our full-day (8-hour) and multi-day rentals are the most popular choices for exploring the depth of the island."
    },
    {
      question: "Can I pick up in San Juan and return in Aguadilla?",
      answer: "Currently, we require scooters to be returned to their starting location. However, we are working on a 'One-Way TRIP' option for 2026."
    },
    {
      question: "What if I have never ridden a scooter before?",
      answer: "No problem! We provide a mandatory safety and operation briefing (15-20 mins) before you leave. Our staff will ensure you feel confident and comfortable handling the scooter before you hit the road."
    }
  ];

  return (
    <div className="pt-32 pb-40 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <header className="mb-20 space-y-6 text-center">
           <div className="inline-flex items-center gap-2 text-trip-ocean font-black tracking-widest uppercase text-sm">
              <HelpCircle size={18} /> Deep Dives
           </div>
           <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic leading-none">Questions?</h1>
           <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium">
             Everything you need to know about your TRIP. If your question isn't here, reach out via our contact page.
           </p>
           
           <div className="max-w-2xl mx-auto pt-8">
              <div className="relative">
                 <input 
                   type="text" 
                   placeholder="Search questions..." 
                   className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-12 py-5 font-bold outline-none focus:ring-2 focus:ring-trip-ocean"
                 />
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
              </div>
           </div>
        </header>

        <div className="max-w-4xl mx-auto bg-white rounded-[3.5rem] border border-slate-100 shadow-sm p-4 md:p-12">
          {faqs.map((faq, idx) => (
            <FAQItem key={idx} question={faq.question} answer={faq.answer} />
          ))}
        </div>

        <section className="mt-32 bg-trip-dark rounded-[4rem] p-12 md:p-24 text-center overflow-hidden relative">
           <div className="absolute inset-0 opacity-10">
              <Wind size={600} className="text-white absolute -top-40 -left-40" />
           </div>
           <div className="relative z-10 space-y-8">
              <h2 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter italic leading-none">Still curious?</h2>
              <p className="text-white/60 text-xl font-medium max-w-xl mx-auto">
                Sometimes it's better to just talk. Our team is ready to answer any specific questions you have about routes, models, or groups.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                 <a href="/contact" className="bg-trip-sunset text-white px-10 py-5 rounded-2xl font-black uppercase italic tracking-tighter text-xl">Contact Us</a>
                 <button className="text-white font-black uppercase italic tracking-tighter hover:text-trip-ocean underline decoration-trip-ocean decoration-4 underline-offset-8">WhatsApp Support</button>
              </div>
           </div>
        </section>
      </div>
    </div>
  );
}
