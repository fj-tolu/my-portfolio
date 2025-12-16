import React from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, Coffee, Lightbulb } from 'lucide-react';

const About = () => {
  const skills = [
    { name: "React/TypeScript", level: 95 },
    { name: "UI/UX Design", level: 90 },
    { name: "Tailwind CSS", level: 92 },
    { name: "Node.js", level: 85 },
    { name: "Figma/Adobe CC", level: 88 },
    { name: "Motion Design", level: 80 }
  ];

  const stats = [
    { icon: <Code size={24} />, number: "50+", label: "Projects Completed" },
    { icon: <Palette size={24} />, number: "3+", label: "Years Experience" },
    { icon: <Coffee size={24} />, number: "1000+", label: "Cups of Coffee" },
    { icon: <Lightbulb size={24} />, number: "∞", label: "Creative Ideas" }
  ];

  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About <span className="text-yellow-400">Me</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            The creative mind and technical expertise behind Build e studio
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400/20 to-gray-400/20 rounded-2xl blur-lg"></div>
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop&crop=face"
                alt="Jacobs Favour"
                className="relative w-full max-w-md mx-auto rounded-2xl shadow-2xl"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-white">
              Hi, I'm <span className="text-yellow-400">Jacobs Favour</span>
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed">
              I'm a passionate graphics designer and front-end developer who believes in the power of 
              combining beautiful design with functional code. As the entire brain behind Build e studio, 
              I bring ideas to life through pixel-perfect designs and seamless user experiences.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              My journey began with a love for visual storytelling, which evolved into mastering the 
              technical skills needed to build those stories into interactive digital experiences. 
              I specialize in creating brands and web applications that not only look stunning but 
              also perform exceptionally.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              When I'm not crafting the next digital masterpiece, you'll find me exploring new design 
              trends, experimenting with cutting-edge technologies, or enjoying a perfectly brewed cup of coffee.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center bg-gray-800 p-6 rounded-xl border border-gray-700"
            >
              <div className="text-yellow-400 mb-3 flex justify-center">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Skills & Expertise</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-800 p-4 rounded-lg border border-gray-700"
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white font-medium">{skill.name}</span>
                  <span className="text-yellow-400 text-sm">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-r from-yellow-400 to-yellow-500 h-2 rounded-full"
                  ></motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;