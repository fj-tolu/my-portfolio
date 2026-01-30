import React from 'react';
import Header from '../components/Header.tsx';
import Hero from '../components/Hero.tsx';
import DesignExpertise from '../components/DesignExpertise.tsx';
import Projects from '../components/Projects.tsx';
import About from '../components/About.tsx';
import Contact from '../components/Contact.tsx';
import Footer from '../components/Footer.tsx';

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