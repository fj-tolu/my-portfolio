import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = ['home', 'design', 'projects', 'about', 'contact'];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );

    navLinks.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      navLinks.forEach((id) => {
        const element = document.getElementById(id);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const renderNavButton = (item: string, isMobile = false) => {
    const isActive = activeSection === item;
    const desktopClasses = "text-gray-300 hover:text-yellow-400 transition-colors capitalize font-medium";
    const mobileClasses = "block w-full text-left py-2 text-gray-300 hover:text-yellow-400 transition-colors capitalize";

    return (
      <motion.button
        key={item}
        whileHover={{ scale: 1.1, color: '#fbbf24' }}
        whileTap={{ scale: 0.95 }}
        onClick={() => scrollToSection(item)}
        className={`${isMobile ? mobileClasses : desktopClasses} ${isActive ? 'text-yellow-400' : ''}`}
        aria-current={isActive ? 'page' : "false"}
      >
        {item}
      </motion.button>
    );
  };

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-gray-800"
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center">
              <span className="text-gray-900 font-bold text-sm">Be</span>
            </div>
            <span className="text-white font-bold text-xl">Build e</span>
          </motion.div>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((item) => renderNavButton(item))}
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-gray-800 rounded-lg mt-2 p-4"
          >
            {navLinks.map((item) => renderNavButton(item, true))}
          </motion.div>
        )}
      </nav>
    </motion.header>
  );
};

export default Header;