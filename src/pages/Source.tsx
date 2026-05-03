import { motion } from 'framer-motion';
import { Section } from '../components/ui/Section';
import { ArrowRight } from 'lucide-react';

export const Source = () => {
  return (
    <div className="pt-40 bg-obsidian">
      {/* Hero Header */}
      <header className="px-8 md:px-16 mb-32 max-w-7xl mx-auto text-center">
        <motion.span 
          initial={{ opacity: 0, letterSpacing: '0.1em' }}
          animate={{ opacity: 1, letterSpacing: '0.4em' }}
          className="font-sans text-gold mb-6 block text-[10px] uppercase"
        >
          Volume IV — The Journal
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-6xl md:text-8xl text-on-surface mb-8"
        >
          Terroir & Sourcing
        </motion.h1>
        <div className="w-24 h-px bg-white/10 mx-auto" />
      </header>

      {/* The Lunar Harvest */}
      <Section className="max-w-7xl mx-auto px-8 mb-40">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-7 relative group">
            <div className="aspect-4/5 overflow-hidden border border-white/5">
              <img 
                src="https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&q=80&w=1200" 
                alt="Seasonal produce" 
                className="w-full h-full object-cover transition-transform duration-3000 group-hover:scale-105 brightness-75"
              />
            </div>
            <div className="absolute -bottom-12 -right-12 z-10 glass-panel p-10 border border-white/5 max-w-sm hidden lg:block shadow-2xl">
              <h3 className="font-serif text-2xl text-gold mb-4 italic">Lunar Root</h3>
              <p className="text-on-surface-variant italic mb-6 leading-relaxed">
                "Harvested exclusively during the waning crescent to preserve cellular density and mineral complexity."
              </p>
              <span className="font-sans text-[9px] text-white/30 tracking-widest uppercase">Latin: Daucus Carota var. Atro-Rubens</span>
            </div>
          </div>
          <div className="md:col-span-5 md:pl-16">
            <div className="space-y-8">
              <span className="font-sans text-gold text-[10px] uppercase tracking-[0.3em]">Current Focus</span>
              <h2 className="font-serif text-4xl md:text-5xl text-on-surface italic">The Lunar Harvest</h2>
              <p className="text-on-surface-variant font-light leading-relaxed text-lg">
                As the temperature drops and the soil tightens, we look to the deep earth. This season's arrivals are characterized by an intense concentration of sugars and a distinctive metallic finish—the signature of our high-altitude volcanic terroir.
              </p>
              <p className="text-on-surface-variant font-light leading-relaxed text-lg">
                Every ingredient in this collection has been selected for its ability to withstand the frost, developing a resilience that translates into a profound depth of flavor on the palate.
              </p>
              <button className="inline-flex items-center gap-4 font-sans text-gold text-[11px] uppercase tracking-[0.3em] group">
                View Seasonal Menu 
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
              </button>
            </div>
          </div>
        </div>
      </Section>

      {/* Producer Spotlight */}
      <Section className="bg-surface-container-low py-40 px-8 border-y border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-12 text-center mb-16">
            <span className="font-sans text-gold mb-4 block text-[10px] uppercase tracking-[0.4em]">Producer Spotlight</span>
            <h2 className="font-serif text-4xl md:text-6xl text-on-surface italic">The Alchemist of Soil</h2>
          </div>
          <div className="md:col-span-6 order-2 md:order-1">
            <h3 className="font-serif text-3xl text-on-surface mb-8 italic">Elias Thorne & The Black Marrow Orchard</h3>
            <div className="space-y-8 text-on-surface-variant font-light leading-relaxed text-lg">
              <p>
                Tucked away in a forgotten valley where the mist rarely lifts before noon, Elias Thorne practices what he calls "Passive Stewardship." His orchard produces fruits that defy conventional aesthetics—gnarled, small, and intensely aromatic.
              </p>
              <p>
                Thorne’s philosophy is simple: interference is a form of dilution. By allowing the trees to struggle against the rocky substrate, the resulting fruit possesses a concentrated essence that is both medicinal and hedonistic. 
              </p>
            </div>
            <div className="bg-white/5 p-10 border-l-2 border-gold mt-12">
              <p className="font-serif text-xl text-gold italic leading-relaxed">"We don't grow food here. We facilitate the expression of the stone. The fruit is merely the vehicle."</p>
            </div>
          </div>
          <div className="md:col-span-6 order-1 md:order-2 mb-12 md:mb-0">
            <div className="aspect-square md:aspect-4/5 overflow-hidden grayscale hover:grayscale-0 transition-all duration-2000 border border-white/5">
              <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" alt="Producer" />
            </div>
          </div>
        </div>
      </Section>

      {/* Archive Grid */}
      <Section className="max-w-7xl mx-auto py-40 px-8">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-20 gap-8">
          <div>
            <span className="font-sans text-gold mb-4 block text-[10px] uppercase tracking-[0.4em]">The Archive</span>
            <h2 className="font-serif text-4xl md:text-5xl text-on-surface italic">Rare Botanicals & Minerals</h2>
          </div>
          <p className="font-serif text-on-surface-variant/40 italic text-right max-w-xs">Curated seasonal specimens preserved at peak maturity.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {[
            { title: 'Obsidian Salt', id: 'Mineral 01', span: 'col-span-12 md:col-span-8', aspect: 'aspect-video', img: 'https://images.unsplash.com/photo-1549590143-d5855148a9ad?auto=format&fit=crop&q=80&w=1200' },
            { title: 'Blood Pear', id: 'Botanical 14', span: 'col-span-12 md:col-span-4', aspect: 'aspect-square', img: 'https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&q=80&w=800' },
            { title: 'Velvet Cap', id: 'Mycology 09', span: 'col-span-12 md:col-span-4', aspect: 'aspect-square', img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800' },
            { title: 'Smoked Sage', id: 'Botanical 22', span: 'col-span-12 md:col-span-8', aspect: 'aspect-video', img: 'https://images.unsplash.com/photo-1540324155974-7523202daa3f?auto=format&fit=crop&q=80&w=1200' }
          ].map((item, idx) => (
            <div key={idx} className={`${item.span} group relative overflow-hidden border border-white/5`}>
              <div className={item.aspect}>
                <img src={item.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1500 brightness-50" alt={item.title} />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-obsidian via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
                <span className="font-sans text-[9px] text-gold mb-2 uppercase tracking-widest">{item.id}</span>
                <h4 className="font-serif text-2xl text-on-surface uppercase tracking-widest">{item.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
};
