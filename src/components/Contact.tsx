import React from 'react';
import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Instagram, ArrowUpRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.3em] mb-4 opacity-50">Connect</div>
            <h2 className="text-5xl md:text-8xl font-serif italic leading-tight mb-12">
              Let's discuss <br />
              the next <br />
              <span className="text-black/20">breakthrough.</span>
            </h2>

            <div className="space-y-8">
              <a href="mailto:kasyfi@itb.ac.id" className="flex items-center gap-4 group">
                <div className="p-4 rounded-full bg-black/5 group-hover:bg-black group-hover:text-white transition-colors">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase opacity-40">Email</div>
                  <div className="text-xl font-medium">kasyfi@itb.ac.id</div>
                </div>
              </a>

              <div className="flex gap-4">
                {[
                  { icon: Github, label: 'Github' },
                  { icon: Linkedin, label: 'LinkedIn' },
                  { icon: Instagram, label: 'Instagram' },
                ].map((social) => (
                  <a 
                    key={social.label}
                    href="#" 
                    className="p-4 rounded-full border border-black/5 hover:bg-black hover:text-white transition-all group"
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="glass p-12 rounded-[40px]">
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-mono uppercase opacity-40">Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-black/10 py-2 focus:border-black outline-none transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-mono uppercase opacity-40">Email</label>
                  <input type="email" className="w-full bg-transparent border-b border-black/10 py-2 focus:border-black outline-none transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-mono uppercase opacity-40">Subject</label>
                <input type="text" className="w-full bg-transparent border-b border-black/10 py-2 focus:border-black outline-none transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-mono uppercase opacity-40">Message</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-black/10 py-2 focus:border-black outline-none transition-colors resize-none" />
              </div>
              <button className="w-full bg-black text-white py-6 rounded-full font-medium flex items-center justify-center gap-2 group">
                Send Message
                <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>

        <footer className="mt-32 pt-12 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="font-serif italic text-2xl font-bold">MKA.</div>
          <div className="text-[10px] font-mono uppercase opacity-40 tracking-widest">
            © 2026 Muhammad Kasyfi Alhamiiz. Built with Precision.
          </div>
          <div className="flex gap-8 text-[10px] font-mono uppercase opacity-40 tracking-widest">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </footer>
      </div>
    </section>
  );
}
