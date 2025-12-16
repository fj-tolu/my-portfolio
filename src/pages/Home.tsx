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