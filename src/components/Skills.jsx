import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Layout, Server, GitBranch, Terminal, Cpu, Globe } from 'lucide-react';

const Skills = () => {
  const skills = [
    { name: 'React', icon: Code, color: 'text-blue-400' },
    { name: 'JavaScript', icon: Terminal, color: 'text-yellow-400' },
    { name: 'TypeScript', icon: Code, color: 'text-blue-600' },
    { name: 'Node.js', icon: Server, color: 'text-green-500' },
    { name: 'HTML/CSS', icon: Layout, color: 'text-orange-500' },
    { name: 'Tailwind', icon: Layout, color: 'text-cyan-400' },
    { name: 'Git', icon: GitBranch, color: 'text-red-500' },
    { name: 'SQL', icon: Database, color: 'text-purple-400' },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <section id="skills" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Mis <span className="text-blue-500">Habilidades</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </motion.div>
        
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto"
        >
          {skills.map((skill, index) => (
            <motion.div 
              key={skill.name}
              variants={item}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 hover:border-blue-500/50 transition-all shadow-lg hover:shadow-blue-500/20 flex flex-col items-center justify-center gap-4 group"
            >
              <div className={`p-4 rounded-full bg-gray-900/50 group-hover:bg-gray-900 transition-colors ${skill.color}`}>
                <skill.icon size={32} />
              </div>
              <span className="text-lg font-medium text-gray-300 group-hover:text-white transition-colors">{skill.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
