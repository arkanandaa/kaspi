import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-20 relative overflow-hidden scientific-grid">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 text-[10px] font-mono uppercase tracking-widest mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Physics Student @ ITB
          </div>
          
          <h1 className="text-6xl md:text-8xl font-serif font-light leading-[0.9] tracking-tight mb-8">
            Muhammad <br />
            <span className="italic">Kasyfi</span> <br />
            Alhamiiz
          </h1>

          <p className="text-lg text-black/60 max-w-md leading-relaxed mb-10 font-sans">
            Exploring the fundamental laws of the universe while building digital tools that bridge science and technology. Currently focusing on computational physics and instrumentation.
          </p>

          <div className="flex items-center gap-6">
            <a 
              href="#projects" 
              className="group flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full font-medium hover:bg-black/80 transition-all"
            >
              View Projects
              <ArrowDownRight size={20} className="group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
            </a>
            <a 
              href="#contact" 
              className="text-sm font-medium border-b border-black/20 pb-1 hover:border-black transition-colors"
            >
              Get in touch
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative aspect-[4/5] lg:aspect-square"
        >
          <div className="absolute inset-0 border border-black/5 rounded-[40px] rotate-3" />
          <div className="absolute inset-0 border border-black/5 rounded-[40px] -rotate-3" />
          <img 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop" 
            alt="Muhammad Kasyfi Alhamiiz"
            className="w-full h-full object-cover rounded-[40px] shadow-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          
          {/* Floating Stats */}
          <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl z-20 shadow-xl hidden md:block">
            <div className="text-3xl font-serif italic mb-1">ITB '22</div>
            <div className="text-[10px] font-mono uppercase tracking-widest opacity-50">Physics Major</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
