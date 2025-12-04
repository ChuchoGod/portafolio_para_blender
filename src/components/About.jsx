import React from 'react';
import { motion } from 'framer-motion';
import { Code, Rocket, Sparkles } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Sobre <span className="text-blue-500">Mí</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl opacity-30 blur-lg"></div>
            <img 
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1772&q=80" 
              alt="Working" 
              className="relative rounded-xl shadow-2xl border border-gray-700"
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-300 space-y-6"
          >
            <p className="text-lg leading-relaxed">
              Soy un desarrollador apasionado con experiencia en la creación de aplicaciones web modernas y escalables. Me encanta resolver problemas complejos y aprender nuevas tecnologías.
            </p>
            <p className="text-lg leading-relaxed">
              Mi enfoque se centra en escribir código limpio, eficiente y mantenible, siempre priorizando la experiencia del usuario y el rendimiento.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
              {[
                { icon: Code, title: "Clean Code", desc: "Arquitectura sólida" },
                { icon: Rocket, title: "Rendimiento", desc: "Carga rápida" },
                { icon: Sparkles, title: "UX/UI", desc: "Diseño intuitivo" }
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ y: -5 }}
                  className="bg-gray-800/50 p-4 rounded-xl border border-gray-700 text-center hover:border-blue-500/50 transition-colors"
                >
                  <div className="bg-blue-500/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 text-blue-400">
                    <item.icon size={24} />
                  </div>
                  <h3 className="font-bold text-white mb-1">{item.title}</h3>
                  <p className="text-xs text-gray-400">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
