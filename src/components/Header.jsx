import React from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState('home');

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const active = entries.find((entry) => entry.isIntersecting);
        if (active) setActiveSection(active.target.id);
      },
      { rootMargin: '-20% 0px -20% 0px', threshold: 0.2 }
    );
    ['home', 'design', 'projects', 'about', 'contact'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-gray-800"
    >
      <a href="#home" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-yellow-400 focus:text-gray-900 focus:rounded-md focus:font-bold">
        Skip to Content
      </a>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <motion.a href="#home" whileHover={{ scale: 1.05 }} className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-gray-200 via-gray-50 to-gray-200 rounded-lg flex items-center justify-center">
              <span className="text-gray-900 font-bold text-sm">Be</span>
            </div>
            <span className="text-white font-bold text-xl">Build e</span>
          </motion.a>

          <div className="hidden md:flex items-center space-x-8">
            {['home', 'design', 'projects', 'about', 'contact'].map((item) => (
              <motion.a
                key={item}
                href={`#${item}`}
                whileHover={{ scale: 1.1, color: '#fbbf24' }}
                whileTap={{ scale: 0.95 }}
                className={`transition-colors capitalize font-medium ${activeSection === item ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-400'}`}
                aria-current={activeSection === item ? 'page' : undefined}
              >
                {item}
              </motion.a>
            ))}
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-gray-800 rounded-lg mt-2 p-4"
          >
            {['home', 'design', 'projects', 'about', 'contact'].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                onClick={() => setIsMenuOpen(false)}
                className={`block w-full text-left py-2 transition-colors capitalize ${activeSection === item ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-400'}`}
                aria-current={activeSection === item ? 'page' : undefined}
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </nav>
    </motion.header>
  );
};

export default Header;