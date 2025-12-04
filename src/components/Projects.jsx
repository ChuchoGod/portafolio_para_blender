import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Code2 } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'E-commerce Dashboard',
      description: 'Un panel de administración completo para tiendas en línea con análisis de datos en tiempo real.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2015&q=80',
      tags: ['React', 'Tailwind', 'Chart.js'],
      github: '#',
      demo: '#'
    },
    {
      title: 'App de Gestión de Tareas',
      description: 'Aplicación para organizar tareas diarias con funcionalidades de arrastrar y soltar.',
      image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2072&q=80',
      tags: ['React', 'Redux', 'Firebase'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Sitio Web Corporativo',
      description: 'Diseño moderno y responsivo para una empresa de tecnología líder en el mercado.',
      image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      tags: ['Next.js', 'Sass', 'Framer Motion'],
      github: '#',
      demo: '#'
    }
  ];

  return (
    <section id="projects" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Mis <span className="text-blue-500">Proyectos</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700 hover:border-blue-500/50 transition-all duration-300 shadow-xl hover:shadow-blue-500/10"
            >
              <div className="h-56 overflow-hidden relative">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">{project.title}</h3>
                  <Code2 size={20} className="text-gray-500 group-hover:text-blue-500 transition-colors" />
                </div>
                
                <p className="text-gray-400 mb-6 text-sm leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="px-3 py-1 bg-gray-900/50 text-blue-300 text-xs font-medium rounded-full border border-gray-700/50">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex justify-between pt-4 border-t border-gray-700/50">
                  <a href={project.github} className="flex items-center text-gray-400 hover:text-white transition-colors text-sm font-medium group/link">
                    <Github size={16} className="mr-2 group-hover/link:text-blue-400 transition-colors" /> 
                    Ver Código
                  </a>
                  <a href={project.demo} className="flex items-center text-blue-500 hover:text-blue-400 transition-colors text-sm font-medium group/link">
                    <ExternalLink size={16} className="mr-2 group-hover/link:scale-110 transition-transform" /> 
                    Ver Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
