import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import DesignExpertise from '../components/DesignExpertise';
import Projects from '../components/Projects';
import About from '../components/About';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-yellow-400 focus:text-gray-900 focus:px-4 focus:py-2 focus:rounded-md focus:font-bold focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 focus:ring-offset-gray-900"
      >
        Skip to main content
      </a>
      <Header />
      <Hero />
      <DesignExpertise />
      <Projects />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}