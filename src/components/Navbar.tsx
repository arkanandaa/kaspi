import React from 'react';
import { motion } from 'motion/react';
import { Menu, X, User, Briefcase, Code, Mail, ShieldCheck } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';

const navItems = [
  { name: 'Home', path: '/', isHash: false, icon: User },
  { name: 'Roles', path: '/#roles', isHash: true, icon: Briefcase },
  { name: 'Expertise', path: '/#expertise', isHash: true, icon: Code },
  { name: 'Projects', path: '/#projects', isHash: true, icon: Code },
  { name: 'Contact', path: '/#contact', isHash: true, icon: Mail },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string, isHash: boolean) => {
    if (location.pathname === '/') {
      if (isHash) {
        e.preventDefault();
        const id = path.split('#')[1];
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else if (path === '/') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4">
      <div className="glass rounded-full px-6 py-3 flex items-center gap-8 shadow-sm">
        <Link to="/" className="font-serif italic text-xl font-bold tracking-tight">
          MKA.
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={(e) => handleNavClick(e, item.path, item.isHash)}
              className="text-sm font-medium opacity-60 hover:opacity-100 transition-opacity"
            >
              {item.name}
            </Link>
          ))}
          <Link 
            to="/admin" 
            className={cn(
              "p-2 rounded-full transition-colors",
              isAdmin ? "bg-black text-white" : "hover:bg-black/5"
            )}
          >
            <ShieldCheck size={18} />
          </Link>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-20 left-4 right-4 glass rounded-2xl p-6 md:hidden flex flex-col gap-4"
        >
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={(e) => {
                handleNavClick(e, item.path, item.isHash);
                setIsOpen(false);
              }}
              className="flex items-center gap-3 text-lg font-medium"
            >
              <item.icon size={20} />
              {item.name}
            </Link>
          ))}
          <Link 
            to="/admin" 
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 text-lg font-medium border-t pt-4 border-black/5"
          >
            <ShieldCheck size={20} />
            Admin Dashboard
          </Link>
        </motion.div>
      )}
    </nav>
  );
}
