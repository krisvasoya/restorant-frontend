import { motion } from 'framer-motion';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export const Careers = () => {
  return (
    <div className="bg-obsidian">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center px-8 md:px-16 overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1556910110-ad52705aee2c?auto=format&fit=crop&q=80&w=1600" 
            alt="Kitchen Craft" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-linear-to-t from-obsidian via-transparent to-transparent" />
        </div>
        <div className="relative z-10 max-w-4xl">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-sans text-gold uppercase tracking-[0.4em] block mb-6 text-[10px]"
          >
            Join the Legacy
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-serif text-6xl md:text-8xl text-on-surface mb-8"
          >
            The Craft of Atmosphere
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="font-sans text-lg md:text-xl text-on-surface-variant max-w-2xl font-light leading-relaxed"
          >
            We are not looking for employees. We are seeking artisans of hospitality who understand that excellence is a quiet, persistent pursuit. At L'ESSENCE, service is an art form, and the plate is just the beginning.
          </motion.p>
        </div>
      </section>

      {/* Values Section */}
      <Section className="py-40 px-8 md:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-5">
            <span className="font-sans text-gold uppercase tracking-[0.4em] block mb-6 text-[10px]">Values</span>
            <h2 className="font-serif text-4xl md:text-5xl text-on-surface mb-12 italic">The Philosophy of Service</h2>
            <div className="space-y-12">
              {[
                { title: 'Intentionality', desc: 'Every movement, from the placement of a glass to the tempo of the kitchen, is executed with absolute presence and purpose.' },
                { title: 'The Silent Orchestration', desc: 'We anticipate needs before they are whispered. Our goal is a seamless, invisible grace that lets the guest lose themselves in the moment.' },
                { title: 'Radical Stewardship', desc: 'We are guardians of our ingredients, our space, and our guests\' time. We treat every element with the reverence it deserves.' }
              ].map((value, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.2 }}
                >
                  <h3 className="font-serif text-xl text-gold mb-3">{value.title}</h3>
                  <p className="text-on-surface-variant font-light leading-relaxed">{value.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="md:col-span-6 md:col-start-7 relative">
            <div className="aspect-4/5 overflow-hidden border border-white/5">
              <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-1000" alt="Sommelier" />
            </div>
            <div className="absolute -bottom-8 -left-8 glass-panel p-10 max-w-xs border border-white/5 shadow-2xl">
              <p className="font-serif italic text-on-surface text-lg">"To serve is to create a sanctuary where time slows down."</p>
              <p className="font-sans text-gold text-[9px] mt-6 tracking-[0.3em] uppercase">— Julian Vance, Maître D'</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Openings Section */}
      <Section className="bg-surface-container-low py-40 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-24">
            <span className="font-sans text-gold uppercase tracking-[0.4em] block mb-4 text-[10px]">Available Roles</span>
            <h2 className="font-serif text-4xl md:text-5xl text-on-surface italic">Current Openings</h2>
          </div>
          <div className="border-t border-white/5">
            {[
              { role: 'Maître D\'', type: 'Front of House • Full-Time', desc: 'Seeking a conductor of atmosphere with 10+ years in Michelin-starred environments.' },
              { role: 'Sommelier', type: 'Beverage • Full-Time', desc: 'A storyteller of terroir and vintage. Mastery of rare cellaring required.' },
              { role: 'Chef de Partie', type: 'Kitchen • Full-Time', desc: 'Precision in execution. Devotion to seasonal foraging and French technique.' }
            ].map((opening, idx) => (
              <motion.div 
                key={idx}
                className="group py-12 border-b border-white/5 flex flex-col md:flex-row md:justify-between md:items-center transition-all duration-500 hover:px-6 cursor-pointer"
              >
                <div>
                  <h3 className="font-serif text-2xl text-on-surface group-hover:text-gold transition-colors">{opening.role}</h3>
                  <p className="font-sans text-[9px] text-on-surface-variant/40 mt-2 uppercase tracking-widest">{opening.type}</p>
                </div>
                <div className="flex items-center gap-12 mt-4 md:mt-0">
                  <p className="text-sm text-on-surface-variant font-light max-w-xs text-left md:text-right">{opening.desc}</p>
                  <ArrowRight className="text-gold group-hover:translate-x-2 transition-transform hidden md:block" />
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-20 text-center">
            <p className="text-on-surface-variant font-light mb-10">Don't see your specific craft? We always have room for exceptional talent.</p>
            <Button size="lg" variant="outline">General Inquiry</Button>
          </div>
        </div>
      </Section>

      {/* Mentorship Section */}
      <Section className="py-40 px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 bg-surface-container-high border border-white/5 overflow-hidden">
          <div className="md:col-span-7 p-12 md:p-24 flex flex-col justify-center">
            <span className="font-sans text-gold uppercase tracking-[0.4em] block mb-6 text-[10px]">Mentorship</span>
            <h2 className="font-serif text-4xl md:text-5xl text-on-surface mb-8 italic">The Apprenticeship</h2>
            <p className="text-on-surface-variant font-light text-lg leading-relaxed mb-12">
              We believe that true mastery is passed from hand to hand. Our 12-month residency program is designed for the next generation of hospitality leaders, offering deep immersion in culinary science, cellar management, and the psychology of service.
            </p>
            <div className="grid grid-cols-2 gap-12 mb-12">
              <div className="border-l border-gold/30 pl-8">
                <span className="font-serif text-3xl text-on-surface block mb-2">01</span>
                <span className="font-sans text-[9px] text-gold uppercase tracking-widest">Culinary Immersion</span>
              </div>
              <div className="border-l border-gold/30 pl-8">
                <span className="font-serif text-3xl text-on-surface block mb-2">02</span>
                <span className="font-sans text-[9px] text-gold uppercase tracking-widest">Hospitality Ethics</span>
              </div>
            </div>
            <button className="flex items-center gap-4 text-gold font-sans text-[11px] uppercase tracking-[0.3em] group">
              Learn more about the Guild
              <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          <div className="md:col-span-5 aspect-4/5 md:aspect-auto border-l border-white/5">
            <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover brightness-50 grayscale" alt="Apprenticeship" />
          </div>
        </div>
      </Section>
    </div>
  );
};
