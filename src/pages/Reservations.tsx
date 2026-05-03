import { motion } from 'framer-motion';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { ArrowRight } from 'lucide-react';

export const Reservations = () => {
  return (
    <div className="pt-40">
      <main className="max-w-7xl mx-auto px-8 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left Column: Image and Location Details */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2 }}
            className="col-span-12 lg:col-span-5 flex flex-col gap-16"
          >
            <div className="relative overflow-hidden group h-[500px] rounded-sm">
              <img 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCF_kod2KBKvbPoaH7sgG3Ra45TqirOryoMjjp-UeVhR_kMQQAXUA5tXhhothVeniLfoy2BVdWbs9GsfronnsIvY7p-OdWoD3fp9XDkfqTIqbj_4Aw_yQZJVCXyQOXboDlxUqmqVbgBUcY0JdC8vw24PUA_yXBT9vCYyP4Zmm7Fm2gsCUArmnA3k0PNBikkHyafqi7zOU4fJDmZucuTMNHGL9Jep39MhKZwHwuz6q1I2OEvwedhdQTonymsdTBDX8Ivr0Qgeayg8xE" 
                alt="Restaurant Interior"
              />
              <div className="absolute inset-0 bg-linear-to-t from-obsidian via-transparent to-transparent opacity-60" />
            </div>
            
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-2">
                <span className="font-sans text-gold uppercase tracking-widest text-[10px]">The Address</span>
                <h2 className="font-serif text-3xl text-on-surface">14 Place Vendôme, Paris</h2>
              </div>
              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/5">
                <div className="flex flex-col gap-2">
                  <span className="font-sans text-gold uppercase tracking-widest text-[10px]">Hours</span>
                  <p className="text-on-surface-variant font-light">Tuesday — Sunday<br/>18:30 — 01:00</p>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="font-sans text-gold uppercase tracking-widest text-[10px]">Enquiries</span>
                  <p className="text-on-surface-variant font-light">info@lessence.com<br/>+33 1 42 42 00 00</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Reservation Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="col-span-12 lg:col-span-7"
          >
            <div className="bg-surface-container/30 backdrop-blur-xl p-8 md:p-16 border border-white/5 shadow-2xl">
              <div className="flex flex-col gap-4 mb-12">
                <h1 className="font-serif text-4xl md:text-5xl text-on-surface">Secure Your Table</h1>
                <p className="text-on-surface-variant font-light leading-relaxed">
                  Reservations are accepted up to three months in advance. For parties larger than six, please contact us directly via telephone.
                </p>
              </div>
              
              <form className="flex flex-col gap-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-gold/70 uppercase text-[10px] tracking-widest">Full Name</label>
                    <input className="bg-transparent border-b border-gold/40 py-2 text-on-surface placeholder:text-neutral-700 outline-none focus:border-gold transition-colors" placeholder="JULIAN VANCE" type="text" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-gold/70 uppercase text-[10px] tracking-widest">Email Address</label>
                    <input className="bg-transparent border-b border-gold/40 py-2 text-on-surface placeholder:text-neutral-700 outline-none focus:border-gold transition-colors" placeholder="VANCE@ARCHIVE.COM" type="email" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-gold/70 uppercase text-[10px] tracking-widest">Guests</label>
                    <select className="bg-transparent border-b border-gold/40 py-2 text-on-surface appearance-none outline-none focus:border-gold transition-colors">
                      <option className="bg-obsidian">2 PERSONS</option>
                      <option className="bg-obsidian">4 PERSONS</option>
                      <option className="bg-obsidian">6 PERSONS</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-gold/70 uppercase text-[10px] tracking-widest">Date</label>
                    <input className="bg-transparent border-b border-gold/40 py-2 text-on-surface outline-none focus:border-gold transition-colors" type="date" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-gold/70 uppercase text-[10px] tracking-widest">Dietary Notes & Preferences</label>
                  <textarea className="bg-transparent border-b border-gold/40 py-2 text-on-surface placeholder:text-neutral-700 resize-none outline-none focus:border-gold transition-colors" placeholder="OPTIONAL" rows={2}></textarea>
                </div>
                <div className="pt-8">
                  <Button className="w-full flex items-center justify-center gap-4 group">
                    Confirm Reservation
                    <ArrowRight size={18} className="transition-transform duration-500 group-hover:translate-x-2" />
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Map Section */}
        <Section className="mt-32 px-0">
          <div className="flex justify-between items-end mb-12">
            <div className="flex flex-col gap-4">
              <span className="font-sans text-gold uppercase tracking-widest text-[10px]">The Setting</span>
              <h2 className="font-serif text-4xl md:text-5xl text-on-surface">In the Heart of the Eighth</h2>
            </div>
            <button className="hidden md:flex items-center gap-4 font-sans text-gold hover:text-white transition-colors tracking-widest text-xs">
              GET DIRECTIONS 
              <ArrowRight size={14} className="-rotate-45" />
            </button>
          </div>
          <div className="w-full h-[600px] bg-surface-container relative overflow-hidden grayscale contrast-125 rounded-sm">
            <div 
              className="absolute inset-0 opacity-40 bg-cover bg-center" 
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5ce?auto=format&fit=crop&w=1600&q=80')" }}
            />
            <div className="absolute inset-0 bg-neutral-950/20" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="w-4 h-4 bg-gold rounded-full animate-pulse" />
              <div className="w-px h-16 bg-linear-to-t from-gold to-transparent" />
              <div className="mt-2 bg-obsidian/80 backdrop-blur-md border border-white/5 px-6 py-3">
                <span className="font-serif tracking-widest text-xs text-gold">L'ESSENCE</span>
              </div>
            </div>
          </div>
        </Section>
      </main>
    </div>
  );
};
