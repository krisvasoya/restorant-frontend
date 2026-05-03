import { motion } from 'framer-motion';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';

export const Atelier = () => {
  return (
    <div className="bg-obsidian">
      {/* Hero Section */}
      <header className="relative min-h-screen flex flex-col justify-end px-8 md:px-16 pb-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1600" 
            alt="Atelier Research" 
            className="w-full h-full object-cover opacity-50 scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-obsidian via-transparent to-transparent" />
        </div>
        <div className="relative z-10 max-w-4xl">
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-sans text-gold mb-6 tracking-[0.5em] uppercase text-[10px]"
          >
            Culinary Research & Development
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-serif text-6xl md:text-8xl text-on-surface mb-8"
          >
            The Atelier
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="font-sans text-lg md:text-xl text-on-surface-variant max-w-2xl font-light leading-relaxed"
          >
            A sanctuary of quiet discovery where time, temperature, and technique converge. Here, we dissect the essence of flavor to rebuild the familiar into the extraordinary.
          </motion.p>
        </div>
      </header>

      {/* The Lab Section */}
      <Section className="py-40 px-8 md:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16">
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <span className="font-sans text-on-surface-variant/40 mb-2 block uppercase text-[10px] tracking-widest">Volume I</span>
              <h2 className="font-serif text-4xl md:text-5xl text-on-surface mb-8 italic">The Lab</h2>
              <div className="w-24 h-px bg-gold/50 mb-10" />
              <p className="text-on-surface-variant font-light leading-relaxed text-lg mb-12">
                Our laboratory is equipped with precision tools designed for the modern alchemist. From ultrasonic homogenizers to rotary evaporators, we isolate the purest aromas and textures from rare botanical specimens.
              </p>
            </div>
          </div>
          <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="aspect-4/5 bg-white/5 overflow-hidden border border-white/5">
              <img src="https://images.unsplash.com/photo-1581093583449-92078652d3a6?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover grayscale brightness-75 hover:scale-105 transition-all duration-2000" alt="Lab" />
            </div>
            <div className="aspect-4/5 bg-white/5 overflow-hidden md:mt-24 border border-white/5">
              <img src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover grayscale brightness-75 hover:scale-105 transition-all duration-2000" alt="Precision" />
            </div>
          </div>
        </div>
      </Section>

      {/* Fermentation Arts */}
      <Section className="bg-surface-container-low py-40 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <p className="font-sans text-gold mb-6 tracking-[0.5em] uppercase text-[10px]">The Slow Evolution</p>
            <h2 className="font-serif text-4xl md:text-6xl text-on-surface mb-6 italic">Fermentation Arts</h2>
            <p className="text-on-surface-variant font-light italic">"Patience is our primary ingredient."</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { id: '012', title: 'White Shoyu Koji', age: '18 Months', img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=600' },
              { id: '089', title: 'Blackened Pine Honey', age: '60°C Controlled', img: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=600' },
              { id: '044', title: 'Elderberry Verjus', age: 'Wild Carbonation', img: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=600' }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                className="group relative"
              >
                <div className="aspect-3/4 overflow-hidden border border-white/5 relative">
                  <img src={item.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1500" alt={item.title} />
                  <div className="absolute inset-0 bg-linear-to-t from-obsidian via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                    <span className="font-sans text-gold text-[9px] mb-2 uppercase tracking-widest">Project {item.id}</span>
                    <h3 className="font-serif text-xl text-on-surface">{item.title}</h3>
                    <p className="text-[9px] text-white/40 mt-2 uppercase tracking-widest">Process: {item.age}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Manifestation */}
      <Section className="py-40 px-8">
        <div className="max-w-5xl mx-auto relative group">
          <div className="aspect-video overflow-hidden border border-white/5">
            <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1600" className="w-full h-full object-cover brightness-50 group-hover:scale-105 transition-all duration-3000" alt="Final Plate" />
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="glass-panel p-12 border border-white/10 max-w-2xl"
            >
              <p className="font-sans text-gold tracking-[0.4em] mb-6 uppercase text-[10px]">The Final Plate</p>
              <h2 className="font-serif text-3xl md:text-5xl text-on-surface mb-8 italic">Manifestation of Research</h2>
              <p className="text-on-surface-variant font-light mb-10 leading-relaxed italic">
                Every element on the plate is a result of hundreds of hours in the Atelier. We don't just cook; we translate our environment into an edible narrative.
              </p>
              <Button size="lg">View Current Menu</Button>
            </motion.div>
          </div>
        </div>
      </Section>
    </div>
  );
};
