import { motion } from 'framer-motion';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { MapPin, Clock } from 'lucide-react';

export const Contact = () => {
  return (
    <div className="pt-40">
      <header className="px-8 md:px-16 mb-32 max-w-7xl mx-auto text-center">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-sans text-gold uppercase tracking-[0.4em] block mb-4 text-[10px]"
        >
          Establishment
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="font-serif text-6xl md:text-8xl text-on-surface mb-8"
        >
          Arrival at <br/>Place Vendôme
        </motion.h1>
        <p className="font-sans text-on-surface-variant max-w-xl mx-auto text-lg font-light leading-relaxed">
          Located at the prestigious heart of Paris, L'ESSENCE offers an entry into a world of sensory refinement. Our concierge awaits your presence.
        </p>
      </header>

      <Section className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Map Area */}
          <div className="md:col-span-8 relative aspect-video md:aspect-auto overflow-hidden group border border-white/5 bg-white/5">
            <img 
              src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=1600" 
              alt="Place Vendôme Paris" 
              className="w-full h-full object-cover grayscale brightness-50 group-hover:scale-105 transition-transform duration-2000"
            />
            <div className="absolute inset-0 bg-linear-to-t from-obsidian via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-8 left-8 glass-panel p-8 max-w-sm">
              <div className="flex items-start gap-4">
                <MapPin className="text-gold w-6 h-6 mt-1" />
                <div>
                  <h3 className="font-serif text-xl text-on-surface mb-2">15 Place Vendôme</h3>
                  <p className="font-sans text-[10px] text-on-surface-variant uppercase tracking-[0.2em]">75001 Paris, France</p>
                </div>
              </div>
            </div>
          </div>

          {/* Info Area */}
          <div className="md:col-span-4 flex flex-col gap-8">
            <div className="glass-panel p-10 flex-1 border-l-2 border-gold/50">
              <span className="font-sans text-gold text-[10px] uppercase tracking-[0.3em] block mb-6">Contact</span>
              <div className="space-y-8">
                <div>
                  <p className="font-sans text-[9px] text-on-surface-variant uppercase tracking-widest mb-2">Inquiries</p>
                  <a href="tel:+33123456789" className="font-serif text-2xl text-on-surface hover:text-gold transition-colors">+33 1 23 45 67 89</a>
                </div>
                <div>
                  <p className="font-sans text-[9px] text-on-surface-variant uppercase tracking-widest mb-2">Reservations</p>
                  <a href="mailto:reserve@lessence.paris" className="font-serif text-2xl text-on-surface hover:text-gold transition-colors">reserve@lessence.paris</a>
                </div>
              </div>
            </div>

            <div className="bg-surface-container p-10 flex-1">
              <div className="flex items-start gap-4 mb-6">
                <Clock className="text-gold w-5 h-5 mt-1" />
                <div>
                  <span className="font-sans text-gold text-[10px] uppercase tracking-[0.3em] block mb-2">Operating Hours</span>
                  <p className="text-on-surface font-light">Dinner: 19:00 — 23:00</p>
                  <p className="text-on-surface-variant text-sm mt-1">Tuesday through Saturday</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Arrival Experience */}
      <Section className="max-w-7xl mx-auto py-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-5">
            <span className="font-sans text-gold text-[10px] uppercase tracking-[0.3em] block mb-6">The Entrance</span>
            <h2 className="font-serif text-4xl md:text-5xl text-on-surface mb-8 italic">A Silent Welcome</h2>
            <div className="space-y-6 text-on-surface-variant font-light leading-relaxed text-lg">
              <p>
                The journey begins before the first course. Our main entrance is marked by a discreet gold insignium, nestled between the historic limestone arches of the square.
              </p>
              <p>
                Upon arrival, guests are greeted by our Maitre D' and escorted through the velvet corridor, designed to dampen the city's noise and prepare the palate for the evening ahead.
              </p>
            </div>
          </div>
          <div className="md:col-span-7 grid grid-cols-2 gap-8">
            <div className="aspect-3/4 bg-surface-container overflow-hidden mt-12">
              <img src="https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover brightness-75 hover:scale-105 transition-all duration-1000" alt="Corridor" />
            </div>
            <div className="aspect-3/4 bg-surface-container overflow-hidden">
              <img src="https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover brightness-75 hover:scale-105 transition-all duration-1000" alt="Concierge" />
            </div>
          </div>
        </div>
      </Section>

      {/* Form Section */}
      <Section className="bg-surface-container-low py-32">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl text-on-surface mb-4">General Inquiries</h2>
            <p className="text-on-surface-variant font-light">For private events or media requests, please use the form below.</p>
          </div>
          <form className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <input type="text" placeholder="Full Name" className="w-full bg-transparent border-b border-white/10 py-4 focus:outline-none focus:border-gold transition-colors text-on-surface placeholder:text-white/20 font-light" />
              <input type="email" placeholder="Email Address" className="w-full bg-transparent border-b border-white/10 py-4 focus:outline-none focus:border-gold transition-colors text-on-surface placeholder:text-white/20 font-light" />
            </div>
            <textarea placeholder="Your Message" rows={4} className="w-full bg-transparent border-b border-white/10 py-4 focus:outline-none focus:border-gold transition-colors text-on-surface placeholder:text-white/20 font-light resize-none" />
            <div className="flex justify-center">
              <Button size="lg">Send Inquiry</Button>
            </div>
          </form>
        </div>
      </Section>
    </div>
  );
};
