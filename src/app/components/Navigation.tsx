import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Services', 'Portfolio', 'Process', 'About', 'Contact'];

  return (
    <motion.nav
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Notch-style Navigation Container */}
      <div className={`relative transition-all duration-500 ${
        scrolled 
          ? 'bg-[#0F1020]/95 backdrop-blur-xl' 
          : 'bg-gradient-to-r from-[#0F1020]/80 via-[#1a1b3a]/80 to-[#0F1020]/80 backdrop-blur-lg'
      } rounded-full border border-white/10 shadow-2xl shadow-[#5A56C2]/20`}>
        {/* Glowing border effect */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#5A56C2]/0 via-[#8F8BFF]/50 to-[#5A56C2]/0 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500" />
        
        <div className="relative px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div
              className="flex items-center gap-3 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="relative w-10 h-10 bg-gradient-to-br from-[#5A56C2] to-[#8F8BFF] rounded-xl flex items-center justify-center shadow-lg shadow-[#5A56C2]/50">
                <span className="text-white font-bold text-xl">N</span>
                {/* Pulse effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#5A56C2] to-[#8F8BFF] rounded-xl animate-pulse opacity-50" />
              </div>
              <span className="text-xl font-bold text-white">Nyla Digital</span>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1 bg-white/5 rounded-full px-2 py-1">
              {navItems.map((item, index) => (
                <motion.a
                  key={index}
                  href={`#${item.toLowerCase()}`}
                  className="relative px-5 py-2 text-[#B8B8D4] hover:text-white transition-colors duration-300 font-medium rounded-full group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item}
                  {/* Active pill background */}
                  <span className="absolute inset-0 bg-gradient-to-r from-[#5A56C2] to-[#8F8BFF] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
                </motion.a>
              ))}
            </div>

            {/* CTA Button - Desktop */}
            <div className="hidden md:block">
              <motion.button
                className="relative px-6 py-2.5 bg-gradient-to-r from-[#5A56C2] to-[#8F8BFF] text-white rounded-full font-semibold shadow-lg shadow-[#5A56C2]/50 hover:shadow-xl hover:shadow-[#5A56C2]/70 transition-all duration-300 overflow-hidden group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10">Get Started</span>
                {/* Shine effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-white hover:bg-white/10 rounded-full transition-colors"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <motion.div
              className="md:hidden pb-4"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex flex-col gap-2 mt-2">
                {navItems.map((item, index) => (
                  <a
                    key={index}
                    href={`#${item.toLowerCase()}`}
                    className="text-[#B8B8D4] hover:text-white hover:bg-white/5 transition-all duration-300 font-medium py-3 px-4 rounded-xl"
                    onClick={() => setIsOpen(false)}
                  >
                    {item}
                  </a>
                ))}
                <button className="mt-2 px-6 py-3 bg-gradient-to-r from-[#5A56C2] to-[#8F8BFF] text-white rounded-full font-semibold shadow-lg shadow-[#5A56C2]/50">
                  Get Started
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.nav>
  );
}