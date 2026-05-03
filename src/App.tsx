import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, MapPin, Smartphone, 
  Phone, Instagram, Facebook, Mail, Wind, Plus
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Pages ---
import HomePage from './pages/HomePage';
import ScooterPage from './pages/ScooterPage';
import RoutesPage from './pages/RoutesPage';
import LocationsPage from './pages/LocationsPage';
import BookingPage from './pages/BookingPage';
import SafetyPage from './pages/SafetyPage';
import FAQPage from './pages/FAQPage';
import ContactPage from './pages/ContactPage';

// --- Components ---

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// --- Components ---

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Scooters', path: '/scooters' },
    { name: 'Routes', path: '/routes' },
    { name: 'Locations', path: '/locations' },
    { name: 'Safety', path: '/safety' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 py-3",
      isScrolled 
        ? "bg-slate-900/80 backdrop-blur-xl shadow-2xl py-3 border-b border-white/5" 
        : "bg-transparent py-5"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-trip-sunset text-white p-1.5 rounded-lg group-hover:scale-110 transition-transform">
            <Wind size={24} />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white">TRIP</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className={cn(
                "text-sm font-semibold uppercase tracking-wider transition-colors hover:text-trip-sunset text-white/90",
                pathname === link.path && "text-trip-sunset font-black"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/booking" 
            className="bg-trip-sunset hover:bg-trip-sunset/90 text-white px-6 py-2.5 rounded-full font-bold shadow-lg shadow-trip-sunset/20 transition-all hover:-translate-y-0.5 active:scale-95"
          >
            BOOK NOW
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={cn(
            "lg:hidden p-2 rounded-lg",
            isScrolled ? "text-trip-dark" : "text-white"
          )}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-white z-50 p-8 flex flex-col pt-24 lg:hidden"
          >
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-6 right-6 text-trip-dark"
            >
              <X size={32} />
            </button>
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-3xl font-black text-trip-dark uppercase tracking-tighter hover:text-trip-ocean"
                >
                  {link.name}
                </Link>
              ))}
              <Link 
                to="/booking" 
                onClick={() => setIsMenuOpen(false)}
                className="bg-trip-sunset text-white text-center py-4 rounded-2xl text-xl font-bold mt-4"
              >
                BOOK YOUR TRIP
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="bg-trip-dark text-white pt-20 pb-10 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-trip-sunset text-white p-1.5 rounded-lg">
              <Wind size={24} />
            </div>
            <span className="text-3xl font-black tracking-tighter">TRIP</span>
          </Link>
          <p className="text-slate-400 leading-relaxed max-w-xs">
            The adventure-on-wheels experience designed for travelers and locals who want to discover Puerto Rico with freedom.
          </p>
          <div className="flex gap-4">
            <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-trip-ocean transition-colors"><Instagram size={20} /></a>
            <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-trip-ocean transition-colors"><Facebook size={20} /></a>
            <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-trip-ocean transition-colors"><Mail size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-xl font-bold mb-6 text-trip-ocean">Quick Links</h4>
          <ul className="space-y-4 text-slate-300">
            <li><Link to="/scooters" className="hover:text-white transition-colors">Scooters</Link></li>
            <li><Link to="/routes" className="hover:text-white transition-colors">Routes</Link></li>
            <li><Link to="/locations" className="hover:text-white transition-colors">Locations</Link></li>
            <li><Link to="/safety" className="hover:text-white transition-colors">Safety first</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-bold mb-6 text-trip-sunset">Connect</h4>
          <ul className="space-y-4 text-slate-300">
            <li className="flex items-start gap-3">
              <MapPin className="text-trip-sunset shrink-0" size={20} />
              <span>San Juan & Aguadilla, PR</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="text-trip-ocean shrink-0" size={20} />
              <span>+1 (787) 555-TRIP</span>
            </li>
            <li className="flex items-start gap-3">
              <Smartphone className="text-trip-tropical shrink-0" size={20} />
              <span>Available via WhatsApp</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-bold mb-6">Newsletter</h4>
          <p className="text-slate-400 mb-6 font-medium">Get travel tips and route secret spots.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Your email" 
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 flex-1 focus:outline-none focus:border-trip-ocean transition-colors"
            />
            <button className="bg-trip-ocean p-2.5 rounded-xl text-white hover:scale-105 transition-transform"><Plus size={20} /></button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm">
        <p>© 2026 TRIP Puerto Rico. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Cookies</a>
        </div>
      </div>
    </footer>
  );
}

function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 600);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          className="fixed bottom-4 left-4 right-4 z-40 lg:hidden"
        >
          <Link 
            to="/booking" 
            className="flex items-center justify-between bg-trip-sunset text-white px-6 py-4 rounded-2xl shadow-2xl font-black text-lg"
          >
            <span>BOOK YOUR TRIP</span>
            <Wind size={24} />
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// --- App ---

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="relative min-h-screen flex flex-col font-sans">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/scooters" element={<ScooterPage />} />
            <Route path="/routes" element={<RoutesPage />} />
            <Route path="/locations" element={<LocationsPage />} />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/safety" element={<SafetyPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
        <StickyCTA />
      </div>
    </Router>
  );
}
