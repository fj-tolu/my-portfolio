import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Layout, Smartphone, Zap } from 'lucide-react';

const DesignExpertise = () => {
  const expertise = [
    {
      icon: <Palette size={32} />,
      title: "Brand Identity",
      description: "Creating memorable visual identities that capture the essence of your brand and resonate with your audience."
    },
    {
      icon: <Layout size={32} />,
      title: "UI/UX Design",
      description: "Designing intuitive and engaging user interfaces that provide exceptional user experiences across all devices."
    },
    {
      icon: <Smartphone size={32} />,
      title: "Mobile Design",
      description: "Crafting responsive and mobile-first designs that look stunning and function perfectly on any screen size."
    },
    {
      icon: <Zap size={32} />,
      title: "Motion Graphics",
      description: "Bringing designs to life with smooth animations and micro-interactions that enhance user engagement."
    }
  ];

  return (
    <section id="design" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Design <span className="text-yellow-400">Expertise</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Transforming ideas into visually stunning and functionally superior digital experiences
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {expertise.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-yellow-400/50 transition-all group"
            >
              <div className="text-yellow-400 mb-4 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 p-8 rounded-2xl border border-gray-600">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to elevate your brand?
            </h3>
            <p className="text-gray-400 mb-6">
              Let's create something extraordinary together that stands out in the digital landscape.
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:from-yellow-500 hover:to-yellow-600 transition-all"
            >
              Start Your Project
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DesignExpertise;