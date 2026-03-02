import React from 'react';
import { motion } from 'motion/react';
import { useFirestore } from '../hooks/useFirestore';
import { Role } from '../types';

export default function Roles() {
  const { data: roles, loading } = useFirestore<Role>('roles');

  if (loading) return null;

  return (
    <section id="roles" className="py-32 px-6 bg-black text-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.3em] mb-4 opacity-50">Experience</div>
            <h2 className="text-5xl md:text-7xl font-serif italic">Professional Roles</h2>
          </div>
          <p className="max-w-xs text-white/50 text-sm leading-relaxed">
            A journey through academia, internships, and professional side-ventures in the field of physics.
          </p>
        </div>

        <div className="space-y-px bg-white/10">
          {roles.map((role, index) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group grid grid-cols-1 md:grid-cols-[1fr_2fr_1fr] items-center py-12 px-4 hover:bg-white/5 transition-colors cursor-default"
            >
              <div className="text-sm font-mono opacity-40 mb-4 md:mb-0">{role.period}</div>
              <div>
                <h3 className="text-2xl font-medium mb-2">{role.title}</h3>
                <div className="text-white/60">{role.company}</div>
              </div>
              <div className="text-sm text-white/40 leading-relaxed mt-4 md:mt-0 opacity-0 group-hover:opacity-100 transition-opacity">
                {role.description}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
