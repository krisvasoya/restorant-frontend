import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export const Footer = () => {
  const footerLinks = [
    { name: 'Philosophy', href: '/story' },
    { name: 'Menu', href: '/menu' },
    { name: 'Atelier', href: '/atelier' },
    { name: 'Private Suite', href: '/private-suite' },
    { name: 'Experience', href: '/experience' },
    { name: 'Cellar', href: '/cellar' },
    { name: 'Journal', href: '/source' },
    { name: 'Contact', href: '/contact' },
    { name: 'Press', href: '/press' },
    { name: 'Careers', href: '/careers' },
    { name: 'Privacy', href: '/privacy' },
  ];

  return (
    <footer className="w-full py-20 px-8 md:px-16 flex flex-col items-center gap-12 bg-black border-t border-white/5">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="font-serif text-2xl tracking-[0.4em] text-gold uppercase"
      >
        L'ESSENCE
      </motion.div>
      
      <div className="flex flex-wrap justify-center gap-8 md:gap-16">
        {footerLinks.map((link) => (
          <Link
            key={link.name}
            to={link.href}
            className="font-serif tracking-widest text-[10px] uppercase text-on-surface-variant hover:text-gold transition-colors duration-500"
          >
            {link.name}
          </Link>
        ))}
      </div>

      <div className="flex flex-col items-center gap-4 text-center">
        <p className="font-sans text-[10px] tracking-widest text-on-surface-variant/60 uppercase">
          123 Obsidian Plaza, Earth City
        </p>
        <p className="font-sans text-[10px] tracking-widest text-on-surface-variant/60 uppercase">
          Reservations: +1 (555) L-ESSENCE
        </p>
      </div>

      <div className="font-serif tracking-widest text-[10px] uppercase text-on-surface-variant/30 mt-8">
        © 2024 L'ESSENCE. ALL RIGHTS RESERVED.
      </div>
    </footer>
  );
};
