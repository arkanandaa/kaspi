import React from 'react';
import { motion } from 'motion/react';
import { useFirestore } from '../hooks/useFirestore';
import { Project } from '../types';
import { ExternalLink } from 'lucide-react';

export default function Projects() {
  const { data: projects, loading } = useFirestore<Project>('projects');

  if (loading) return null;

  return (
    <section id="projects" className="py-32 px-6 bg-[#f5f5f5]">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-24">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.3em] mb-4 opacity-50">Portfolio</div>
            <h2 className="text-5xl md:text-7xl font-serif italic">Selected Projects</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative aspect-video overflow-hidden rounded-3xl mb-6">
                <img 
                  src={project.imageUrl} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <a 
                    href={project.link || '#'} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-4 bg-white rounded-full shadow-xl hover:scale-110 transition-transform"
                  >
                    <ExternalLink size={24} />
                  </a>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest opacity-40 mb-2">{project.category}</div>
                  <h3 className="text-2xl font-medium mb-2">{project.title}</h3>
                  <p className="text-sm text-black/50 max-w-sm">{project.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
