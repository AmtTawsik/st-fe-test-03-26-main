import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, Bell, User, Heart } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#' },
  { label: 'Shop', href: '#' },
  { label: 'Categories', href: '#' },
  { label: 'Deals', href: '#' },
  { label: 'About Us', href: '#' }
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add scroll listener for sticky navbar effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="flex items-center cursor-pointer group rounded focus:outline-none focus:ring-2 focus:ring-[#1882FF] focus:ring-offset-2">
            <img 
              src="/logo.svg" 
              alt="ShareTrip" 
              className="h-9 w-auto object-contain group-hover:opacity-90 transition-opacity"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map(link => (
              <a 
                key={link.label} 
                href={link.href} 
                className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-5">
            <button className="text-gray-500 hover:text-blue-600 transition-colors relative" aria-label="Wishlist">
              <Heart size={20} />
            </button>
            <button className="text-gray-500 hover:text-blue-600 transition-colors relative" aria-label="Notifications">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-[9px] font-bold text-white items-center justify-center">2</span>
              </span>
            </button>
            <div className="h-6 w-px bg-gray-200"></div>
            <button className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors" aria-label="Account">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center border border-gray-200">
                <User size={16} className="text-gray-500" />
              </div>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <button className="text-gray-500 hover:text-blue-600 transition-colors relative" aria-label="Cart">
              <ShoppingBag size={22} />
              <span className="absolute -top-1.5 -right-1.5 flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-blue-600 text-[10px] font-bold text-white">
                3
              </span>
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-blue-600 focus:outline-none transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {NAV_LINKS.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block text-base font-medium text-gray-700 hover:text-blue-600 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 mt-4 border-t border-gray-100 flex items-center gap-4">
                <button className="flex-1 flex justify-center items-center gap-2 py-2.5 rounded-xl bg-gray-50 text-gray-700 font-medium hover:bg-gray-100">
                  <User size={18} />
                  Profile
                </button>
                <button className="flex-1 flex justify-center items-center gap-2 py-2.5 rounded-xl bg-gray-50 text-gray-700 font-medium hover:bg-gray-100">
                  <Heart size={18} />
                  Wishlist
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
