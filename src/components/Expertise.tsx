import React from 'react';
import { motion } from 'motion/react';
import { useFirestore } from '../hooks/useFirestore';
import { Expertise } from '../types';
import * as Icons from 'lucide-react';

export default function ExpertiseSection() {
  const { data: expertise, loading } = useFirestore<Expertise>('expertise');

  if (loading) return null;

  return (
    <section id="expertise" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <div className="text-[10px] font-mono uppercase tracking-[0.3em] mb-4 opacity-50">Capabilities</div>
          <h2 className="text-5xl md:text-7xl font-serif italic">Core Expertise</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-black/5">
          {expertise.map((item, index) => {
            const IconComponent = (Icons as any)[item.icon] || Icons.Zap;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-12 hover:bg-black hover:text-white transition-all duration-500 group"
              >
                <div className="mb-8 p-4 rounded-2xl bg-black/5 group-hover:bg-white/10 w-fit transition-colors">
                  <IconComponent size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-medium mb-4">{item.title}</h3>
                <p className="text-sm opacity-60 leading-relaxed group-hover:opacity-80">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
