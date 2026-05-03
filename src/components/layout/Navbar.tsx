import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { cn } from '../../lib/utils';

const navLinks = [
  { name: 'Story', href: '/story' },
  { name: 'Menu', href: '/menu' },
  { name: 'Atelier', href: '/atelier' },
  { name: 'Private Suite', href: '/private-suite' },
  { name: 'Contact', href: '/contact' },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-700 ease-in-out px-8 md:px-16 py-6 border-b',
        isScrolled
          ? 'bg-obsidian/80 backdrop-blur-xl border-white/5 py-4'
          : 'bg-transparent border-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-serif tracking-[0.3em] text-gold">
          L'ESSENCE
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={cn(
                'font-serif tracking-[0.2em] uppercase text-xs transition-all duration-500 relative group',
                location.pathname === link.href
                  ? 'text-gold'
                  : 'text-on-surface-variant hover:text-on-surface'
              )}
            >
              {link.name}
              <span
                className={cn(
                  'absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-terracotta rounded-full transition-all duration-500 scale-0',
                  location.pathname === link.href ? 'scale-100' : 'group-hover:scale-100'
                )}
              />
            </Link>
          ))}
        </div>

        <Link
          to="/reservations"
          className="hidden md:block px-8 py-3 border border-gold text-gold font-sans text-[10px] uppercase tracking-widest hover:bg-gold hover:text-obsidian transition-all duration-700 ease-out active:scale-95"
        >
          Reserve Now
        </Link>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-on-surface p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-obsidian/95 backdrop-blur-2xl border-b border-white/5 md:hidden"
          >
            <div className="flex flex-col items-center gap-8 py-12">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={cn(
                    'font-serif tracking-[0.2em] uppercase text-lg',
                    location.pathname === link.href ? 'text-gold' : 'text-on-surface-variant'
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/reservations"
                className="px-12 py-4 border border-gold text-gold font-sans text-xs uppercase tracking-widest"
                onClick={() => setIsOpen(false)}
              >
                Reserve Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
