import { motion } from 'framer-motion';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { Utensils, Wine, Music, Flower } from 'lucide-react';

export const PrivateSuite = () => {
  return (
    <div className="bg-obsidian">
      {/* Hero Section */}
      <div className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1600" 
            alt="Private Suite" 
            className="w-full h-full object-cover opacity-60 scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-obsidian/40 to-obsidian" />
        </div>
        <div className="relative z-10 text-center px-8">
          <motion.span 
            initial={{ opacity: 0, letterSpacing: '0.1em' }}
            animate={{ opacity: 1, letterSpacing: '0.4em' }}
            transition={{ duration: 1.5 }}
            className="font-sans text-[10px] text-gold uppercase mb-6 block"
          >
            Private Events
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-serif text-6xl md:text-8xl text-on-surface mb-8 max-w-4xl"
          >
            The Private Suite
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="font-sans text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto font-light leading-relaxed"
          >
            An architectural sanctuary designed for the most intimate celebrations and significant corporate milestones.
          </motion.p>
        </div>
      </div>

      {/* Culinary Artistry Section */}
      <Section className="max-w-7xl mx-auto py-32 px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-7 relative group">
            <div className="aspect-4/5 overflow-hidden border border-white/5 bg-white/5">
              <img 
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1200" 
                className="w-full h-full object-cover grayscale brightness-75 hover:scale-105 transition-transform duration-2000"
                alt="Plating"
              />
            </div>
            <div className="absolute -bottom-12 -right-12 glass-panel p-10 max-w-xs hidden md:block border border-white/5 shadow-2xl">
              <h3 className="font-serif text-xl text-gold mb-4">Culinary Artistry</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Every buyout includes a bespoke menu curated by our Executive Chef to match the narrative of your evening.
              </p>
            </div>
          </div>
          <div className="md:col-span-5 md:pl-16">
            <h2 className="font-serif text-4xl md:text-5xl text-on-surface mb-10 italic">Unrivaled Privacy</h2>
            <p className="text-on-surface-variant font-light text-lg leading-relaxed mb-12">
              The Private Suite offers total seclusion with a dedicated entrance, private terrace, and a personal sommelier assigned exclusively to your party.
            </p>
            <div className="space-y-8">
              {[
                { icon: Utensils, label: 'Bespoke Tasting Menus' },
                { icon: Wine, label: 'Curated Cellar Selections' },
                { icon: Music, label: 'Acoustic Curation' },
                { icon: Flower, label: 'Artisan Floral Design' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-6 border-b border-white/5 pb-6 group">
                  <item.icon className="text-gold w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-on-surface">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Services Grid */}
      <Section className="bg-surface-container-low py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="font-serif text-4xl md:text-5xl text-on-surface mb-6">The Artisan Collective</h2>
            <p className="text-on-surface-variant max-w-xl mx-auto font-light">Our team of specialists ensures every detail of your buyout is executed with surgical precision and artistic flair.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Spatial Design', desc: 'Customized floor plans and lighting choreography to suit the rhythm of your specific event.' },
              { title: 'Mixology Lab', desc: 'Signature cocktails developed with your preferences, featuring rare spirits and botanical infusions.' },
              { title: 'Concierge Desk', desc: 'Seamless arrival logistics, valet arrangements, and bespoke stationery for each guest.' }
            ].map((service, idx) => (
              <div key={idx} className="bg-obsidian p-12 border border-white/5 hover:border-gold/30 transition-all duration-700">
                <h3 className="font-serif text-2xl text-on-surface mb-6 italic">{service.title}</h3>
                <p className="text-on-surface-variant font-light leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Inquiry Form */}
      <Section className="py-40 px-8">
        <div className="max-w-4xl mx-auto glass-panel p-12 md:p-24 border border-white/5 relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="font-serif text-4xl md:text-5xl text-on-surface mb-16 italic text-center">Commence Planning</h2>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
              {[
                { label: 'Full Name', placeholder: 'Alexander Sterling' },
                { label: 'Email Address', placeholder: 'a.sterling@private.com' },
                { label: 'Event Date', placeholder: 'September 24, 2024' },
                { label: 'Guest Count', placeholder: '12' }
              ].map((field, idx) => (
                <div key={idx} className="flex flex-col border-b border-gold/30 focus-within:border-gold transition-colors">
                  <label className="font-sans text-[9px] uppercase tracking-widest text-gold mb-2">{field.label}</label>
                  <input 
                    type="text" 
                    placeholder={field.placeholder}
                    className="bg-transparent py-4 text-on-surface font-light outline-none placeholder:text-white/10"
                  />
                </div>
              ))}
              <div className="md:col-span-2 flex flex-col border-b border-gold/30 focus-within:border-gold transition-colors">
                <label className="font-sans text-[9px] uppercase tracking-widest text-gold mb-2">Additional Requests</label>
                <textarea 
                  placeholder="Describe the atmosphere you wish to evoke..."
                  rows={3}
                  className="bg-transparent py-4 text-on-surface font-light outline-none placeholder:text-white/10 resize-none"
                />
              </div>
              <div className="md:col-span-2 pt-8">
                <Button size="lg" className="w-full">Submit Inquiry</Button>
                <p className="text-[9px] text-on-surface-variant/40 text-center mt-8 uppercase tracking-[0.3em]">An event concierge will respond within 24 hours.</p>
              </div>
            </form>
          </div>
        </div>
      </Section>
    </div>
  );
};
